function landscape() {
  let s =
    '<svg class="art" aria-hidden="true" viewBox="0 0 540 232"><defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".85" fill="#dcd7d0"/></pattern></defs><rect width="540" height="232" fill="url(#dots)"/>';
  for (let i = -8; i <= 8; i++) {
    let x = 289 + i * 32;
    s +=
      '<path d="M' +
      (x - 224) +
      " 37l448 224M" +
      (x + 224) +
      ' 37l-448 224" stroke="#ece9e4" fill="none"/>';
  }
  let seed = 93,
    rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = -10; k <= 10; k++)
    for (let i = -9; i <= 9; i++) {
      let j = k - i,
        u = i - j,
        x = 293 + u * 16,
        y = 149 + k * 8;
      let h = Math.round(
        7 * Math.exp(-(((u - 3) / 4) ** 2 + (k / 4) ** 2)) +
          3 * Math.exp(-(((u + 5) / 4) ** 2 + ((k - 1) / 4) ** 2)) +
          rand() * 1.7 -
          0.75,
      );
      if (h < 1 || Math.abs(j) > 8 || Math.abs(u) > 14 || y - h * 16 < 12)
        continue;
      let orange = h >= 5 || (h >= 2 && rand() < 0.19);
      let colors = orange
        ? ["#ff9857", "#ff702a", "#ed500d"]
        : h > 2
          ? ["#ffede0", "#ffd4b5", "#ffb987"]
          : ["#fff", "#f6f5f2", "#e9e8e4"];
      for (let z = 0; z < h; z++) {
        s +=
          '<g transform="translate(' +
          x +
          " " +
          (y - 16 * z) +
          ')" stroke="' +
          (orange ? "#fff1e4" : "#d7d5cf") +
          '" stroke-width=".8" stroke-linejoin="round"><path d="M0 -16l16 8-16 8-16-8Z" fill="' +
          colors[0] +
          '"/><path d="M0 0l-16-8v16l16 8Z" fill="' +
          colors[1] +
          '"/><path d="M0 0l16-8v16L0 16Z" fill="' +
          colors[2] +
          '"/></g>';
      }
    }
  for (let [x, y] of [
    [98, 113],
    [210, 36],
    [415, 55],
    [490, 134],
    [124, 190],
  ])
    s +=
      '<path d="M' +
      x +
      " " +
      y +
      'h10m-5-5v10" stroke="#ff6826" stroke-width="1.5"/>';
  return s + "</svg>";
}
