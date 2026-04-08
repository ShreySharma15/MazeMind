/* ======================================================
   BFS Algorithm
   Queue (FIFO)
   Marks visited when ENQUEUED
   Always finds shortest path
   ====================================================== */

function bfs(start, target) {

  const seen = new Set([`${start.r},${start.c}`]);
  const explored = new Set();

  // Queue structure
  const queue = [
    { pos: start, path: [start] }
  ];

  while (queue.length) {

    const { pos, path } = queue.shift();

    explored.add(`${pos.r},${pos.c}`);

    // Target reached
    if (pos.r === target.r && pos.c === target.c) {

      return {
        path,
        explored,
        queueSnapshot: queue.map(e => e.pos)
      };
    }

    // Explore neighbours
    for (const [dr, dc] of DIRS) {

      const next = {
        r: pos.r + dr,
        c: pos.c + dc
      };

      const key = `${next.r},${next.c}`;

      if (!seen.has(key) && passable(next.r, next.c)) {

        seen.add(key); // visited on enqueue

        queue.push({
          pos: next,
          path: [...path, next]
        });

      }

    }

  }

  return {
    path: null,
    explored,
    queueSnapshot: queue.map(e => e.pos)
  };

}