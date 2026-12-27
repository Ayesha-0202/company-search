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
// Does every typed word match some word in the name?
function matchName(query, name) {
  const words = clean(name || "").split(" ");
  let typos = 0, partial = 0;
  for (const q of clean(query).split(" ")) {
    if (words.includes(q)) continue;                          // exact word
    if (words.some(w => w.startsWith(q))) { partial++; continue; } // half-typed
    const allowed = q.length <= 3 ? 0 : q.length <= 6 ? 1 : 2;
    const best = Math.min(...words.map(w => distance(q, w)));
    if (best > allowed) return null;                          // not a match
    typos += best;
  }
  const extra = Math.max(0, words.length - clean(query).split(" ").length);
  return { score: typos * 2 + partial + extra * 0.1, typos };
}

function findCompanies(query, companies) {
  const typed = query.trim().toLowerCase();
  if (!clean(query)) return [];
  const results = [];
  for (const c of companies) {
    if (typed.length >= 5 && /\d/.test(typed) && c.company_number.toLowerCase().includes(typed)) {
      results.push({ company: c, score: -1, why: "Matched company number" });
      continue;
    }
    const now = matchName(query, c.name);
    const old = c.old_name ? matchName(query, c.old_name) : null;
    if (now && (!old || now.score <= old.score + 0.5)) {
      results.push({ company: c, score: now.score, why: now.typos ? "Close spelling" : "Matched name" });
    } else if (old) {
      results.push({ company: c, score: old.score + 0.5, why: "Matched old name: " + c.old_name });
    }
  }
  return results.sort((a, b) => a.score - b.score);
}
// Pick out a state or year typed along with the name
function readQuery(query, states) {
  let text = query.toLowerCase(), state = "", year = "";
  for (const s of states) {
    if (text.includes(s.toLowerCase())) {
      state = s;
      text = text.replace(s.toLowerCase(), " ");
    }
  }
  const found = text.match(/\b(19|20)\d\d\b/);
  if (found) {
    year = found[0];
    text = text.replace(year, " ");
  }
  return { text: text.trim(), state, year };
}
