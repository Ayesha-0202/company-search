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
