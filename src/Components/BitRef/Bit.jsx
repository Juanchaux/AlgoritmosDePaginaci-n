// Bit de referencia (Segunda oportunidad)
export function runRefBit(pages, capacity) {
  let frames = new Array(capacity).fill(null);
  let secondChance = new Array(capacity).fill(false);
  let pointer = 0;
  let pageFaults = 0;
  let framesHistory = [];

  function findAndUpdate(page) {
    for (let i = 0; i < capacity; i++) {
      if (frames[i] === page) {
        secondChance[i] = true; // hit → dar segunda oportunidad
        return true;
      }
    }
    return false; // miss
  }

  function replaceAndUpdate(page) {
    while (true) {
      // si la posición actual está vacía → insertar directamente
      if (frames[pointer] === null) {
        frames[pointer] = page;
        secondChance[pointer] = false; // ❗ nuevo entra SIN segunda oportunidad
        pointer = (pointer + 1) % capacity;
        return;
      }

      // si la página actual NO tiene segunda oportunidad → reemplazar
      if (!secondChance[pointer]) {
        frames[pointer] = page;
        secondChance[pointer] = false; // ❗ reiniciar bit
        pointer = (pointer + 1) % capacity;
        return;
      }

      // tenía segunda oportunidad → quitarla y avanzar
      secondChance[pointer] = false;
      pointer = (pointer + 1) % capacity;
    }
  }

  // --- Ejecución ---
  for (const page of pages) {
    if (!findAndUpdate(page)) {
      replaceAndUpdate(page);
      pageFaults++;
    }
    framesHistory.push(frames.filter((f) => f !== null)); // sin null
  }

  return { pageFaults, frames: framesHistory };
}
