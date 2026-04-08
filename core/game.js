// core/game.js

function init() {

  state.maze = generateMaze();
  findEntities();

  state.bfsPos = {...state.enemyStart};
  state.dfsPos = {...state.enemyStart};

  state.bfsVisited = new Set();
  state.dfsVisited = new Set();

  state.playerMoves = 0;
  state.bfsSteps = 0;
  state.dfsSteps = 0;

  state.started = false;
  state.running = false;

  state.history = [];
  state.totalBfsExp = 0;
  state.totalDfsExp = 0;

  updateStatus("Press Start");

  document.getElementById("insight").textContent =
    "BFS finds shortest path · DFS explores depth-first";

  document.getElementById("bfsExplored").textContent = 0;
  document.getElementById("dfsExplored").textContent = 0;

  clearStructPanels();
  resetAnalysis();

  render(null,null);
}

function movePlayer(dr,dc){

  if(!state.started || state.running) return;

  const nr = state.player.r + dr;
  const nc = state.player.c + dc;

  if(!passable(nr,nc)) return;

  state.player = {r:nr,c:nc};

  state.playerMoves++;

  if(nr===state.goal.r && nc===state.goal.c){

    render(null,null);

    updateStatus("YOU WIN");

    state.started=false;

    return;
  }

  step();
}
function step() {

  state.running = true;

  const bfsResult = bfs(state.bfsPos, state.player);
  bfsResult.explored.forEach(k => state.bfsVisited.add(k));

  const dfsResult = dfs(state.dfsPos, state.player);
  dfsResult.explored.forEach(k => state.dfsVisited.add(k));

  if (bfsResult.path && bfsResult.path.length > 1) {
    state.bfsPos = bfsResult.path[1];
    state.bfsSteps++;
  }

  if (dfsResult.path && dfsResult.path.length > 1) {
    state.dfsPos = dfsResult.path[1];
    state.dfsSteps++;
  }

  const caught =
    (state.bfsPos.r === state.player.r && state.bfsPos.c === state.player.c) ||
    (state.dfsPos.r === state.player.r && state.dfsPos.c === state.player.c);

  state.history.push({
    bfsExp: bfsResult.explored.size,
    dfsExp: dfsResult.explored.size
  });

  state.totalBfsExp += bfsResult.explored.size;
  state.totalDfsExp += dfsResult.explored.size;

  render(bfsResult, dfsResult);

  updateStructPanels(
    bfsResult.queueSnapshot,
    dfsResult.stackSnapshot
  );

  updateInsight(bfsResult, dfsResult);

  updateAnalysis(bfsResult, dfsResult);

  if (caught) {
    updateStatus("💀 CAUGHT");
    state.started = false;
    return;
  }

  setTimeout(() => {
    state.running = false;
  }, 120);
}