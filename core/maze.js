// core/maze.js

function generateMaze() {
  let maze;

  do {
    maze = [];

    for (let r=0; r<ROWS; r++) {

      const row = [];

      for (let c=0; c<COLS; c++)
        row.push(Math.random() < 0.18 ? '#' : '.');

      maze.push(row);
    }

    for (let r=2; r<ROWS-2; r+=3)
      for (let c=2; c<COLS-2; c++)
        if (Math.random() < 0.5)
          maze[r][c] = '#';

    maze[0][0] = 'P';
    maze[ROWS-1][0] = 'E';
    maze[ROWS-1][COLS-1] = 'G';

  } while(
    !pathExists({r:0,c:0},{r:ROWS-1,c:COLS-1},maze) ||
    !pathExists({r:ROWS-1,c:0},{r:0,c:0},maze)
  );

  return maze;
}

function passable(r,c,maze=state.maze){
  return r>=0 && r<ROWS && c>=0 && c<COLS && maze[r][c]!=='#';
}

function findEntities(){

  for(let r=0;r<ROWS;r++)
    for(let c=0;c<COLS;c++){

      if(state.maze[r][c]==='P') state.player={r,c};
      if(state.maze[r][c]==='E') state.enemyStart={r,c};
      if(state.maze[r][c]==='G') state.goal={r,c};

    }
}
function pathExists(start, end, maze) {

  const seen = new Set([`${start.r},${start.c}`]);

  const queue = [start];

  while (queue.length) {

    const cur = queue.shift();

    if (cur.r === end.r && cur.c === end.c)
      return true;

    for (const [dr, dc] of DIRS) {

      const nr = cur.r + dr;
      const nc = cur.c + dc;

      const key = `${nr},${nc}`;

      if (!seen.has(key) && passable(nr, nc, maze)) {

        seen.add(key);

        queue.push({ r: nr, c: nc });

      }
    }
  }

  return false;
}