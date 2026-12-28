\## \*\*You’re through: your FileSure project\*\* Inbox | | | :- | | | | - | ### FileSure Careers careers@filesure.in ### | 15:55 (1 minute ago) | | | | -------------------: | -: | -: | | | | | | to me | \[image](https://mail.google.com/mail/u/0/

Pasted · 126 lines



u pitch in a few ideas about how we can solve it and i will choose the suitable one out of it and then guide me through it to build it



I'll check your preferred way of working and look at the actual company list, so the ideas fit the real data.



Read a page



The hard part of this task is near-twins, not typos. "Manthan Logistics Private Limited" is registered separately in Karnataka, Maharashtra, Rajasthan and Telangana, and "Udayan Healthcare Limited" is both a current name and another company's old name.



A. Simple instant search. One search box, filters and result cards, with fuzzy matching from a library (Fuse.js). It's the quickest to build and easy to explain, but it will probably look like many other submissions, and the ranking is harder to control.



B. Search that explains its matches (my pick). You write a small ranking function that ignores differences like "Pvt Ltd" and "Private Limited", handles spelling mistakes, and searches name, old name and number. Each result says why it appeared, such as "Matched old name" or "Close spelling", and similar companies show state, year, status and number clearly. It takes more work than A, but gives you real decisions to talk about in the video.



C. Professional lookup table. A dense, sortable table where CAs and lawyers can tick two companies and compare them side by side. It's great for twins, but comparison wasn't asked for and tables are awkward on phones.



For B, I'd keep it to a static site with no backend or database, hosted on Vercel or GitHub Pages. 600 rows can easily be searched in the browser.



Before we start:



This chat has to be submitted, so choose and question things in your own words. If something I say doesn't make sense or seems wrong, push back. You'll need to explain it in the video and change it live if shortlisted.

Your pasted email includes what looks like a personal application link. A public repo would expose it in ai-chats, so reply to FileSure and ask if you may redact that one link.



Which idea do you want, and are you more comfortable with React or plain JavaScript?



wht other possible ways are there and y is it the way?



Other ways to do the search itself:



Database search (for example Postgres with trigram matching): good when there are lakhs of companies, but for 600 you'd be running a backend you don't need.

Hosted search service (Algolia, Typesense, Meilisearch): strong typo handling with little code, but it needs setting up and you'd have less to explain about how matching works.

AI or embeddings search: tempting with your AI background, but embeddings are built mainly for matching meaning. Your problem is matching spellings and numbers, so they add cost and odd results.

Exact text filtering only: very easy, but it fails the misspelling requirement, so rule it out.



I picked B because the brief says they'll test misspelt names, old names and near-twins. B lets you control what ranks first (an exact number or name should beat a fuzzy guess) and show the user why each result appeared. It also gives you something concrete to explain and change live.



It isn't the only good way, though. Its main risk is that your own ranking code can behave strangely, so you have to test it. If you're short of time or less comfortable with JavaScript, a sensible middle route is Fuse.js for typos, plus a few of your own rules for "Pvt Ltd", company numbers and match labels. You keep most of B's benefit with less tricky code.



Do you want full B or that middle route?



i want u to do deeper mindstorming because u chose from the results u gave in the first try 1000's of students are applying and they will choode from those too so do a deeper brainstorming and come up with different possible solutions than many people turn a blind eye to search for new ideas to solve this issue



Here are angles that go beyond the usual "search box with fuzzy matching", based on patterns in the company list:



Search by what you half remember. Typing "manthan logistics maharashtra 2012" would pick out the state and year and show them as removable filter chips.

Indian spelling variants. Treat "Vasundhara" like "Vasundhra", "Kaveria" like "Kaveriya" and "Yasodeep" like "Yashodeep". People often spell by sound, which generic typo matching may rank poorly.

Messy pasted names. Handle input copied from an invoice or notice, such as "M/s. Kaveriya Trdg. Pvt. Ltd."

Name collision warning. If "Udayan Healthcare Limited" is searched, warn that it's also another company's old name. This could stop a lawyer picking the wrong one.

Spot the difference. Group near-twins together and highlight only what differs: state, year, status or number.

Partial company numbers. The number contains the state code and year, so "TN2019" or a half-copied number can still narrow things down.

No dead ends. Instead of just "no results", say something like "Nothing in Kerala, but 2 matches in other states", with one tap to see them.

Bulk check. A CA pastes 20 names and gets the likely match for each. It's useful, but I'd skip it because it's a second product.



I'd build half-remembered search, spelling variants and the collision warning on top of B, with no dead ends if time allows. Together they tell one clear story: people remember companies imperfectly, and picking the wrong twin is costly.



I can't promise nobody else will think of these, since many applicants will ask AI too. What can set yours apart is doing a few of them well and adding something you noticed yourself. Open the CSV for ten minutes, pretend you're a CA looking for one company, and see where you get confused.



Which of these do you want in, and is there anything you'd add?



i would like to go with thw new idea the main goal of this project is to see how well we work with ai and how well we cant generate new ideas and how comfortably and efficiently we can work with ai



Let's go with the new idea: a search that works with half-remembered details and warns you before you pick the wrong twin. I'll assume plain HTML, CSS and JavaScript, as it's the easiest to explain and change live.



Step 1: set up and decide what "working" means



Create a public GitHub repo called company-search and tick "Add a README".

Clone it and set up the files:

bash

git clone https://github.com/YOUR-USERNAME/company-search.git

cd company-search

touch index.html style.css search.js app.js

mkdir ai-chats

Download the CSV into that folder as companies.csv.

Add these test searches to README.md:

Search	What should happen

manthan logistics maharashtra	The Maharashtra one comes first

Vasundhara Chemicals Kerala	Finds "Vasundhra" despite the spelling

M/s. Zephyrs Foods Pvt. Ltd.	Finds Zephyrus Foods Private Limited

Udayan Healthcare Limited	Shows both current companies and warns about the old-name match

Infosys	Says there's no match and what to try

Add two searches of your own after browsing the CSV. This is where your ideas show, and it's a good story for the video.

Commit and push:

bash

git add .

git commit -m "Add project files and test searches"

git push



Writing the tests first means you can check what the AI builds instead of just trusting it.



Send me your two searches and what you expect from each. Next we'll build search.js, starting with cleaning up names ("M/s", "Pvt Ltd", punctuation), and test it before touching the design.



purilaa clean and clear and easy ah help me step by step



No problem. We'll do one small step at a time.



What we're building: a page where you type a company name, even with mistakes, and it finds the right company.



Right now, do only this: create a folder online for your code.



Go to github.com and sign in (or sign up).

Click the + at the top right, then New repository.

In Repository name, type company-search.

Choose Public.

Turn on Add a README.

Click the green Create repository button.



A repository is just your project folder on GitHub.



When you see your new page with README on it, type done. If you get stuck, send me a screenshot.



done and beware of tokens u may run out of tokens and i would be left stranded



Nice work! 🎉 You won't be stranded. I can't see how much usage you have left, but we'll keep a note so you can carry on in a new chat or another AI tool (export that chat too).



Step 2: add the company list and a progress note



Download the CSV. Make sure the file is named companies.csv.

On your GitHub page, click Add file → Upload files.

Drag companies.csv in, then click Commit changes (that means "save").

Open README.md and click the pencil icon.

Paste this at the bottom, then click Commit changes:

\## Progress note

Goal: company search page (plain HTML, CSS, JavaScript) using companies.csv

Ideas: search with half-remembered details (state, year), handle spelling

variants and "Pvt Ltd", warn when a name is also another company's old name,

show what differs between similar companies, suggest what to try if no match.

Done: repo created, companies.csv uploaded

Next: write search.js



If this chat ends, paste that note into a new one and say "continue from here".



Type done when it's uploaded.



Hidden

Images hidden when shared



Your repo is created ✅ but companies.csv isn't there yet: only README.md is listed. You're on the page showing your first save, so let's go back.



Click <> Code at the top left.

Click Add file (next to the green Code button), then Upload files.

Drag companies.csv into the box. It's probably in your Downloads folder. If you don't have it, download it here first.

Wait for the file name to appear, then click the green Commit changes button.



Then paste the progress note into README.md, if you haven't already.



Send me a screenshot of the <> Code page. You should see both companies.csv and README.md.



Hidden

Images hidden when shared



Perfect, both files are there ✅



Step 3: add your progress note



Click the pencil ✏️ icon on the right side of the README box.

Click below # company-search and paste this:

\## Progress note

Goal: company search page (plain HTML, CSS, JavaScript) using companies.csv

Ideas: search with half-remembered details (state, year), handle spelling

variants and "Pvt Ltd", warn when a name is also another company's old name,

show what differs between similar companies, suggest what to try if no match.

Done: repo created, companies.csv uploaded

Next: write search.js

Click the green Commit changes button (top right), then click it again in the pop-up.



Type done after this. Next we start writing the search code 🔍



done



Step 4: teach the code to clean names 🧹



People type "M/s. Kaveriya Trading Pvt. Ltd." but the list says "Kaveriya Trading Private Limited". So we remove the extra bits from both before comparing.



On your repo page, click Add file → Create new file.

Name it search.js.

Paste this, then click Commit changes:

js

function clean(name) {

&#x20; return name

&#x20;   .toLowerCase()                    // ignore capital letters

&#x20;   .replace(/\\bm\\/s\\b\\.?/g, " ")     // remove "M/s"

&#x20;   .replace(/\[^a-z0-9 ]/g, " ")      // remove dots, brackets etc.

&#x20;   .replace(/\\b(private|pvt|limited|ltd)\\b/g, " ")

&#x20;   .replace(/\\s+/g, " ")             // many spaces become one

&#x20;   .trim();                          // remove spaces at the ends

}



Now test it:



Open a new tab and press F12, then click Console.

Paste the same code and press Enter. If Chrome blocks pasting, type allow pasting first. It will show undefined, which is normal.

Type this and press Enter:

js

clean("M/s. Kaveriya Trading Pvt. Ltd.")



You should see 'kaveriya trading'.



Then try one messy name of your own and send me a screenshot. Your own tests are a nice thing to show in the video 🎥



which is my repo page?



It's your company-search page, where you added the README:



https://github.com/Ayesha-0202/company-search



Open it, click Add file → Create new file, and name it search.js. Then paste the code from Step 4 and click Commit changes.



Hidden

Images hidden when shared



how to open a tab?/



search.js is saved ✅ Now let's test it.



Press Ctrl + T. A new empty tab opens (or click the + next to your tabs).

Press F12. A panel opens. (On some laptops it's Fn + F12, or use Ctrl + Shift + J.)

Click Console at the top of that panel.

Open search.js on your GitHub tab, click the copy icon 📋 above the code, and come back.

Click next to the > symbol, paste with Ctrl + V, and press Enter. If Chrome blocks it, type allow pasting, press Enter, then paste again.

Type this and press Enter:

js

clean("M/s. Kaveriya Trading Pvt. Ltd.")



You should see 'kaveriya trading'. Send me a screenshot of what you get 📸



Hidden

Images hidden when shared



You're in the right place 👍 That yellow warning is normal. Chrome shows it to stop people pasting harmful code. Our code only tidies up a name.



Click next to the blue > arrow.

Type allow pasting (don't paste it) and press Enter.

Now paste the code from search.js and press Enter. It should show undefined, which is fine.

Type this and press Enter:

js

clean("M/s. Kaveriya Trading Pvt. Ltd.")



The red message at the bottom is about that web page's styling, not your code, so ignore it.



Send me a screenshot of the result 📸



Hidden

Images hidden when shared



It works! 🎉 Your code turned M/s. Kaveriya Trading Pvt. Ltd. into kaveriya trading. You can close that "badge" pop-up.



Step 5: try to break it 🔨



The brief checks how you test AI's work, so now you make up a messy name. Type it like this and press Enter:



js

clean("your messy name here")



Some ideas to twist in your own way:



A company name with (India) in it

Extra spaces and ALL CAPITALS

A short form someone might type, like Co. or Pvt.Ltd with no space



Look at the result and ask yourself: "Is anything left that shouldn't be, or has something important gone?"



Send me a screenshot and tell me in your own words what you think. It's fine if it looks wrong. A mistake you catch and fix is exactly what they ask to see in the video 🎥



Hidden

Images hidden when shared



That ran fine 👍 You typed my placeholder words exactly, so it just gave them back. Replace the words inside the quotes with a company name.



Try this one. Many people in India write "Private" as (P):



js

clean("GIRNAR   Infra (P) Ltd")



Press Enter and look closely at the answer. Is there anything left that shouldn't be there? 🔍



Tell me what you notice in your own words, even in Tanglish, and send a screenshot. Then we'll fix it together.



clean("GIRNAR   Infra (P) Ltd")

'girnar infra p'



You found a bug! 🐞 There's a leftover p from (P), which means "Private". It should be girnar infra.



Why: the code removed the brackets first, so p was left alone, and it didn't know that p meant Private.



Fix it:



On GitHub, open search.js and click the pencil ✏️.

Find the line with // remove "M/s".

Just below it, add this line:

js

&#x20;   .replace(/\\(\\s\*p\\s\*\\)/g, " ")     // remove "(P)", short for Private

Click Commit changes, and use this as the message: Fix leftover p from (P) Ltd



It must come before the line that removes brackets, or it can't find (P).



Test again:



Copy the whole new code from search.js.

Paste it in the Console and press Enter.

Press the ↑ arrow key until your GIRNAR line comes back, then press Enter.



You should see 'girnar infra'. Send me a screenshot 📸



🎥 Note this for your video: "The AI's first code left a p behind for (P) Ltd. I tested it, noticed it and fixed it." It's a real example of what the AI got wrong, which they asked for.



donee



Great, your first bug is fixed 🎉 (If it didn't show 'girnar infra', send me a screenshot before going on.)



Step 6: handle spelling mistakes ✍️



This function counts how many letters you must add, remove or change to turn one word into another. A small number means the words are close.



Open search.js and click the pencil ✏️.

Go to the very bottom, below the last }, and paste this:

js

function distance(a, b) {

&#x20; // row\[j] = changes needed to reach the first j letters of b

&#x20; let row = Array.from({ length: b.length + 1 }, (\_, j) => j);

&#x20; for (let i = 1; i <= a.length; i++) {

&#x20;   const next = \[i];

&#x20;   for (let j = 1; j <= b.length; j++) {

&#x20;     const same = a\[i - 1] === b\[j - 1] ? 0 : 1;

&#x20;     next\[j] = Math.min(

&#x20;       row\[j] + 1,        // remove a letter

&#x20;       next\[j - 1] + 1,   // add a letter

&#x20;       row\[j - 1] + same  // keep or change a letter

&#x20;     );

&#x20;   }

&#x20;   row = next;

&#x20; }

&#x20; return row\[b.length];

}

Click Commit changes with the message Add spelling distance.

Copy the whole file, paste it in the Console and press Enter.

Test it:

js

distance("vasundhara", "vasundhra")



It should show 1, because there's just one extra a.



Now try your own: spell a company name wrongly, the way you might type it, and compare it with the right one. Send me a screenshot 📸



Add spelling distance. add this in description??



No, put it in the top box, called Commit message. Leave the description box empty, then click the green Commit changes button.



clean("GIRNAR   Infra (P) Ltd")

'girnar infra'

function clean(name) {

&#x20; return name

&#x20;   .toLowerCase()                    // ignore capital letters

&#x20;   .replace(/\\bm\\/s\\b\\.?/g, " ")     // remove "M/s"

&#x20;   .replace(/\\(\\s\*p\\s\*\\)/g, " ")     // remove "(P)", short for Private

&#x20;   .replace(/\[^a-z0-9 ]/g, " ")      // remove dots, brackets etc.

&#x20;   .replace(/\\b(private|pvt|limited|ltd)\\b/g, " ")

&#x20;   .replace(/\\s+/g, " ")             // many spaces become one

&#x20;   .trim();                          // remove spaces at the ends

}

undefined

distance("vasundhara", "vasundhra")

VM127:1 Uncaught ReferenceError: distance is not defined

&#x20;   at <anonymous>:1:1



Your fix works: 'girnar infra' ✅



The error distance is not defined means the Console never got the new function. What you pasted has only clean.



Open search.js on GitHub and scroll down. Is there a function distance below clean?



If it's there: click the copy icon 📋 at the top right of the code, so you get the whole file. Paste it in the Console, press Enter, then run:



js

distance("vasundhara", "vasundhra")



If it's not there: it didn't get saved. Click the pencil ✏️, paste the distance code from Step 6 at the bottom, and click Commit changes. Then do the copy and test above.



You should see 1. If not, send me a screenshot of your search.js page 📸



Hidden

Images hidden when shared



Your file is correct ✅ Both functions are saved. Only the Console has the old copy.



On this page, click the copy icon (two squares 📋, next to Raw). It copies the whole file, so don't select by mouse.

Go to your New Tab with the Console.

Press Ctrl + L inside the Console to clear it.

Click next to >, press Ctrl + V, then Enter. You should see undefined.

Type this and press Enter:

js

distance("vasundhara", "vasundhra")



You should get 1 🎯 Tell me what number you see.



1



1 is correct! 🎯 Your spelling check works.



Step 7: make your first web page 🌐



This loads your company list into a real page.



On your repo page, click Add file → Create new file.

Name it index.html.

Paste this:

html

<!DOCTYPE html>

<html lang="en">

<head>

&#x20; <meta charset="utf-8">

&#x20; <meta name="viewport" content="width=device-width, initial-scale=1">

&#x20; <title>Company search</title>

</head>

<body>

&#x20; <h1>Company search</h1>

&#x20; <p id="status">Loading...</p>



&#x20; <script src="search.js"></script>

&#x20; <script>

&#x20;   let companies = \[];



&#x20;   fetch("companies.csv")

&#x20;     .then(response => response.text())

&#x20;     .then(text => {

&#x20;       const lines = text.trim().split(/\\r?\\n/);

&#x20;       const headings = lines\[0].split(",");

&#x20;       // turn each line into { name: ..., state: ... }

&#x20;       companies = lines.slice(1).map(line => {

&#x20;         const values = line.split(",");

&#x20;         return Object.fromEntries(headings.map((h, i) => \[h, values\[i]]));

&#x20;       });

&#x20;       document.getElementById("status").textContent =

&#x20;         "Loaded " + companies.length + " companies";

&#x20;     });

&#x20; </script>

</body>

</html>

Click Commit changes, with the message Add first page.



Now put it online:



Click Settings (top of your repo), then Pages (left side).

Under Branch, choose main, then click Save.

Wait a minute or two, then open https://ayesha-0202.github.io/company-search/



You should see Loaded 600 companies. It'll look plain for now; we'll design it later 🎨



Send me a screenshot of that page 📸



Hidden

Images hidden when shared



Your website is live! 🎉 All 600 companies are loading. Now let's add the search box, in two small parts.



Part A: the matching code



Open search.js, click the pencil ✏️, paste this at the very bottom, and commit with the message Add company matching.



js

// Does every typed word match some word in the name?

function matchName(query, name) {

&#x20; const words = clean(name || "").split(" ");

&#x20; let typos = 0, partial = 0;

&#x20; for (const q of clean(query).split(" ")) {

&#x20;   if (words.includes(q)) continue;                          // exact word

&#x20;   if (words.some(w => w.startsWith(q))) { partial++; continue; } // half-typed

&#x20;   const allowed = q.length <= 3 ? 0 : q.length <= 6 ? 1 : 2;

&#x20;   const best = Math.min(...words.map(w => distance(q, w)));

&#x20;   if (best > allowed) return null;                          // not a match

&#x20;   typos += best;

&#x20; }

&#x20; const extra = Math.max(0, words.length - clean(query).split(" ").length);

&#x20; return { score: typos \* 2 + partial + extra \* 0.1, typos };

}



function findCompanies(query, companies) {

&#x20; const typed = query.trim().toLowerCase();

&#x20; if (!clean(query)) return \[];

&#x20; const results = \[];

&#x20; for (const c of companies) {

&#x20;   if (typed.length >= 5 \&\& /\\d/.test(typed) \&\& c.company\_number.toLowerCase().includes(typed)) {

&#x20;     results.push({ company: c, score: -1, why: "Matched company number" });

&#x20;     continue;

&#x20;   }

&#x20;   const now = matchName(query, c.name);

&#x20;   const old = c.old\_name ? matchName(query, c.old\_name) : null;

&#x20;   if (now \&\& (!old || now.score <= old.score + 0.5)) {

&#x20;     results.push({ company: c, score: now.score, why: now.typos ? "Close spelling" : "Matched name" });

&#x20;   } else if (old) {

&#x20;     results.push({ company: c, score: old.score + 0.5, why: "Matched old name: " + c.old\_name });

&#x20;   }

&#x20; }

&#x20; return results.sort((a, b) => a.score - b.score);

}



Part B: the search box



Open index.html, click the pencil ✏️, and make these two changes.



Find this line:

html

&#x20; <p id="status">Loading...</p>



Replace it with:



html

&#x20; <input id="box" type="search" placeholder="Company name or number">

&#x20; <p id="status">Loading...</p>

&#x20; <ul id="results"></ul>

Find </script> at the bottom (the last one) and paste this just above it:

js

&#x20;   document.getElementById("box").addEventListener("input", event => {

&#x20;     const found = findCompanies(event.target.value, companies);

&#x20;     const list = document.getElementById("results");

&#x20;     list.textContent = "";

&#x20;     for (const r of found.slice(0, 10)) {

&#x20;       const c = r.company;

&#x20;       const item = document.createElement("li");

&#x20;       item.textContent = `${c.name} | ${c.state} | ${c.incorporated.slice(0, 4)} | ${c.status} | ${c.company\_number} (${r.why})`;

&#x20;       list.appendChild(item);

&#x20;     }

&#x20;     document.getElementById("status").textContent =

&#x20;       !event.target.value.trim() ? "Type to search" : found.length + " matches";

&#x20;   });



Commit with the message Add search box. Wait a minute or two, refresh your page with Ctrl + Shift + R, and type udayan healthcare.



Send me a screenshot 📸 and tell me if anything in the results looks odd to you.



which page?



Your website, this one:



https://ayesha-0202.github.io/company-search/



The order is:



On GitHub: edit search.js (Part A) and commit.

On GitHub: edit index.html (Part B) and commit.

Wait 1–2 minutes.

On your website tab (the one titled "Company search"), press Ctrl + Shift + R to refresh.

Type udayan healthcare in the search box.



Then send me a screenshot 📸



Company search

5 matches



Udayan Healthcare Limited | Delhi | 2015 | Active | U42279DL2015PLC104384 (Matched name)

Udayan Healthcare Limited | Uttar Pradesh | 2001 | Active | U36867UP2001PLC136990 (Matched name)

Udayan Healthcare Private Limited | Kerala | 2022 | Active | U77644KL2022PTC152334 (Matched name)

Udayan Healthcare Private Limited | Telangana | 2013 | Amalgamated | U31713TG2013PTC153841 (Matched name)

Vasundhra Packaging Limited | Maharashtra | 2014 | Under Liquidation | U86586MH2014PLC102740 (Matched old name: Udayan Healthcare Limited)



It's working! 🎉 Your search found all 5, including the company that used to be called Udayan Healthcare.



But a CA in a hurry could miss that last line, so let's add your warning idea ⚠️



Open index.html and click the pencil ✏️.



Change 1: find this line:



html

&#x20; <p id="status">Loading...</p>



Paste this just below it:



html

&#x20; <p id="warning" style="background:#fff3cd;color:#111;padding:8px" hidden></p>



Change 2: find the line list.textContent = ""; and paste this just below it:



js

&#x20;     const names = new Set(found.map(r => clean(r.company.name)));

&#x20;     const clash = found.find(r => r.why.startsWith("Matched old name") \&\& names.has(clean(r.company.old\_name)));

&#x20;     const warning = document.getElementById("warning");

&#x20;     warning.hidden = !clash;

&#x20;     if (clash) {

&#x20;       warning.textContent = `⚠️ Check carefully: "${clash.company.old\_name}" is also the old name of ${clash.company.name} (${clash.company.state}).`;

&#x20;     }



Commit with the message Add old name warning. Wait 1–2 minutes, press Ctrl + Shift + R on your website, and search udayan healthcare again.



You should see a yellow warning above the results. Send me a screenshot 📸



Hidden

Images hidden when shared



Your warning works! ⚠️✅ This is the part that can make your project stand out.



Step 8: state and status filters (the brief asks for these)



To avoid find-and-replace mistakes, replace the whole file this time. Open index.html, click the pencil ✏️, press Ctrl + A, paste this, and commit with the message Add filters and no-match help.



html

<!DOCTYPE html>

<html lang="en">

<head>

&#x20; <meta charset="utf-8">

&#x20; <meta name="viewport" content="width=device-width, initial-scale=1">

&#x20; <title>Company search</title>

</head>

<body>

&#x20; <h1>Company search</h1>

&#x20; <input id="box" type="search" placeholder="Company name or number">

&#x20; <select id="state"><option value="">All states</option></select>

&#x20; <select id="status-filter"><option value="">All statuses</option></select>

&#x20; <p id="status">Loading...</p>

&#x20; <p id="warning" style="background:#fff3cd;color:#111;padding:8px" hidden></p>

&#x20; <ul id="results"></ul>



&#x20; <script src="search.js"></script>

&#x20; <script>

&#x20;   let companies = \[];

&#x20;   const $ = id => document.getElementById(id);



&#x20;   // add each state or status to its dropdown once

&#x20;   function fill(select, key) {

&#x20;     for (const value of \[...new Set(companies.map(c => c\[key]))].sort()) {

&#x20;       select.add(new Option(value, value));

&#x20;     }

&#x20;   }



&#x20;   function show() {

&#x20;     const query = $("box").value;

&#x20;     const all = findCompanies(query, companies);

&#x20;     const found = all.filter(r =>

&#x20;       (!$("state").value || r.company.state === $("state").value) \&\&

&#x20;       (!$("status-filter").value || r.company.status === $("status-filter").value));



&#x20;     // warning checks all matches, so a filter cannot hide it

&#x20;     const names = new Set(all.map(r => clean(r.company.name)));

&#x20;     const clash = all.find(r => r.why.startsWith("Matched old name") \&\& names.has(clean(r.company.old\_name)));

&#x20;     $("warning").hidden = !clash;

&#x20;     if (clash) {

&#x20;       $("warning").textContent = `⚠️ Check carefully: "${clash.company.old\_name}" is also the old name of ${clash.company.name} (${clash.company.state}).`;

&#x20;     }



&#x20;     $("results").textContent = "";

&#x20;     for (const r of found.slice(0, 10)) {

&#x20;       const c = r.company;

&#x20;       const item = document.createElement("li");

&#x20;       item.textContent = `${c.name} | ${c.state} | ${c.incorporated.slice(0, 4)} | ${c.status} | ${c.company\_number} (${r.why})`;

&#x20;       $("results").appendChild(item);

&#x20;     }



&#x20;     let message = found.length + " matches";

&#x20;     if (found.length > 10) message += ", showing the first 10. Add more of the name or use a filter.";

&#x20;     if (!found.length \&\& all.length) message = `Nothing with these filters, but ${all.length} matches without them. Set the filters back to "All".`;

&#x20;     if (!all.length) message = "No match. Try fewer words, the old name, or the company number.";

&#x20;     if (!query.trim()) message = "Type a company name or number to search.";

&#x20;     $("status").textContent = message;

&#x20;   }



&#x20;   for (const id of \["box", "state", "status-filter"]) $(id).addEventListener("input", show);



&#x20;   fetch("companies.csv")

&#x20;     .then(response => response.text())

&#x20;     .then(text => {

&#x20;       const lines = text.trim().split(/\\r?\\n/);

&#x20;       const headings = lines\[0].split(",");

&#x20;       companies = lines.slice(1).map(line => {

&#x20;         const values = line.split(",");

&#x20;         return Object.fromEntries(headings.map((h, i) => \[h, values\[i]]));

&#x20;       });

&#x20;       fill($("state"), "state");

&#x20;       fill($("status-filter"), "status");

&#x20;       show();

&#x20;     });

&#x20; </script>

</body>

</html>



Wait 1–2 minutes, press Ctrl + Shift + R, search udayan healthcare and pick Kerala.



You should see 1 result, with the warning still there. Send me a screenshot 📸 Next comes the design 🎨



Hidden

Images hidden when shared



Your search still works, but the two dropdowns (All states, All statuses) are missing, so this is the old version of the page.



Open your file here: https://github.com/Ayesha-0202/company-search/blob/main/index.html

Look for this line near the top:

html

<select id="state">



If it's not there, the change wasn't saved. Click the pencil ✏️, press Ctrl + A, paste the whole code from Step 8, and click Commit changes (then confirm in the pop-up).



If it is there, the website just hasn't updated yet. Wait 2 minutes, go to your website tab and press Ctrl + Shift + R.



Once you see the two dropdowns next to the search box, pick Kerala and send me a screenshot 📸



Hidden

Images hidden when shared



The filters are here now ✅ The new version has loaded.



Test them:



Type udayan healthcare.

Choose Kerala in "All states". You should see 1 result, with the warning still showing.

Now choose Gujarat. You should see a message saying there's nothing with these filters, but 5 matches without them.



Then one test I expect to fail 🔨 Set the state back to All states and type:



manthan logistics maharashtra



It will probably say No match, because the search thinks "maharashtra" is part of the company name. This is your half-remembered search idea, which we haven't built yet.



Send me a screenshot of that last search 📸 Then we'll fix it, and you'll have another before-and-after for your video 🎥



donee



Good. If manthan logistics maharashtra showed No match, that's the gap we're fixing now. The search will pick out a state or year from what you type.



Step 9, change 1: open search.js, click the pencil ✏️, paste this at the very bottom, and commit.



js

// Pick out a state or year typed along with the name

function readQuery(query, states) {

&#x20; let text = query.toLowerCase(), state = "", year = "";

&#x20; for (const s of states) {

&#x20;   if (text.includes(s.toLowerCase())) {

&#x20;     state = s;

&#x20;     text = text.replace(s.toLowerCase(), " ");

&#x20;   }

&#x20; }

&#x20; const found = text.match(/\\b(19|20)\\d\\d\\b/);

&#x20; if (found) {

&#x20;   year = found\[0];

&#x20;   text = text.replace(year, " ");

&#x20; }

&#x20; return { text: text.trim(), state, year };

}



Change 2: open index.html and click the pencil ✏️. Select from const all = down to the line ending $("status-filter").value)); and replace it with:



js

&#x20;     const hint = readQuery(query, \[...new Set(companies.map(c => c.state))]);

&#x20;     const all = findCompanies(hint.text, companies);

&#x20;     const found = all.filter(r =>

&#x20;       (!hint.state || r.company.state === hint.state) \&\&

&#x20;       (!hint.year || r.company.incorporated.startsWith(hint.year)) \&\&

&#x20;       (!$("state").value || r.company.state === $("state").value) \&\&

&#x20;       (!$("status-filter").value || r.company.status === $("status-filter").value));



Change 3: find $("status").textContent = message; and paste this just above it:



js

&#x20;     if (hint.state || hint.year) message += ` (From your typing: ${\[hint.state, hint.year].filter(Boolean).join(", ")})`;



Commit, wait 1–2 minutes, press Ctrl + Shift + R, and type manthan logistics maharashtra.



You should see 1 result, the Maharashtra one. Send me a screenshot 📸



doneeee



Nice 👍 Since I can't see your page, check this: does manthan logistics maharashtra show 1 match, ending with (From your typing: Maharashtra)? If not, send me a screenshot.



Now one more test 🔨 Clear the box and type only:



kerala



I expect it to say No match, which is wrong because there are many Kerala companies. That's a flaw in the code I gave you. Let's fix it.



Open index.html and click the pencil ✏️.

Find this line:

js

&#x20;     if (!query.trim()) message = "Type a company name or number to search.";

Paste this just below it:

js

&#x20;     if ((hint.state || hint.year) \&\& !clean(hint.text)) message = "Now add part of the company name.";

Commit with the message Ask for name when only state or year typed.

Wait 1–2 minutes, press Ctrl + Shift + R, and type kerala again.



You should see "Now add part of the company name." Send me a screenshot 📸



After this we do the design 🎨, which counts as much as the code.



Company search

kerala



All states



All statuses

Now add part of the company name. (From your typing: Kerala)



That's correct ✅ Now the design 🎨



Open index.html, click the pencil ✏️, press Ctrl + A, paste this, and commit with the message Add design.



html

<!DOCTYPE html>

<html lang="en">

<head>

&#x20; <meta charset="utf-8">

&#x20; <meta name="viewport" content="width=device-width, initial-scale=1">

&#x20; <title>Company search</title>

&#x20; <style>

&#x20;   :root { --accent: #1d4ed8; --grey: #5b6472; --line: #dde1e7; }

&#x20;   \* { box-sizing: border-box; }

&#x20;   body { margin: 0; background: #f6f7f9; color: #14181f; font: 16px/1.5 system-ui, sans-serif; }

&#x20;   main { max-width: 720px; margin: 0 auto; padding: 32px 16px; }

&#x20;   h1 { margin: 0; font-size: 28px; }

&#x20;   .intro, #status, .details { color: var(--grey); }

&#x20;   input, select { font: inherit; padding: 12px; border: 1px solid var(--line); border-radius: 8px; background: white; }

&#x20;   input { width: 100%; border-color: var(--accent); }

&#x20;   .filters { display: flex; gap: 8px; margin-top: 8px; }

&#x20;   select { flex: 1; min-width: 0; }

&#x20;   #warning { background: #fff3cd; border: 1px solid #f0d58a; border-radius: 8px; padding: 12px; }

&#x20;   ul { list-style: none; padding: 0; }

&#x20;   li { background: white; border: 1px solid var(--line); border-radius: 10px; padding: 16px; margin-bottom: 10px; overflow-wrap: anywhere; }

&#x20;   .name { font-weight: 600; font-size: 18px; }

&#x20;   .why { color: var(--accent); font-size: 14px; }

&#x20;   .status { display: inline-block; padding: 0 8px; border-radius: 99px; background: #fdecec; color: #9b1c1c; font-size: 14px; }

&#x20;   .status.Active { background: #e5f5ea; color: #166534; }

&#x20; </style>

</head>

<body>

<main>

&#x20; <h1>Company search</h1>

&#x20; <p class="intro">Spelling not exact? That's fine. Try a name, old name or company number.</p>

&#x20; <input id="box" type="search" maxlength="120" aria-label="Company name or number" placeholder="e.g. manthan logistics maharashtra">

&#x20; <div class="filters">

&#x20;   <select id="state" aria-label="State"><option value="">All states</option></select>

&#x20;   <select id="status-filter" aria-label="Status"><option value="">All statuses</option></select>

&#x20; </div>

&#x20; <p id="status" aria-live="polite">Loading...</p>

&#x20; <p id="warning" hidden></p>

&#x20; <ul id="results"></ul>

</main>



<script src="search.js"></script>

<script>

&#x20; let companies = \[];

&#x20; const $ = id => document.getElementById(id);



&#x20; function fill(select, key) {

&#x20;   for (const value of \[...new Set(companies.map(c => c\[key]))].sort()) {

&#x20;     select.add(new Option(value, value));

&#x20;   }

&#x20; }



&#x20; // make one line of a result card

&#x20; function line(tag, className, text) {

&#x20;   const element = document.createElement(tag);

&#x20;   element.className = className;

&#x20;   element.textContent = text;

&#x20;   return element;

&#x20; }



&#x20; function show() {

&#x20;   const query = $("box").value;

&#x20;   const hint = readQuery(query, \[...new Set(companies.map(c => c.state))]);

&#x20;   const all = findCompanies(hint.text, companies);

&#x20;   const found = all.filter(r =>

&#x20;     (!hint.state || r.company.state === hint.state) \&\&

&#x20;     (!hint.year || r.company.incorporated.startsWith(hint.year)) \&\&

&#x20;     (!$("state").value || r.company.state === $("state").value) \&\&

&#x20;     (!$("status-filter").value || r.company.status === $("status-filter").value));



&#x20;   const names = new Set(all.map(r => clean(r.company.name)));

&#x20;   const clash = all.find(r => r.why.startsWith("Matched old name") \&\& names.has(clean(r.company.old\_name)));

&#x20;   $("warning").hidden = !clash;

&#x20;   if (clash) {

&#x20;     $("warning").textContent = `⚠️ Check carefully: "${clash.company.old\_name}" is also the old name of ${clash.company.name} (${clash.company.state}).`;

&#x20;   }



&#x20;   $("results").textContent = "";

&#x20;   for (const r of found.slice(0, 10)) {

&#x20;     const c = r.company;

&#x20;     const item = document.createElement("li");

&#x20;     item.append(

&#x20;       line("div", "name", c.name),

&#x20;       line("span", "status " + c.status, c.status),

&#x20;       line("div", "details", `${c.state} · Incorporated ${c.incorporated.slice(0, 4)} · ${c.company\_number}`),

&#x20;       line("div", "why", r.why));

&#x20;     $("results").appendChild(item);

&#x20;   }



&#x20;   let message = found.length + (found.length === 1 ? " match" : " matches");

&#x20;   if (found.length > 10) message += ", showing the first 10. Add a state or year to narrow down.";

&#x20;   if (!found.length \&\& all.length) message = `Nothing with this state, year or status, but ${all.length} without them. Try removing one.`;

&#x20;   if (!all.length) message = "No match. Try fewer words, the old name, or the company number.";

&#x20;   if (!query.trim()) message = "Type a company name or number to search.";

&#x20;   if ((hint.state || hint.year) \&\& !clean(hint.text)) message = "Now add part of the company name.";

&#x20;   if (hint.state || hint.year) message += ` (From your typing: ${\[hint.state, hint.year].filter(Boolean).join(", ")})`;

&#x20;   $("status").textContent = message;

&#x20; }



&#x20; for (const id of \["box", "state", "status-filter"]) $(id).addEventListener("input", show);



&#x20; fetch("companies.csv")

&#x20;   .then(response => response.text())

&#x20;   .then(text => {

&#x20;     const lines = text.trim().split(/\\r?\\n/);

&#x20;     const headings = lines\[0].split(",");

&#x20;     companies = lines.slice(1).map(row => {

&#x20;       const values = row.split(",");

&#x20;       return Object.fromEntries(headings.map((h, i) => \[h, values\[i]]));

&#x20;     });

&#x20;     fill($("state"), "state");

&#x20;     fill($("status-filter"), "status");

&#x20;     show();

&#x20;   })

&#x20;   .catch(() => $("status").textContent = "Could not load the company list. Please refresh.");

</script>

</body>

</html>



Refresh your website and search udayan healthcare. Also open it on your phone.



Now your turn to direct the design: what do you want changed? Colour, spacing, the text at the top? Tell me in your own words, with a screenshot 📸 Your own design choices are good to explain in the video.



Hidden

Images hidden when shared



y is the type company msg at the very bottom  and we can try the design i gavee



Why the message looks stranded: it's where results and "no match" messages appear. With an empty box there's nothing else below it, and the line above already says what to do. So we'll hide it until you type.



Your design works well for this: a big centred headline and one wide search bar. We'll skip the menu and Login, because they'd lead nowhere.



Open index.html, click the pencil ✏️, and make these 4 changes.



1\. Replace everything from <style> to </style> with:



html

&#x20; <style>

&#x20;   \* { box-sizing: border-box; }

&#x20;   body { margin: 0; background: #fcfcfd; color: #1c1f26; font: 16px/1.5 system-ui, sans-serif; }

&#x20;   main { max-width: 760px; margin: 0 auto; padding: 72px 16px 32px; }

&#x20;   .hero { text-align: center; }

&#x20;   h1 { font-size: clamp(30px, 6vw, 48px); line-height: 1.2; margin: 0 0 12px; }

&#x20;   h1 span { color: #4a6cd4; }

&#x20;   .icons { font-size: 28px; opacity: .5; letter-spacing: 40px; }

&#x20;   .intro, #status, .details { color: #5b6472; }

&#x20;   input, select, button { font: inherit; border: 0; background: white; padding: 12px; }

&#x20;   .bar { display: flex; gap: 4px; padding: 6px; margin-top: 28px; background: white; border: 1px solid #b9bfca; border-radius: 12px; }

&#x20;   .bar input { flex: 1; min-width: 0; }

&#x20;   .bar select { border-left: 1px solid #dde1e7; }

&#x20;   button { background: #1c1f26; color: white; border-radius: 8px; padding: 10px 22px; cursor: pointer; }

&#x20;   .more { text-align: right; }

&#x20;   .more select { background: transparent; color: #4a6cd4; padding: 8px 0; }

&#x20;   #status, #warning { text-align: center; }

&#x20;   #status:empty { display: none; }

&#x20;   #warning { background: #fff3cd; border-radius: 8px; padding: 12px; }

&#x20;   ul { list-style: none; padding: 0; }

&#x20;   li { background: white; border: 1px solid #dde1e7; border-radius: 10px; padding: 16px; margin-bottom: 10px; overflow-wrap: anywhere; }

&#x20;   .name { font-weight: 600; font-size: 18px; }

&#x20;   .why { color: #4a6cd4; font-size: 14px; }

&#x20;   .status { display: inline-block; padding: 0 8px; border-radius: 99px; background: #fdecec; color: #9b1c1c; font-size: 14px; }

&#x20;   .status.Active { background: #e5f5ea; color: #166534; }

&#x20;   @media (max-width: 560px) {

&#x20;     main { padding-top: 32px; }

&#x20;     .bar { flex-direction: column; }

&#x20;     .bar select { border-left: 0; border-top: 1px solid #dde1e7; }

&#x20;   }

&#x20; </style>



2\. Replace everything from <main> to </main> with:



html

<main>

&#x20; <div class="hero">

&#x20;   <div class="icons" aria-hidden="true">🏢📄🔍</div>

&#x20;   <h1>Search <span>600 companies</span>,<br>even half-remembered</h1>

&#x20;   <p class="intro">Try a name, old name or company number. Spelling needn't be exact.</p>

&#x20; </div>

&#x20; <div class="bar">

&#x20;   <input id="box" type="search" maxlength="120" aria-label="Company name or number" placeholder="e.g. manthan logistics">

&#x20;   <select id="state" aria-label="State"><option value="">All states</option></select>

&#x20;   <button id="go" type="button">Search</button>

&#x20; </div>

&#x20; <div class="more">

&#x20;   <select id="status-filter" aria-label="Status"><option value="">All statuses</option></select>

&#x20; </div>

&#x20; <p id="status" aria-live="polite">Loading...</p>

&#x20; <p id="warning" hidden></p>

&#x20; <ul id="results"></ul>

</main>



3\. Find message = "Type a company name or number to search."; and replace it with:



js

message = "";



4\. Find for (const id of \["box", "state", "status-filter"]) and paste this just above it:



js

&#x20; $("go").addEventListener("click", show);



Commit with the message New hero design, refresh, and send screenshots from laptop and phone 📸



Hidden

Images hidden when shared



That looks great 🎉 It's very close to your reference.



I see one rough edge: the black box inside the search bar. Let's make the whole bar glow blue instead.



Open index.html and click the pencil ✏️.

Find the line </style> and paste this just above it:

css

&#x20;   .bar input:focus { outline: none; }

&#x20;   .bar:focus-within { border-color: #4a6cd4; box-shadow: 0 0 0 3px #4a6cd433; }

Commit with the message Cleaner search focus.



Then wait 1–2 minutes, refresh, and check two things:



On your laptop, search udayan healthcare

On your phone, open the same link and search it again



Send me both screenshots 📸 The brief says they'll check the phone view, so we mustn't skip it.



Hidden

Images hidden when shared



but i dont like the serch 600 ccompanies...



Both screenshots work well: the phone layout stacks neatly, and the Gujarat message is correct ✅



Pick a new headline:



Option	Headline

A	Find the right company

B	Which company are you looking for?

C	Close enough is good enough to search



I'd pick A: it's short, clear, and fits your idea of avoiding the wrong twin. You can also write your own.



To change it: open index.html, click the pencil ✏️, and find this line:



html

&#x20;   <h1>Search <span>600 companies</span>,<br>even half-remembered</h1>



Replace it with this (option A):



html

&#x20;   <h1>Find the <span>right company</span></h1>



The words inside <span>…</span> show in blue.



Commit with the message Simpler headline, refresh, and tell me which one you went with and why, in one line. That's a good design decision to mention in your video 🎥



nahh something unique and funny and eyecatching too like makes them stay and look at it and go okayy...



Here are some with more personality:



Option	Headline

A	You forgot the name. We didn't.

B	Pvt? Ltd? (P)? Relax.

C	Same name. Different company. Oops?

D	"Something something Traders"? We got you.



I'd go with A. It's funny, quick to read and says what your search does. It's cheeky without being silly, which matters as CAs and lawyers are the users.



In index.html, find the <h1> line and replace it with:



html

&#x20;   <h1>You forgot the name.<br><span>We didn't.</span></h1>



Commit with the message Catchier headline, then refresh.



Or mix these and write your own. A headline that's yours is a lovely thing to talk about in the video: "I rejected the AI's first headline because it felt boring." 🎥



i like D et more creativee dudee u got itt!! i am a clumpsy and funny person who always has something catchy or funny line to sayy



Haha, D it is! 😄 Here it is with extra masala:



Option	Headline

D1	"Something something Traders"? Say no more.

D2	"Uh... that Traders company?" Got it.

D3	It's on the tip of your tongue? We'll take it from there.

D4	"Kaveri... Kaveriya... that one!" Yes, that one.



My favourite is D4: it sounds like a real person fumbling, and it shows off your spelling feature.



In index.html, find the <h1> line and replace it with:



html

&#x20;   <h1>"Kaveri... Kaveriya... that one!"<br><span>Yes, that one.</span></h1>



Then find the line starting <p class="intro"> and replace it with:



html

&#x20;   <p class="intro">Butter-fingered typing welcome. Try a name, old name or company number.</p>



Commit with the message Funnier headline, refresh, and check it on your phone too.



Since you're the funny one, try writing one line of your own. Maybe for the "No match" message, something like how you'd say "oops". Keep the helpful tip after the joke, so people still know what to do. Send me your line and I'll put it in 😄



lovee thesee try some moreee



More coming up 😄



Option	Headline

E	Spell it wrong. Find it right.

F	"That company... you know, THAT one?" Yes, we know.

G	Your memory: 40%. Our search: we'll manage.

H	Typos? Bring them. We've seen worse.

I	Sharma-ji's friend's company? Okay, give us a clue.

J	Forgot the name? Happens to the best CAs.



My top pick is E: short, catchy and instantly clear. F is the funniest if you want people to smile.



And some for the "No match" message:



"Oops, that one's playing hide and seek. Try fewer words, the old name, or the company number."

"We looked everywhere. Even under the sofa. Try fewer words, the old name, or the company number."



To use your pick: put the headline in the <h1> line. For "No match", find message = "No match. and change only the words inside the quotes.



Pick one of each, then let's move on to the README and your video, as those need time too. Which ones? 👀



i likee D2, I ,F somemore like those



Ooh, the "that one... you know" family 😂



Option	Headline

K	"It had 'Infra' in it... I think?" Good enough.

L	Your client said "that textile wala". Say less.

M	"Arre, the one near Uncle's office!" Okay, name-ish?

N	"Starts with M... or was it N?" Let's find out.

O	Boss said "you know which company". You don't. We might.



K and O are my favourites.



An idea: why pick only one? Show a different headline on each refresh 🎲



Open index.html, find the line for (const id of \["box", "state", "status-filter"]) and paste this just above it:



js

&#x20; const headlines = \[

&#x20;   '"Uh... that Traders company?" Got it.',

&#x20;   "Sharma-ji's friend's company? Okay, give us a clue.",

&#x20;   '"That company... you know, THAT one?" Yes, we know.'

&#x20; ];

&#x20; document.querySelector("h1").textContent =

&#x20;   headlines\[Math.floor(Math.random() \* headlines.length)];



These are your D2, I and F, and you can add K or O to the list. The whole headline will be dark, without the blue part.



Commit with the message Rotating funny headlines, then refresh a few times and tell me if you like it 👀



nahh



No problem, one headline it is 👍 I'd go with F: it's funny, and it still sounds like a search page.



In index.html, find the <h1> line and replace it with:



html

&#x20;   <h1>"That company... you know, THAT one?"<br><span>Yes, we know.</span></h1>



If you added the rotating code, delete it, from const headlines down to Math.random() \* headlines.length)];. Otherwise it'll overwrite your headline.



Commit with the message Final headline.



Prefer D2 or I? Just swap the words. Or if "nahh" meant none of these feel right, tell me your own funny line, even a rough one, and I'll polish it 😄



Once this is done, we move to the README and video, so we don't run short of time before Tuesday ⏰



noo somemoree try somemoree



Fresh batch 😄



Option	Headline

P	"Wait, wait, it's coming... it's coming..." Don't strain. Type what you've got.

Q	You: "Some Blue... something?" Us: "Bluepeak. Next."

R	Brain.exe stopped at "Private Limited"?

S	99% sure of the name? The 1% is why we're here.

T	"I'll remember it in the shower." Or just search now.

U	Half a name is still a name.

V	Guess loudly. We'll guess smartly.



My picks are Q for funny and U for classy. Q also shows your search in action.



For Q, use this <h1> line:



html

&#x20;   <h1>You: "Some Blue... something?"<br><span>Us: "Bluepeak?"</span></h1>



I wrote "Bluepeak?" as a question there, because there are several Bluepeak companies.



Pick from these or any earlier one, and you can change it any time later, as it's just one line. Don't let the headline eat your time: the README, chat export and video are still left, and no video means no review ⏰



nahhh i dont like these as the ones i liked earlier



Then go with one you already loved 😄 No need to force a new one.



D2: "Uh... that Traders company?" Got it.

I: Sharma-ji's friend's company? Okay, give us a clue.

F: "That company... you know, THAT one?" Yes, we know.



I'd pick I. It's the most you: desi, funny and easy to remember. "Give us a clue" also invites people to type.



In index.html, replace the <h1> line with:



html

&#x20;   <h1>Sharma-ji's friend's company?<br><span>Okay, give us a clue.</span></h1>



If you added the rotating headline code, delete that too. Then commit with the message Final headline.



Send me a screenshot, and next we'll do the README ⏰



no try some more not very long not very shortt



Medium length, in the same style as the ones you liked 😄



"Uh... that Logistics fellow?" Okay, which one?

Sharma-ji said it's a good company. Which one, though?

"You know na, that Foods company!" We're getting there.

"It was Something Infra, pakka." Pakka? Let's check.

Your uncle's "very famous" company? Let's find it.

"Wait, that Chemicals one... haan!" Haan, found it?



My favourites are 2 and 4.



To use 2, replace the <h1> line with:



html

&#x20;   <h1>Sharma-ji said it's a good company.<br><span>Which one, though?</span></h1>



For any other, put the bold part before <br> and the rest inside <span>.



i like those too now i give u a task brainstorm and take ur time come up with something i  will love as of the ones i liked until now u would have an idea about what i would like so use those and take your time and comeup with few unique ones and done we will select from those and go ahead



You like a fumbled line that sounds like a real person, plus a cheeky reply, with some desi flavour. Here are five made that way:



"Met him at a wedding. He has a company..." Lovely. Called what?

"Arre, that Steels uncle's company!" Uncle needs a surname.

"It's Kaveriya... Kaveriya something." Something what, boss?

"Starts with Z. Very stylish name." Zephyrus, is it?

"The one with the big blue board, no?" Board we can't see. Name, try.



My favourite is 1: everyone has met that person at a wedding 😄 3 is the best fit for your search, because the list really has many Kaveriya companies.



For 1, use:



html

&#x20;   <h1>"Met him at a wedding. He has a company..."<br><span>Lovely. Called what?</span></h1>



Pick one, from these or the earlier ones, and we lock it 🔒 Then it's the README and your video, which matter more now with Tuesday night coming ⏰



all these are not broad idea ones they are focused on a particular thing i dont like it



Got it: lines that fit any company and anyone searching, with no uncle, wedding or "Steels".



"What was that company called again?" Relax, we'll jog your memory.

"It's on the tip of my tongue!" Type it from there.

You remember a bit of it, right? A bit is plenty.

"I know it when I see it." Great, let's show you.

Close enough? That's our speciality. Go on, try us.

Your memory is buffering... Type while it loads.



My pick is 6: everyone gets buffering, it's funny, and it works for any search. 2 is the safest.



For 6, use:



html

&#x20;   <h1>Your memory is buffering...<br><span>Type while it loads.</span></h1>



Which number?



theres no desi kick to it



Broad and desi this time 🌶️



"Arre, what's that company name yaar?" Tension mat lo, type.

"Naam yaad nahi, but I know it!" Chalega. Start typing.

Name is on the tip of your tongue, aa? Konjam type pannunga.

"Ayyo, what was it called?" Relax, we'll find it.

Half yaad hai? Full result milega.

Thoda sa naam, full company. Adjust we will.



My pick is 4: "Ayyo" is instantly desi, and the whole line is still clear to someone who doesn't know Hindi or Tamil. That matters for a real website, so I'd avoid making the full headline Hinglish.



For 4, use:



html

&#x20;   <h1>"Ayyo, what was it called?"<br><span>Relax, we'll find it.</span></h1>



Which one makes you go "okayy..."? 👀



no hindii



No Hindi, done. These get the desi kick from Indian English, so everyone understands them:



"Ayyo, what was that company name?" Don't worry, we'll find it only.

"Name is not coming, aiyo!" No tension. Type what's coming.

Forgot the company name, is it? Happens. Tell us half.

"It's there in my mouth, not coming out!" We'll take it out for you.

You're knowing the company, not the name? Same pinch. Start typing.

"One minute, one minute, I'll tell..." Take your time. Or just type.



My pick is 3: "is it?" and "tell us half" sound very desi, it's clear at a glance, and it matches your half-remembered search.



html

&#x20;   <h1>Forgot the company name, is it?<br><span>Happens. Tell us half.</span></h1>



If you want a Tamil touch instead: "Ayyo, marandhutten!" No problem, type what you remember.



Which one? 👀



nahhh some are longg



Short and snappy, then ✂️



Name forgot, aa? No tension.

Ayyo, which company? Let's find.

Name not coming? It'll come.

Forgot it, is it? Tell us half.

That company, no? Yes, that one.

Aiyo, tip of tongue! Type it out.



My pick is 4: short, desi and it tells people what to do.



html

&#x20;   <h1>Forgot it, is it?<br><span>Tell us half.</span></h1>



2 or 5



5 🎯 "That company, no?" sounds like someone actually talking, and "Yes, that one" is the cheeky reply you like. "It'll come" in 2 doesn't say the page will help.



In index.html, replace the <h1> line with:



html

&#x20;   <h1>That company, no?<br><span>Yes, that one.</span></h1>



If you added the rotating headline code, delete it. Commit with the message Final headline.



Headline locked 🔒 Send me a screenshot, then we do the README.



where??



In your index.html file on GitHub:



Open https://github.com/Ayesha-0202/company-search/blob/main/index.html

Click the pencil ✏️ at the top right.

Press Ctrl + F and search for <h1>. It's below <div class="hero">, and you'll see only your current headline line, something like:

html

&#x20;   <h1>Search <span>600 companies</span>,<br>even half-remembered</h1>

Select that whole line and paste this over it:

html

&#x20;   <h1>That company, no?<br><span>Yes, that one.</span></h1>

Click the green Commit changes button, then confirm in the pop-up.



Wait 1–2 minutes, then open your website and press Ctrl + Shift + R 📸



are we done?? the project is done ryt??



Not yet. The page is built and live, but without the AI chats and video, they won't review it.



Task	Status

Search, filters, old-name warning	✅

Live link and public code	✅

New headline	Check it's showing

Final testing	⬜

README	⬜

AI chats in ai-chats folder	⬜

5-minute video	⬜

Submit on FileSure's page	⬜



You have until Tuesday, 29 Dec, 11:59 pm. Aim to submit by Tuesday afternoon, in case something breaks.



Next: final testing 🔨 Search these on your website:



Type this	You should see

Vasundhara Chemicals Kerala	The Kerala Vasundhra Chemicals

M/s. Zephyrs Foods Pvt. Ltd.	Zephyrus Foods

U42279DL2015PLC104384	Udayan Healthcare, Delhi

Infosys	No match, with a tip

A very long line of random letters	No match, and the page doesn't break



Tell me which ones fail, or send screenshots 📸



And don't forget to ask FileSure about hiding your personal application link before you upload this chat to GitHub.



Company search Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours. FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and t

Pasted · 57 lines



Send your work

We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.

The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:



What you built. Open the page and use it, the way a customer would.

How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.

The decisions you made. What did you choose, and why? What did you decide against?

How you steered the AI. What did you ask for, and where did you have to change its direction?

What the AI got wrong. Show us a real example.

How you fixed it. How did you notice, and what did you do?



Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

Live page

The working page, open to anyone. Not a file and not localhost

GitHub repository

It must be public. We read your code from here, so push all of it

Your AI chats

Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

0 of 10 links

Video

YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch

Anything we should know? optional

0 of 600 characters

I have read how to make the video and I followed it: I explain my project in my own words, and I don’t read from a script

My video shows my screen, face and voice, and every link opens without signing in

Send my project



That's the submit page. Don't press Send yet, because you can send only once.



This brief also shows the marks, and AI steering is the biggest at 35 (architecture 20, functionality 20, presentation 15, design 10).



Do it in this order:



Test the five searches from my last message.

README: a short note on what you built.

Video.

Chats: ask about your personal link first, then export to ai-chats and create the share links.

Send, after opening every link in an Incognito window.



Points for your video (speak in your own words, don't read)



Show it: a misspelling, an old-name warning, filters, "no match" and your phone view.

Trace one search: type manthan logistics maharashtra → it picks out the state → cleans the name → compares it with current and old names, allowing typos → filters → shows cards.

AI got it wrong: (P) Ltd left a stray p, and typing only kerala showed "No match".

You steered it: you asked for deeper ideas, gave a design reference and rejected lots of headlines.

What could break: the code splits the CSV at every comma, so a company name containing a comma would mix up the columns. You'd check this by testing such a row.



Now do step 1 and send me anything that looks wrong 📸



step 1 is donee



Good 👍 Step 2: the README. It's the first thing people see on GitHub.



Open README.md, click the pencil ✏️, press Ctrl + A, and paste this:



markdown

\# Company search



Find a company even when you only half remember it.



\*\*Live page:\*\* https://ayesha-0202.github.io/company-search/



\## What it does

\- Searches by name, old name or company number

\- Allows spelling mistakes and ignores "M/s", "(P)", "Pvt" and "Ltd"

\- Picks out a state or year typed with the name

\- Warns when a name is also another company's old name

\- Filters by state and status



\## How it works

`index.html` loads `companies.csv` in the browser. `search.js` cleans the

names, compares them and ranks the matches. There is no backend.



\## Why I built it this way

(write 2 or 3 lines here)



\## Known limits

\- Shows only the first 10 matches

\- The CSV reader would break on a value containing a comma



Fill in "Why I built it this way" yourself, replacing the text in brackets. Simple English is perfect. Think about:



Why did you choose the half-remembered idea?

Why no backend for 600 companies?



Commit with the message Add README.



Send me your lines if you want me to check them. Next is the video 🎥



wht do i have to say and do in that loom video recordin



Here's what to do on screen. The words should be your own, so these are only cues, not a script.



Time	Do this	Talk about

30 sec	Show the home page	Who you are, what you built

1½ min	Search Vasundhara Chemicals Kerala, then udayan healthcare, pick a state, then type Infosys	Spelling mistake, old-name warning, filters, no match

30 sec	Press F12, then Ctrl + Shift + M for phone view	How it looks on a phone

1 min	Type manthan logistics maharashtra, then show your GitHub files	How typing becomes results: picks out state, cleans, compares, ranks, shows

45 sec	Stay on the page	Why half-remembered search, why no backend, your design and headline choice

45 sec	Show the commit Fix leftover p from (P) Ltd in History	What the AI got wrong, how you noticed and fixed it

15 sec	Close	What could break (commas in the CSV) and how you'd test it



Which file does what:



companies.csv: the data

search.js: cleaning and matching

index.html: the page, filters and results



Tips: keep just these cue words on paper, look at the camera now and then, and do a quick practice first. If you stumble, carry on.



video is ready wht do i have to do now?



Great job getting the video done! 🎉 Now finish these in this order.



1\. Check the video

Open its link in an Incognito window (Ctrl + Shift + N). It should play without signing in, with your screen, face and voice, and be under 10 minutes.



2\. Export your chats

Do this after you've finished chatting, so nothing is missing.



In the Chrome Web Store, search for a Claude chat export to Markdown extension and check its reviews and permissions.

Export this chat as a .md file. Do the same for any other AI chat you used for this project.

Open each file and check that your own messages are all there.

Click Share in each chat and copy the link.



3\. Upload them to GitHub



Put the .md files in a folder named ai-chats on your computer.

On your repo, click Add file → Upload files, drag in the whole folder, and click Commit changes.



Your chat contains your personal application link. If FileSure hasn't allowed you to hide it, leave the file unedited and send your project immediately after uploading.



4\. Send (on FileSure's "Send your work" page)



Box	Paste

Live page	https://ayesha-0202.github.io/company-search/

GitHub	https://github.com/Ayesha-0202/company-search

AI chats	your share links, one per line

Video	your video link



Tick the two boxes, check every link once more, and press Send my project. You can send only once.



Deadline is tomorrow, Tuesday, 11:59 pm, but do it today if you can. You built it, broke it, fixed it and recorded it. All the best, Ayesha! 🌟



Choose Public (the first one, with the globe 🌐). "Open" only lets people in your own Loom workspace watch it, so FileSure couldn't.



Click Public and keep Can view.

Don't set a password.

Click Share or Copy link, whichever saves it.

Paste the link into an Incognito window (Ctrl + Shift + N). It should play without asking you to sign in.



Your video is 8:13, which is within the 10-minute limit ✅ Next, export your chats.



chats are exported and it shows as normal text in notepad?



Checking the chat export before uploading.



Yes, that's correct ✅ Normal readable text is exactly what you want.



Quick check:



Ctrl + Home (top): you see "u pitch in a few ideas..."

Ctrl + End (bottom): you see your latest messages.

The file name ends in .md.



Then upload it:



On GitHub, open the ai-chats folder.

Click Add file → Upload files, choose this new file, and Commit changes.

If the old web-code ai-chats.md is still there, open it, click ⋯ → Delete file, and commit.

Click the new file on GitHub and check that your messages show.



Before sending:



Make a fresh share link for this chat and test it in Incognito.

Your personal application link is in this file and will be public. If FileSure hasn't said you can hide it, leave it as it is and send right after uploading.



Then fill the Send your work page and press Send. You're almost there, Ayesha 🌟

