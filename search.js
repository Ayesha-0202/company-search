function clean(name) {
  return name
    .toLowerCase()                    // ignore capital letters
    .replace(/\bm\/s\b\.?/g, " ")     // remove "M/s"
    .replace(/\(\s*p\s*\)/g, " ")     // remove "(P)", short for Private
    .replace(/[^a-z0-9 ]/g, " ")      // remove dots, brackets etc.
    .replace(/\b(private|pvt|limited|ltd)\b/g, " ")
    .replace(/\s+/g, " ")             // many spaces become one
    .trim();                          // remove spaces at the ends
}
function distance(a, b) {
  // row[j] = changes needed to reach the first j letters of b
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1] ? 0 : 1;
      next[j] = Math.min(
        row[j] + 1,        // remove a letter
        next[j - 1] + 1,   // add a letter
        row[j - 1] + same  // keep or change a letter
      );
    }
    row = next;
  }
  return row[b.length];
}
