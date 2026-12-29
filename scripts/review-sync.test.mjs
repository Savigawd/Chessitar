import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/chess.js';
import { createReviewSync, readReviewBoard } from '../extension/review-sync.js';
function record(moves, fen) {
  const b=new Chess(fen), positions=[b.fen()], history=[];
  for(const san of moves){const m=b.move(san);history.push(m);positions.push(b.fen());}
  return {positions,moves:history};
}
const placement=fen=>fen.split(' ')[0];
function observe(s,b,n,key='same') {
  const pos=typeof b==='string'?b:b.fen();
  assert.equal(s.observe(placement(pos),n,key).status,'settling');
  return s.observe(placement(pos),n,key);
}
test('follows normal moves, then a different legal line with unchanged URL, undo and different reply',()=>{
  const r=record(['e4','e5','Nf3','Nc6','Bb5']);
  const s=createReviewSync(r,Chess);
  const b=new Chess(r.positions[2]);
  let result=observe(s,b,2,'move2');assert.equal(result.node.archivePly,2);
  b.move('Bc4');result=observe(s,b,2,'move2');assert.equal(result.node.last.san,'Bc4');assert.equal(result.node.archivePly,null);assert.equal(result.node.anchorPly,2);assert.equal(result.node.fen,b.fen());
  b.move('Nf6');result=observe(s,b,2,'move2');assert.equal(result.node.last.san,'Nf6');assert.equal(result.node.fen,b.fen());
  b.undo();result=observe(s,b,2,'move2');assert.equal(result.node.last.san,'Bc4');assert.equal(result.node.fen,b.fen());
  b.move('Bc5');result=observe(s,b,2,'move2');assert.equal(result.node.last.san,'Bc5');
  assert.equal(s.observe(placement(b.fen()),2,'move2').changed,false);
  result=observe(s,r.positions[5],5,'move5');assert.equal(result.node.archivePly,5);
});
test('reconstructs castling, capture, promotion, and en passant with exact complete FEN',()=>{
  for(const [initial,move] of [
    ['r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1','O-O'],
    ['4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1','exd5'],
    ['4k3/P7/8/8/8/8/8/4K3 w - - 0 1','a8=N'],
    ['4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','exd6']
  ]){
    const r=record([],initial),s=createReviewSync(r,Chess),b=new Chess(initial);
    observe(s,b,0);b.move(move);
    const result=observe(s,b,0);assert.equal(result.status,'matched',move);assert.equal(result.node.fen,b.fen());assert.equal(result.node.last.san,b.history()[0]);
  }
});
test('two fast half-moves reconstructed when uniquely legal',()=>{
  const r=record(['e4','e5']),s=createReviewSync(r,Chess),b=new Chess(r.positions[2]);observe(s,b,2);
  b.move('Bc4');b.move('Nf6');const result=observe(s,b,2);assert.equal(result.node.fen,b.fen());assert.equal(result.node.last.san,'Nf6');assert.equal(result.node.parent.last.san,'Bc4');
});
test('unrecognized board does not fabricate FEN, then returns to known archive',()=>{
  const r=record(['e4','e5','Nf3']),s=createReviewSync(r,Chess);
  observe(s,r.positions[0],0);const foreign=new Chess('4k3/8/8/8/8/8/8/4K3 w - - 0 1');
  assert.equal(observe(s,foreign,0).status,'unresolved');
  assert.equal(s.observe(null,0,'same').status,'unavailable');
  assert.equal(observe(s,r.positions[2],2,'jump').node.fen,r.positions[2]);
});
test('initial alternative recoverable from URL archive anchor; unchanged sample does not reset local exploration',()=>{
  const r=record(['e4','e5','Nf3']),s=createReviewSync(r,Chess),b=new Chess(r.positions[2]);b.move('Nc3');
  const result=observe(s,b,2);assert.equal(result.node.fen,b.fen());assert.equal(s.observe(placement(b.fen()),2,'same').changed,false);
});
test('reads CSS piece coordinates, independent of flipped orientation, and rejects duplicates and wrong paths',()=>{
  const start=new Chess(), p=[];
  const dims={left:0,top:0,right:400,bottom:400,width:400,height:400};
  function mk(code,square){
    const f='abcdefgh'.indexOf(square[0])+1,r=Number(square[1]);
    const classes=['piece',code,'square-'+f+r];classes.contains=c=>classes.includes(c);
    return {classList:classes,closest:()=>null,getAttribute:()=>null,getBoundingClientRect:()=>({left:(f-1)*50,top:(8-r)*50,width:50,height:50})};
  }
  for(let row=0;row<8;row++)for(let col=0;col<8;col++){
    const piece=start.board()[row][col];if(piece)p.push(mk(piece.color+piece.type,piece.square));
  }
  const el={tagName:'WC-CHESS-BOARD',getBoundingClientRect:()=>dims,closest:()=>null,querySelectorAll:()=>p};
  globalThis.location={protocol:'https:',hostname:'www.chess.com',pathname:'/analysis/game/live/12/review'};
  globalThis.document={querySelectorAll:()=>[el]};
  globalThis.getComputedStyle=()=>({display:'block',visibility:'visible',opacity:'1'});
  assert.equal(readReviewBoard(location.pathname),placement(start.fen()));
  p.push(mk('wp','e2'));assert.equal(readReviewBoard(location.pathname),null);p.pop();
  assert.equal(readReviewBoard('/game/live/13'),null);
  location.pathname='/play/online';assert.equal(readReviewBoard(location.pathname),null);
});
