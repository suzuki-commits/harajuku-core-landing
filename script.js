const qr = document.getElementById("qr");

const finderAt = (x, y, ox, oy) => {
  const lx = x - ox;
  const ly = y - oy;
  if (lx < 0 || lx > 6 || ly < 0 || ly > 6) return null;
  const border = lx === 0 || lx === 6 || ly === 0 || ly === 6;
  const center = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
  return border || center;
};

const finder = (x, y) =>
  finderAt(x, y, 0, 0) ??
  finderAt(x, y, 14, 0) ??
  finderAt(x, y, 0, 14);

for (let y = 0; y < 21; y += 1) {
  for (let x = 0; x < 21; x += 1) {
    const cell = document.createElement("i");
    const seed = (x * 17 + y * 31 + x * y * 7) % 11;
    const timing = x === 8 || y === 8;
    const active =
      finder(x, y) ||
      (timing && (x + y) % 2 === 0) ||
      (!finder(x, y) && seed < 4);

    if (!active) {
      cell.style.background = "transparent";
    }

    qr.appendChild(cell);
  }
}
