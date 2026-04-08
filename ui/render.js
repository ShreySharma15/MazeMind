// ui/render.js

function render(bfsResult, dfsResult) {

  document.getElementById("playerMoves").textContent = state.playerMoves;
  document.getElementById("bfsSteps").textContent = state.bfsSteps;
  document.getElementById("dfsSteps").textContent = state.dfsSteps;

  document.getElementById("bfsExplored").textContent = state.bfsVisited.size;
  document.getElementById("dfsExplored").textContent = state.dfsVisited.size;

  const bfsPath =
    bfsResult && bfsResult.path
      ? new Set(bfsResult.path.map(p => `${p.r},${p.c}`))
      : new Set();

  const dfsPath =
    dfsResult && dfsResult.path
      ? new Set(dfsResult.path.map(p => `${p.r},${p.c}`))
      : new Set();

  draw("mazeBFS", state.bfsPos, state.bfsVisited, bfsPath, true);
  draw("mazeDFS", state.dfsPos, state.dfsVisited, dfsPath, false);
}

function draw(id, enemyPos, visited, pathSet, isBFS){

  const el = document.getElementById(id);

  el.innerHTML = "";

  el.style.gridTemplateColumns = `repeat(${COLS},36px)`;

  for(let r=0;r<ROWS;r++){

    for(let c=0;c<COLS;c++){

      const cell=document.createElement("div");

      cell.classList.add("cell");

      if(state.maze[r][c]==='#')
        cell.classList.add("wall");

      else if(r===state.player.r && c===state.player.c)
        cell.classList.add("player");

      else if (r===state.goal.r && c===state.goal.c)
        cell.classList.add("goal");
      else if(r===enemyPos.r && c===enemyPos.c)
        cell.classList.add("enemy");

      el.appendChild(cell);
    }

  }
}
function updateStatus(msg) {
  document.getElementById("status").textContent = msg;
}
function clearStructPanels() {

  renderStructList("bfsQueue", [], true);
  renderStructList("dfsStack", [], false);

  document.getElementById("bfsQueueSize").textContent = 0;
  document.getElementById("dfsStackSize").textContent = 0;
}

function updateStructPanels(queueSnapshot, stackSnapshot) {

  document.getElementById("bfsQueueSize").textContent = queueSnapshot.length;
  document.getElementById("dfsStackSize").textContent = stackSnapshot.length;

  renderStructList("bfsQueue", queueSnapshot, true);
  renderStructList("dfsStack", stackSnapshot, false);
}
function renderStructList(elId, items, isBFS) {

  const list = document.getElementById(elId);
  list.innerHTML = "";

  const seen = new Set();
  const unique = [];

  for (const pos of items) {
    const k = `${pos.r},${pos.c}`;
    if (!seen.has(k)) {
      seen.add(k);
      unique.push(pos);
    }
  }

  unique.slice(0,20).forEach((pos,i)=>{

    const node = document.createElement("div");

    node.className = isBFS
      ? "struct-node bfs-node"
      : "struct-node dfs-node";

    node.innerHTML = `(${pos.r},${pos.c})`;

    list.appendChild(node);

  });
}
