# Company search

Find a company even when you only half remember it.

**Live page:** https://ayesha-0202.github.io/company-search/

## What it does
- Searches by name, old name or company number, allowing spelling mistakes
- Picks out a state or year typed with the name
- Warns when a name is also another company's old name
- Filters by state and status

## How it works
`index.html` loads `companies.csv` in the browser. `search.js` cleans, compares and ranks the names. There is no backend.

## Why I built it this way
People rarely remember a company's exact name, and many names look alike. With only 600 companies, the browser can do the search itself.

## Known limits
- Shows only the first 10 matches
- The CSV reader would break on a value containing a comma
