![MazeMind — queue and stack search paths through an algorithmic grid](docs/assets/banner.svg)

# MazeMind

A browser maze game that makes BFS and DFS visible: move the player, watch two pursuers recalculate, and compare their search frontiers.

![JavaScript](docs/assets/badges/javascript.svg) ![HTML](docs/assets/badges/html5.svg) ![CSS](docs/assets/badges/css3.svg)

![Genuine MazeMind gameplay after one arrow-key move, with BFS and DFS mazes, queue and stack snapshots, and search metrics](docs/assets/search-comparison.png)

*Captured from the unchanged local application on 4 December 2026. Maze generation is random; counts describe this round only.*

### [Play Demo →](https://maze-mind-five.vercel.app)

*Public page returned HTTP 200 on 4 December 2026; application actions were not tested.*

## Play and observe

1. Press **Start**.
2. Use the **arrow keys** to move through passable cells toward the goal. The page's WASD hint is not implemented by `ui/controls.js`.
3. After each accepted move, BFS and DFS search from their respective pursuer positions to your new position. Each pursuer advances one path step.
4. Reach the goal to win; either pursuer reaching you ends the round. **Restart** generates a fresh maze and clears the counters.

The side panels show deduplicated frontier snapshots (up to 20 displayed coordinates), rather than an animated trace of every operation. The analysis strip compares the last move and session totals. The renderer currently draws walls, player, goal and pursuers; although path and visited sets are computed, they are not painted as path overlays.

<details>
<summary>Watch genuine local BFS / DFS gameplay</summary>

![Genuine MazeMind gameplay: arrow-key moves and evolving queue/stack metrics](docs/assets/gameplay.gif)

*Recorded from the unchanged local app. Nine captured frames; random maze, no controlled performance comparison. The still screenshot remains above.*

</details>

## Queue versus stack

| | BFS | DFS |
|---|---|---|
| Frontier | FIFO array, `shift()` | LIFO array, `pop()` |
| Visited handling | Seen when enqueued | Explored when popped |
| Route behavior | Shortest path on this unweighted four-neighbor grid | Depth-first route; shortest path is not guaranteed |
| Returned evidence | Path, explored set, remaining queue | Path, explored set, remaining stack |

Both searches retain a path array per frontier entry. Array queue operations and path copying matter to actual cost; the counters are illustrative search evidence, not runtime benchmarks. Later moves may begin from different pursuer positions, so session totals are not a controlled algorithm comparison.

![A legal player move starts two fresh searches, advances each pursuer and updates the comparison UI](docs/assets/search-flow.svg)

## Run locally

From the repository root with Python 3:

```sh
python -m http.server 5500 --bind 127.0.0.1
```

Open `http://127.0.0.1:5500/index.html`. No npm install, backend or provider credentials are required.

`core/state.js` defines a 12 × 12 grid and shared state; `core/maze.js` generates reachable layouts; `algorithms/` contains the searches; `core/game.js` coordinates each turn; `ui/` renders controls, frontier snapshots and analysis. `index.html` preserves their script-loading order.

## Verification and limits

The local documentation capture exercised Start and one legal arrow-key move. Earlier Phase 2 logic checks covered reachable, same-target and unreachable search cases. This is not an exhaustive browser test suite. Keyboard play and fixed-size grids currently favor desktop use; mobile touch controls are not implemented. No search algorithm or UI logic was changed for this README.

The banner is original decorative geometry, not a recorded route. The screenshot is genuine application output. No repository licence file was identified; no licence is introduced here.


[Technology icon notices](docs/assets/badges/THIRD_PARTY_NOTICES.md).
