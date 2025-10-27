// MRU (Most Recently Used) page replacement algorithm
export function runMru(pages, capacity) {
  let memory = [];
  let recentlyUsed = [];
  let pageFaults = 0;
  let framesHistory = [];

  for (const page of pages) {
    const index = memory.indexOf(page);

    if (index === -1) {
      if (memory.length < capacity) {
        memory.push(page);
      } else {
        // Página más recientemente usada
        const mostRecent = recentlyUsed[recentlyUsed.length - 1];
        const replaceIndex = memory.indexOf(mostRecent);
        memory[replaceIndex] = page;
      }
      pageFaults++;
    }
    // Actualizar lista de uso reciente
    recentlyUsed = recentlyUsed.filter((p) => p !== page);
    recentlyUsed.push(page);

    framesHistory.push([...memory]);
  }

  return { pageFaults, frames: framesHistory };
}
