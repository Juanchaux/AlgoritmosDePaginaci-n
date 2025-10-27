// Optimal (OPT) page replacement algorithm
export function runOpt(pages, capacity) {
  let memory = [];
  let pageFaults = 0;
  let framesHistory = [];

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];

    if (!memory.includes(page)) {
      if (memory.length < capacity) {
        memory.push(page);
      } else {
        // Buscar la página que se usará más tarde (o nunca)
        let farthest = -1;
        let replaceIndex = -1;

        for (let j = 0; j < memory.length; j++) {
          const nextUse = pages.slice(i + 1).indexOf(memory[j]);
          if (nextUse === -1) {
            replaceIndex = j;
            break;
          }
          if (nextUse > farthest) {
            farthest = nextUse;
            replaceIndex = j;
          }
        }

        memory[replaceIndex] = page;
      }
      pageFaults++;
    }

    framesHistory.push([...memory]);
  }

  return { pageFaults, frames: framesHistory };
}
