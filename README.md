<p align="center">
  <img src="docs/images/chessitar-logo.png" alt="Chessitar — circular electric-blue knight emblem" width="140" />
</p>

<h1 align="center">Chessitar</h1>
<p align="center"><strong>by Savigawd</strong> · formerly Savitar Chess Engine</p>

<p align="center"><strong>Study the position. Understand the move. Improve your game.</strong></p>
<p align="center">
  A local Stockfish-powered Chrome side panel for completed-game review and independent chess practice.
</p>

<p align="center">
  <img alt="Version 1.5.0" src="https://img.shields.io/badge/version-1.5.0-087BAA?style=flat-square" />
  <img alt="Chrome Manifest V3" src="https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?style=flat-square" />
  <img alt="Stockfish 19" src="https://img.shields.io/badge/Stockfish-19-B52638?style=flat-square" />
  <img alt="Local engine" src="https://img.shields.io/badge/engine-local-222222?style=flat-square" />
  <a href="LICENSE"><img alt="GPL-3.0" src="https://img.shields.io/badge/license-GPL--3.0-DCBB72?style=flat-square" /></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> &nbsp;·&nbsp;
  <a href="#features">Features</a> &nbsp;·&nbsp;
  <a href="#usage">Usage</a> &nbsp;·&nbsp;
  <a href="#connect-with-the-developer">Contact</a>
</p>

## Download Chessitar v1.5.0

<p align="center">
  <a href="https://github.com/Savigawd/Chessitar/releases/download/v1.5.0/Chessitar-v1.5.0-Chrome.zip"><img alt="Download Chessitar for Chrome" src="https://img.shields.io/badge/Download%20for%20Chrome-v1.5.0-087BAA?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=white" /></a>
</p>

**[Download the ready-to-install Chrome ZIP](https://github.com/Savigawd/Chessitar/releases/download/v1.5.0/Chessitar-v1.5.0-Chrome.zip)** · 82 MB · Full Stockfish 19 included

1. Extract the ZIP to a permanent location.
2. Open `chrome://extensions` in Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `Chessitar/extension` folder (the one with `manifest.json`).
4. Pin Chessitar and click its toolbar icon to open the side panel.

No Node.js, npm, PowerShell or separate Stockfish installation required. Do not download GitHub's automatic "Source code" archives unless you want to build it yourself.

## New in v1.5.0

- Chessitar identity: new electric-blue knight icon, silver/cyan light theme and midnight-blue dark theme.
- Updated public README, release packaging, share artwork and interface previews.
- All v1.4.1 review and practice features preserved.

## New in v1.4.1

- Play alternative moves on a verified completed Chess.com game and Chessitar follows the displayed position.
- Explore continuations, undo moves and return to the original archived line.
- Legal move reconstruction preserves castling, promotions and en passant; ambiguous positions show a sync warning instead of inventing a line.
- Easy ZIP installation with the full and lite engines bundled. No additional Chrome permissions.

## New in v1.4.0

<details><summary>Previous-release voice and creator-support screenshots (v1.4.0)</summary>

<table>
  <tr><td align="center"><strong>Voice moves</strong></td><td align="center"><strong>Creator and support</strong></td></tr>
  <tr>
    <td valign="top"><img src="docs/images/voice-moves.png" alt="Practice-board voice and typed commands with a legal move played" width="366" /></td>
    <td valign="top"><img src="docs/images/creator-support.png" alt="Savigawd.com and Support on Patreon links" width="366" /></td>
  </tr>
</table>

</details>

The practice board accepts spoken or typed moves; live games use Chess.com's own voice-control feature. The microphone is optional and the voice image shows a typed command for reproducibility.

## Studio preview

**Chessitar Studio** pairs the original maple-and-walnut board with a crisp cyan/steel interface and a focused analysis workspace.

<table>
  <tr>
    <td align="center"><strong>Light mode</strong></td>
    <td align="center"><strong>Dark mode</strong></td>
  </tr>
  <tr>
    <td align="center" valign="top"><a href="docs/images/rendered-light.jpg"><img src="docs/images/rendered-light.jpg" alt="Chessitar Studio light mode with the wooden board and expandable engine lines" width="330" /></a></td>
    <td align="center" valign="top"><a href="docs/images/rendered-dark.jpg"><img src="docs/images/rendered-dark.jpg" alt="Chessitar Studio dark mode with the wooden board and expandable engine lines" width="330" /></a></td>
  </tr>
  <tr>
    <td align="center"><strong>Move-by-move game review</strong></td>
    <td align="center"><strong>Full game analysis</strong></td>
  </tr>
  <tr>
    <td align="center" valign="top"><a href="docs/images/rendered-review.jpg"><img src="docs/images/rendered-review.jpg" alt="Sample completed-game review with a blunder classification, best alternative and position balance" width="330" /></a></td>
    <td align="center" valign="top"><a href="docs/images/rendered-summary.jpg"><img src="docs/images/rendered-summary.jpg" alt="Sample post-game summary showing accuracy, move classifications and critical moments" width="330" /></a></td>
  </tr>
</table>

*Screenshots of the actual v1.5.0 panel HTML, CSS and board/analysis rendering code, using locally calculated Stockfish 19 Lite results from a sample training game. These are static interface previews, not screenshots of a connected Chess.com game or a running Chrome extension. Engine scores and move classifications vary by search depth. SF Pro Display is selected when installed on the device; a system-font fallback is used otherwise.*

[View the website preview](https://savigawd.com/chessitar-preview?view=dark) · [Download the Chrome ZIP](https://github.com/Savigawd/Chessitar/releases/download/v1.5.0/Chessitar-v1.5.0-Chrome.zip) · [Release notes](https://github.com/Savigawd/Chessitar/releases/tag/v1.5.0)

## Features

| Feature | What it does |
| --- | --- |
| **Stockfish 19 analysis** | Local full-strength evaluation, continuous or fixed-depth search, and multiple clickable variations. |
| **Light and dark themes** | Switch instantly between a light interface and a midnight-blue interface; the selection is saved locally. |
| **Visual board analysis** | Original maple/walnut board, balance-of-power evaluation, move highlights, best-move arrows, quality animations and orientation controls. |
| **Analysis workspace** | Ranked expandable engine lines, insights, and full-game review in focused tabs. |
| **Completed-game review** | Follow verified archived Chess.com games and legal alternative moves played on the review board. |
| **Post-game summary** | Accuracy estimates for both sides, Book and move-quality counts, clickable critical moments and best alternatives. |
| **Opening recognition** | Identify familiar opening lines using the built-in and extended opening database. |
| **Threat detection** | Highlight potential static tactical patterns, including hanging pieces, pins and forks. |
| **Chessitar coach** | Engine-based observations and optional explanations from a local Ollama model. |
| **Voice moves** | Opt-in microphone or typed chess commands on the independent practice board; link to Chess.com native voice control for live games. |
| **Independent practice** | Play either side, undo moves, explore variations and replay an engine-recommended move without leaving the side panel. |

## Installation

**For most users:** [download the installer-free ZIP](https://github.com/Savigawd/Chessitar/releases/download/v1.5.0/Chessitar-v1.5.0-Chrome.zip) and follow the four steps at the top. Keep the extracted folder in place. Chrome loads Chessitar as an unpacked extension; it is not a Chrome Web Store listing.

**Updating an existing installation:** close the side panel, replace the contents of your existing `extension` folder with the new `extension` folder contents (back up the old folder first), then click Reload on the extension's card in `chrome://extensions`. Alternatively load the new folder; avoid keeping two copies enabled.

<details>
<summary>Build from source (developers only)</summary>

Requires Git, Node.js and npm.

```sh
git clone https://github.com/Savigawd/Chessitar.git
cd Chessitar
npm ci --ignore-scripts
npm run setup
npm run verify
npm test
```

Windows users can double-click `Setup-Savitar.cmd` or use `npm.cmd` if PowerShell blocks `npm`. The setup script restores the pinned chess.js and Stockfish dependencies. Then load the `extension` folder with Chrome Developer mode.

</details>

## Usage

### Review a completed game

1. Open a completed Chess.com game or its Game Review page, available in the public player archives.
2. Open the Chessitar side panel. It verifies that the game is completed before displaying review analysis.
3. Use Previous, Next, Follow game or the move list on Chess.com to navigate archived positions. Play a legal alternative on the verified review board to follow its continuation automatically; return to a known position if synchronization is unavailable.
4. Expand **Board & engine settings** to choose orientation, search depth, variations and overlay preferences. Click a recommended variation to bring its board position into view.
5. Click **Analyze game** in the Full game analysis section for a post-game summary. Select a move count or critical moment to jump to that position.

If the game URL does not contain a player name, include the correct `username` query parameter. For example, add `?username=YOUR_CHESS_USERNAME` (or `&username=YOUR_CHESS_USERNAME` when other query parameters exist). Or open **Chess.com review account** in the extension and save your own username. This setting stays on your device and can be cleared at any time.

### Voice moves

Open **Practice board** and select **Start mic** to use English speech recognition, or type commands directly. For example: "knight to f3", "e2 to e4", "knight takes c4", "castle kingside", and "e8 promote to knight". Only uniquely identified legal moves are played. Stop the microphone whenever you like; it also stops on mode or tab switches. Chrome may use its online speech service, so microphone use can require internet access and permission. Chessitar does not store recordings. Typed commands work offline.

For live and daily games, use [Chess.com’s native voice control](https://support.chess.com/en/articles/12872404-how-do-i-make-moves-using-my-voice). Enable the feature in Chess.com’s Board settings, then hold Space and speak your own move. Chessitar does not inject moves or provide live engine analysis.

### Practice independently

Click **Practice board** in the side-panel header. Move pieces on the local board, inspect Stockfish variations, undo moves or start a new practice game. **Back to review** returns to the game-review screen.

### Optional local AI coach

Run Ollama locally with a compatible text model installed, then select **Connect local Ollama** and grant the requested localhost permission. Choose a model and request an explanation. The engine coach works without Ollama; local AI explanations are optional and should be checked against the board and engine.

## Privacy and fair play

- Stockfish analysis runs inside the extension on your computer.
- Review mode uses public Chess.com archive data and reads the visible board placement and orientation on the verified completed-game page.
- Practice moves stay on the independent board and are not sent to Chess.com.
- Ollama connections are optional and local.
- Use Chessitar for post-game study and independent practice, not assistance during ongoing games against other players.

Chessitar is an independent project and is not affiliated with Chess.com. The estimates for accuracy, Brilliant, Great and other move classifications are Chessitar's own engine heuristics, not official Chess.com ratings. Archive availability, opening coverage and static threat recognition are not guaranteed for every position.

See [Privacy notice](PRIVACY.md), [changelog](CHANGELOG.md), and [release checklist](docs/RELEASING.md).

## Project structure

```text
Chessitar/
├── docs/images/       Example screenshots
├── extension/         Chrome extension (Manifest V3)
│   ├── icons/         Chessitar brand icon
│   ├── openings-data/ Opening database
│   └── pieces/        Original chess-piece artwork
├── licenses/          Third-party license texts
├── scripts/setup.mjs  Local dependency restoration
├── package.json
└── README.md
```

## Third-party credits

| Component | Version / license |
| --- | --- |
| [Stockfish.js](https://github.com/nmrugg/stockfish.js) | npm `stockfish@19.0.2` · GPL-3.0 engine · [License](licenses/Stockfish-GPL-3.0.txt) |
| [chess.js](https://github.com/jhlywa/chess.js) | npm `chess.js@1.4.0` · BSD-2-Clause · [License](licenses/chess.js-BSD-2-Clause.txt) |
| [Lichess chess openings](https://github.com/lichess-org/chess-openings) | CC0 dataset · [Dataset metadata](extension/openings-data/index.json) |

Chessitar's original code and original chess-piece SVGs are licensed under [GPL-3.0-only](LICENSE). The Chessitar logo, icons and promotional artwork have [separate branding terms](BRANDING.md). Third-party components retain their own licenses. The ready-to-install ZIP contains unmodified Stockfish.js 19.0.2 single-threaded binaries. Corresponding source and build instructions: [Stockfish.js v19.0.2](https://github.com/nmrugg/stockfish.js/tree/v19.0.2) · [upstream source archive](https://github.com/nmrugg/stockfish.js/archive/refs/tags/v19.0.2.zip).

## Connect with the developer

- [Savigawd.com](https://savigawd.com/)
- [Support Chessitar on Patreon](https://www.patreon.com/cw/Savigawd)
