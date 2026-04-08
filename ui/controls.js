// ui/controls.js

document.getElementById("startBtn").onclick = () => {

  state.started = true;

  updateStatus("Running...");
};

document.getElementById("restartBtn").onclick = init;

document.addEventListener("keydown", e => {

  if(e.key==="ArrowUp") movePlayer(-1,0);
  if(e.key==="ArrowDown") movePlayer(1,0);
  if(e.key==="ArrowLeft") movePlayer(0,-1);
  if(e.key==="ArrowRight") movePlayer(0,1);

});