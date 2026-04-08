function updateAnalysis(bfsResult, dfsResult) {

  const bfsPath = bfsResult.path ? bfsResult.path.length : null;
  const dfsPath = dfsResult.path ? dfsResult.path.length : null;

  const bfsExp = bfsResult.explored.size;
  const dfsExp = dfsResult.explored.size;

  const bfsQ = bfsResult.queueSnapshot.length;
  const dfsS = dfsResult.stackSnapshot.length;

    const moves = state.history.length || 1;

  document.getElementById("cmpBfsPath").textContent = bfsPath ?? "—";
  document.getElementById("cmpDfsPath").textContent = dfsPath ?? "—";

  document.getElementById("cmpBfsExp").textContent = bfsExp;
  document.getElementById("cmpDfsExp").textContent = dfsExp;

  document.getElementById("cmpBfsStruct").textContent = bfsQ;
  document.getElementById("cmpDfsStruct").textContent = dfsS;

  document.getElementById("totalBfsExp").textContent = state.totalBfsExp;
  document.getElementById("totalDfsExp").textContent = state.totalDfsExp;

  document.getElementById("totalBfsSteps").textContent = state.bfsSteps;
  document.getElementById("totalDfsSteps").textContent = state.dfsSteps;

  document.getElementById("avgBfs").textContent =
    (state.totalBfsExp / moves).toFixed(1);

  document.getElementById("avgDfs").textContent =
    (state.totalDfsExp / moves).toFixed(1);
}
function updateInsight(bfsResult, dfsResult) {

  const bfsPath = bfsResult.path ? bfsResult.path.length : 0;
  const dfsPath = dfsResult.path ? dfsResult.path.length : 0;

  const bfsExp = bfsResult.explored.size;
  const dfsExp = dfsResult.explored.size;

  let msg;

  if (bfsPath && dfsPath) {

    const diff = dfsPath - bfsPath;

    if (diff > 0)
      msg = `BFS path: ${bfsPath} steps (shortest) · DFS: ${dfsPath} (+${diff})`;

    else if (diff === 0)
      msg = `Equal paths (${bfsPath})`;

    else
      msg = `DFS shorter this run`;

  } else {
    msg = `BFS explored ${bfsExp} cells · DFS explored ${dfsExp}`;
  }

  document.getElementById("insight").textContent = msg;
}
function resetAnalysis() {

  document.getElementById("cmpBfsPath").textContent = "—";
  document.getElementById("cmpDfsPath").textContent = "—";

  document.getElementById("cmpBfsExp").textContent = "—";
  document.getElementById("cmpDfsExp").textContent = "—";

  document.getElementById("cmpBfsStruct").textContent = "—";
  document.getElementById("cmpDfsStruct").textContent = "—";

  document.getElementById("totalBfsExp").textContent = 0;
  document.getElementById("totalDfsExp").textContent = 0;

  document.getElementById("totalBfsSteps").textContent = 0;
  document.getElementById("totalDfsSteps").textContent = 0;

  document.getElementById("avgBfs").textContent = "—";
  document.getElementById("avgDfs").textContent = "—";
}