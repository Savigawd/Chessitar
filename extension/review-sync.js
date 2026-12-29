// Read only the rendered board of the exact, already-verified completed game.
// Chrome serializes this function; it deliberately has no external dependencies.
export function readReviewBoard(expectedPath) {
  if (location.protocol !== 'https:' ||
      !['chess.com', 'www.chess.com'].includes(location.hostname) ||
      location.pathname.replace(/\/$/, '') !== expectedPath ||
      !/^\/(?:analysis\/)?game\/(?:live|daily)\/\d+(?:\/review)?$/.test(expectedPath)) return null;
  const selector = 'wc-chess-board, chess-board, #board-layout-chessboard, .board-layout-chessboard, #chessboard';
  const visible = [...document.querySelectorAll(selector)].map(el => ({el, rect: el.getBoundingClientRect()}))
    .filter(({el, rect}) => rect.width > 150 && rect.height > 150 && Math.abs(rect.width / rect.height - 1) < .2 &&
      !el.closest('[hidden]') && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).display !== 'none');
  const isBoard = el => ['WC-CHESS-BOARD', 'CHESS-BOARD'].includes(el.tagName);
  visible.sort((a,b) => Number(isBoard(b.el)) - Number(isBoard(a.el)) || b.rect.width*b.rect.height-a.rect.width*a.rect.height);
  const found = [];
  for (const {el, rect} of visible) {
    const squares = new Map();
    let invalid = false;
    const pieces = new Set([el, el.shadowRoot].filter(Boolean).flatMap(root => [...root.querySelectorAll('.piece')]));
    for (const piece of pieces) {
      const box = piece.getBoundingClientRect(), style = getComputedStyle(piece);
      if (!box.width || !box.height || style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0 ||
          piece.closest('[hidden]') || piece.classList.contains('ghost') || piece.classList.contains('dragging')) continue;
      // Ignore off-board captured-piece displays or other small decorative piece icons.
      if (box.width < rect.width/20 || box.height < rect.height/20 ||
          box.left+box.width/2 < rect.left-2 || box.left+box.width/2 > rect.right+2 ||
          box.top+box.height/2 < rect.top-2 || box.top+box.height/2 > rect.bottom+2) continue;
      const classes = [...piece.classList];
      const code = classes.find(c => /^[wb][prnbqk]$/.test(c)) ||
        (piece.getAttribute('data-piece') || '');
      const match = classes.map(c => c.match(/^square-([1-8])([1-8])$/)).find(Boolean);
      const square = match ? 'abcdefgh'[Number(match[1])-1]+match[2] : piece.getAttribute('data-square');
      if (!/^[wb][prnbqk]$/.test(code) || !/^[a-h][1-8]$/.test(square || '') || squares.has(square)) { invalid = true; break; }
      const letter = code[0] === 'w' ? code[1].toUpperCase() : code[1];
      if (code[1] === 'p' && /[18]$/.test(square)) { invalid = true; break; }
      squares.set(square, letter);
    }
    const values = [...squares.values()];
    if (invalid || squares.size > 32 || values.filter(p => p === 'K').length !== 1 ||
        values.filter(p => p === 'k').length !== 1 || values.filter(p => p === 'P').length > 8 ||
        values.filter(p => p === 'p').length > 8) continue;
    let rows = [];
    for (let rank = 8; rank >= 1; rank--) {
      let row = '', empty = 0;
      for (const file of 'abcdefgh') {
        const piece = squares.get(file+rank);
        if (!piece) empty++;
        else { if (empty) row += empty; empty=0; row += piece; }
      }
      if (empty) row += empty;
      rows.push(row);
    }
    found.push({placement:rows.join('/'), actual:isBoard(el)});
  }
  // Don't choose between two visible boards with different positions.
  const actual = found.filter(x=>x.actual);
  const distinct = new Set((actual.length ? actual : found).map(x=>x.placement));
  return distinct.size === 1 ? [...distinct][0] : null;
}

const placementOf = fen => fen.split(' ')[0];

// Restore the complete FEN from legal history, never from piece placement alone.
// The archive is a verified, completed standard game; variations are local only.
export function createReviewSync(record, Chess) {
  const archive = record.positions.map((fen, archivePly) => ({
    fen, last:record.moves[archivePly-1] || null, archivePly, anchorPly:archivePly, parent:null
  }));
  for (let i=1; i<archive.length; i++) archive[i].parent=archive[i-1];
  const byPlacement = new Map();
  for (const node of archive) {
    const key=placementOf(node.fen);
    if (!byPlacement.has(key)) byPlacement.set(key, []);
    byPlacement.get(key).push(node);
  }
  let current=null, lastHintKey=null;
  const equals = (node, placement) => node && placementOf(node.fen)===placement;
  const child = (parent, move) => {
    const original=parent.archivePly===null?null:archive[parent.archivePly+1];
    if (original && original.fen===move.after) return original;
    return {fen:move.after,last:move,archivePly:null,anchorPly:parent.anchorPly,parent};
  };
  function legalMatches(parent, placement) {
    if (!parent) return [];
    return new Chess(parent.fen).moves({verbose:true}).filter(move => placementOf(move.after)===placement).map(move=>child(parent,move));
  }
  function unique(nodes) {
    return nodes.length===1?nodes[0]:null;
  }
  function resolve(placement, hint, hintKey) {
    const hinted=archive[hint]||null, hintChanged=hintKey!==lastHintKey;
    lastHintKey=hintKey;
    // An explicit navigation event to an actual matching archived board wins.
    if (hintChanged && equals(hinted,placement)) return hinted;
    if (equals(current,placement)) return current;
    if (current) {
      if (equals(current.parent,placement)) return current.parent;
      const one=legalMatches(current,placement);
      if (one.length) return unique(one);
      // Navigating back several moves in a variation is safe when the ancestor is unique.
      const parents=[];
      for (let p=current.parent;p;p=p.parent) if (equals(p,placement)) parents.push(p);
      if (parents.length) return unique(parents);
    }
    const originals=byPlacement.get(placement)||[];
    if (equals(hinted,placement)) return hinted;
    if (originals.length) return unique(originals);
    // If connected after the user already played an alternative, recover one
    // legal move from the indicated archive position.
    if (hinted && hinted!==current) {
      const one=legalMatches(hinted,placement);
      if (one.length) return unique(one);
    }
    // Two fast consecutive moves may land between polling samples. Accept
    // a two-ply continuation only if there is exactly one matching legal path.
    if (current) {
      let match=null;
      for (const first of new Chess(current.fen).moves({verbose:true})) {
        const middle=child(current,first);
        for (const second of legalMatches(middle,placement)) {
          if (match) return null;
          match=second;
        }
      }
      return match;
    }
    return null;
  }
  let sampleKey=null, count=0, settledKey=null, settledResult=null;
  return {
    // Require two identical observations to avoid reading a drag/capture animation.
    observe(placement, hint, hintKey) {
      if (!placement) {sampleKey=null;count=0;return {status:'unavailable',node:current};}
      const key=hintKey+'|'+placement;
      if (key!==sampleKey) {sampleKey=key;count=1;return {status:'settling',node:current};}
      if (++count<2) return {status:'settling',node:current};
      if (key===settledKey) return {...settledResult,changed:false};
      const node=resolve(placement,hint,hintKey);
      const changed=!!node && current!==node;
      if (node) current=node;
      settledKey=key;
      settledResult={status:node?'matched':'unresolved',node:node||current,changed};
      return settledResult;
    }
  };
}
