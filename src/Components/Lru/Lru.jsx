// LRU page replacement algorithm
export function runLru(pages, capacity) {
  let memory = [];
  let pageFaults = 0;
  let framesHistory = [];

  for (const page of pages) {
    // Si la página no está en memoria
    if (!memory.includes(page)) {
      if (memory.length < capacity) {
        memory.push(page);
      } else {
        // Eliminar la menos recientemente usada (al inicio)
        memory.shift();
        memory.push(page);
      }
      pageFaults++;
    } else {
      // Mover la página usada al final (más recientemente usada)
      memory = memory.filter((p) => p !== page);
      memory.push(page);
    }

    framesHistory.push([...memory]);
  }

  return { pageFaults, frames: framesHistory };
}
