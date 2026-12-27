# company-search
## Progress note
Goal: company search page (plain HTML, CSS, JavaScript) using companies.csv
Ideas: search with half-remembered details (state, year), handle spelling
variants and "Pvt Ltd", warn when a name is also another company's old name,
show what differs between similar companies, suggest what to try if no match.
Done: repo created, companies.csv uploaded
Next: write search.js

# Company search

Find a company even when you only half remember it.

**Live page:** https://ayesha-0202.github.io/company-search/

## What it does
- Searches by name, old name or company number
- Allows spelling mistakes and ignores "M/s", "(P)", "Pvt" and "Ltd"
- Picks out a state or year typed with the name
- Warns when a name is also another company's old name
- Filters by state and status

## How it works
`index.html` loads `companies.csv` in the browser. `search.js` cleans the
names, compares them and ranks the matches. There is no backend.

## Why I built it this way
People rarely remember a company's exact name, so the search accepts half-remembered details and explains why each result appeared. Many names look alike, so it also warns about old-name clashes. With only 600 companies, everything runs in the browser, so no backend is needed.

## Known limits
- Shows only the first 10 matches
- The CSV reader would break on a value containing a comma
