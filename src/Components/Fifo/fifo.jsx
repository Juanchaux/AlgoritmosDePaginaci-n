// FIFO page replacement algorithm logic
export function runFifo(pages, capacity) {
  let memory = [];
  let pageFaults = 0;
  let framesHistory = []; // para mostrar los estados de los marcos

  for (const page of pages) {
    if (!memory.includes(page)) {
      if (memory.length < capacity) {
        memory.push(page);
      } else {
        memory.shift();
        memory.push(page);
      }
      pageFaults++;
    }
    // guardamos una copia del estado actual de memoria
    framesHistory.push([...memory]);
  }

  return { pageFaults, frames: framesHistory };
}
