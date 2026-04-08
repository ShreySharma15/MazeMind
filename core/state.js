// core/state.js

const DIRS = [[-1,0],[0,1],[1,0],[0,-1]];

const ROWS = 12;
const COLS = 12;

const MAX_CHART_BARS = 30;

let state = {
  maze: [],
  player: {},
  goal: {},
  enemyStart: {},

  bfsPos: {},
  dfsPos: {},

  bfsVisited: new Set(),
  dfsVisited: new Set(),

  playerMoves: 0,
  bfsSteps: 0,
  dfsSteps: 0,

  started: false,
  running: false,

  history: [],
  totalBfsExp: 0,
  totalDfsExp: 0
};