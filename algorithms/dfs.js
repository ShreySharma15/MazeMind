/* ======================================================
   DFS Algorithm
   Stack (LIFO)
   Marks visited when POPPED
   Explores depth first
   ====================================================== */

function dfs(start, target) {

  const explored = new Set();

  const stack = [
    { pos: start, path: [start] }
  ];

  while (stack.length) {

    const { pos, path } = stack.pop();

    const key = `${pos.r},${pos.c}`;

    if (explored.has(key)) continue;

    explored.add(key);

    // Target reached
    if (pos.r === target.r && pos.c === target.c) {

      return {
        path,
        explored,
        stackSnapshot: [...stack].reverse().map(e => e.pos)
      };

    }

    // Push neighbors in reverse order
    for (let i = DIRS.length - 1; i >= 0; i--) {

      const [dr, dc] = DIRS[i];

      const next = {
        r: pos.r + dr,
        c: pos.c + dc
      };

      if (!explored.has(`${next.r},${next.c}`) && passable(next.r, next.c)) {

        stack.push({
          pos: next,
          path: [...path, next]
        });

      }

    }

  }

  return {
    path: null,
    explored,
    stackSnapshot: [...stack].reverse().map(e => e.pos)
  };

}