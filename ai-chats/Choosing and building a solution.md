# Choosing and building a solution

## User

u pitch in a few ideas about how we can solve it and i will choose the suitable one out of it and then guide me through it to build it

### Pasted
````
## **You’re through: your FileSure project**

Inbox

|    |
| :- |

|   |
| - |

### FileSure Careers careers@filesure.in

###

| 15:55 (1 minute ago) |    |    |
| -------------------: | -: | -: |
|                      |    |    |

| to me | [image](https://mail.google.com/mail/u/0/images/cleardot.gif) |
| ----- | ------------------------------------------------------------- |

|   |
| - |

|                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [FileSure](https://ci3.googleusercontent.com/meips/ADKq_NYJlU49vGOO_rbdhscO15VkoGbnfDZRsUTN-Ptk9ulz85bGNdFDwQvQ5ukjVYdveKsX4T0vgl3fCj5Gt4uH2YwA3Kfpb2dh7IvTDz5FEQ=s0-d-e1-ft#https://www.filesure.in/assets/home/ds-filesure-logo.png)                        |
| Hi Ayesha,<br>We enjoyed your answers. The next step is a small project: Company search. It takes about 3 hours, and you can use any AI tools you like.<br>You have 72 hours. Please send it on your page by Tuesday, 29 December at 11:59 pm India time.<br> |

| [**See my project**](https://careers.filesure.in/a/9a09956f-4365-4dc0-be3d-a7bcef9cacd1/hh4t2LfnDuMfTbpdPNtOC3ou9E1eN4izat6E4NEQhcY) |
| ------------------------------------------------------------------------------------------------------------------------------------ |

**Take-home project**



**Company search**

**Send it byTuesday, 29 December at 11:59 pm India time3 days left**

**What to send**

1. **Live page**
2. **GitHub repository**
3. **AI chats**
4. **Video**

[**Send my project**](https://careers.filesure.in/project/send)

Questions? Reply to the project email and our team will help.

**[1The project](https://careers.filesure.in/project)[2Send your work](https://careers.filesure.in/project/send)**

# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Tuesday, 29 December at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**Design counts as much as the code.** Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

[**Send my project**](https://careers.filesure.in/project/send)
````

## Claude

I'll check your preferred way of working and look at the actual company list, so the ideas fit the real data.

The hard part of this task is near-twins, not typos. "Manthan Logistics Private Limited" is registered separately in Karnataka, Maharashtra, Rajasthan and Telangana, and "Udayan Healthcare Limited" is both a current name and another company's old name.

**A. Simple instant search.** One search box, filters and result cards, with fuzzy matching from a library (Fuse.js). It's the quickest to build and easy to explain, but it will probably look like many other submissions, and the ranking is harder to control.

**B. Search that explains its matches (my pick).** You write a small ranking function that ignores differences like "Pvt Ltd" and "Private Limited", handles spelling mistakes, and searches name, old name and number. Each result says why it appeared, such as "Matched old name" or "Close spelling", and similar companies show state, year, status and number clearly. It takes more work than A, but gives you real decisions to talk about in the video.

**C. Professional lookup table.** A dense, sortable table where CAs and lawyers can tick two companies and compare them side by side. It's great for twins, but comparison wasn't asked for and tables are awkward on phones.

For B, I'd keep it to a static site with no backend or database, hosted on Vercel or GitHub Pages. 600 rows can easily be searched in the browser.

Before we start:

- **This chat has to be submitted**, so choose and question things in your own words. If something I say doesn't make sense or seems wrong, push back. You'll need to explain it in the video and change it live if shortlisted.
- **Your pasted email includes what looks like a personal application link.** A public repo would expose it in `ai-chats`, so reply to FileSure and ask if you may redact that one link.

Which idea do you want, and are you more comfortable with React or plain JavaScript?

## User

wht other possible ways are there and y is it the way?

## Claude

Other ways to do the search itself:

- **Database search** (for example Postgres with trigram matching): good when there are lakhs of companies, but for 600 you'd be running a backend you don't need.
- **Hosted search service** (Algolia, Typesense, Meilisearch): strong typo handling with little code, but it needs setting up and you'd have less to explain about how matching works.
- **AI or embeddings search:** tempting with your AI background, but embeddings are built mainly for matching meaning. Your problem is matching spellings and numbers, so they add cost and odd results.
- **Exact text filtering only:** very easy, but it fails the misspelling requirement, so rule it out.

I picked B because the brief says they'll test misspelt names, old names and near-twins. B lets you control what ranks first (an exact number or name should beat a fuzzy guess) and show the user why each result appeared. It also gives you something concrete to explain and change live.

It isn't the only good way, though. Its main risk is that your own ranking code can behave strangely, so you have to test it. If you're short of time or less comfortable with JavaScript, a sensible middle route is **Fuse.js for typos, plus a few of your own rules** for "Pvt Ltd", company numbers and match labels. You keep most of B's benefit with less tricky code.

Do you want full B or that middle route?

## User

i want u to do deeper mindstorming because u chose from the results u gave in the first try 1000's of students are applying and they will choode from those too so do a deeper brainstorming and come up with different possible solutions than many people turn a blind eye to search for new ideas to solve this issue

## Claude

Here are angles that go beyond the usual "search box with fuzzy matching", based on patterns in the company list:

- **Search by what you half remember.** Typing "manthan logistics maharashtra 2012" would pick out the state and year and show them as removable filter chips.
- **Indian spelling variants.** Treat "Vasundhara" like "Vasundhra", "Kaveria" like "Kaveriya" and "Yasodeep" like "Yashodeep". People often spell by sound, which generic typo matching may rank poorly.
- **Messy pasted names.** Handle input copied from an invoice or notice, such as "M/s. Kaveriya Trdg. Pvt. Ltd."
- **Name collision warning.** If "Udayan Healthcare Limited" is searched, warn that it's also another company's old name. This could stop a lawyer picking the wrong one.
- **Spot the difference.** Group near-twins together and highlight only what differs: state, year, status or number.
- **Partial company numbers.** The number contains the state code and year, so "TN2019" or a half-copied number can still narrow things down.
- **No dead ends.** Instead of just "no results", say something like "Nothing in Kerala, but 2 matches in other states", with one tap to see them.
- **Bulk check.** A CA pastes 20 names and gets the likely match for each. It's useful, but I'd skip it because it's a second product.

I'd build **half-remembered search, spelling variants and the collision warning** on top of B, with no dead ends if time allows. Together they tell one clear story: *people remember companies imperfectly, and picking the wrong twin is costly.*

I can't promise nobody else will think of these, since many applicants will ask AI too. What can set yours apart is doing a few of them well and adding something you noticed yourself. Open the CSV for ten minutes, pretend you're a CA looking for one company, and see where you get confused.

Which of these do you want in, and is there anything you'd add?

## User

i would like to go with thw new idea the main goal of this project is to see how well we work with ai and how well we cant generate new ideas and how comfortably and efficiently we can work with ai

## Claude

Let's go with the new idea: **a search that works with half-remembered details and warns you before you pick the wrong twin.** I'll assume plain HTML, CSS and JavaScript, as it's the easiest to explain and change live.

**Step 1: set up and decide what "working" means**

1. Create a **public** GitHub repo called `company-search` and tick "Add a README".
2. Clone it and set up the files:

```bash
git clone https://github.com/YOUR-USERNAME/company-search.git
cd company-search
touch index.html style.css search.js app.js
mkdir ai-chats
```

3. [Download the CSV](https://careers.filesure.in/public/data/companies.csv) into that folder as `companies.csv`.
4. Add these test searches to `README.md`:

| Search | What should happen |
|---|---|
| `manthan logistics maharashtra` | The Maharashtra one comes first |
| `Vasundhara Chemicals Kerala` | Finds "Vasundhra" despite the spelling |
| `M/s. Zephyrs Foods Pvt. Ltd.` | Finds Zephyrus Foods Private Limited |
| `Udayan Healthcare Limited` | Shows both current companies and warns about the old-name match |
| `Infosys` | Says there's no match and what to try |

5. **Add two searches of your own** after browsing the CSV. This is where your ideas show, and it's a good story for the video.
6. Commit and push:

```bash
git add .
git commit -m "Add project files and test searches"
git push
```

Writing the tests first means you can check what the AI builds instead of just trusting it.

**Send me your two searches and what you expect from each.** Next we'll build `search.js`, starting with cleaning up names ("M/s", "Pvt Ltd", punctuation), and test it before touching the design.

## User

purilaa clean and clear and easy ah help me step by step

## Claude

No problem. We'll do **one small step at a time**.

**What we're building:** a page where you type a company name, even with mistakes, and it finds the right company.

**Right now, do only this: create a folder online for your code.**

1. Go to [github.com](https://github.com) and sign in (or sign up).
2. Click the **+** at the top right, then **New repository**.
3. In **Repository name**, type `company-search`.
4. Choose **Public**.
5. Turn on **Add a README**.
6. Click the green **Create repository** button.

A *repository* is just your project folder on GitHub.

When you see your new page with `README` on it, type **done**. If you get stuck, send me a screenshot.

## User

done and beware of tokens u may run out of tokens and i would be left stranded

## Claude

Nice work! 🎉 You won't be stranded. I can't see how much usage you have left, but we'll keep a note so you can carry on in a new chat or another AI tool (export that chat too).

**Step 2: add the company list and a progress note**

1. [Download the CSV](https://careers.filesure.in/public/data/companies.csv). Make sure the file is named `companies.csv`.
2. On your GitHub page, click **Add file → Upload files**.
3. Drag `companies.csv` in, then click **Commit changes** (that means "save").
4. Open `README.md` and click the **pencil** icon.
5. Paste this at the bottom, then click **Commit changes**:

```
## Progress note
Goal: company search page (plain HTML, CSS, JavaScript) using companies.csv
Ideas: search with half-remembered details (state, year), handle spelling
variants and "Pvt Ltd", warn when a name is also another company's old name,
show what differs between similar companies, suggest what to try if no match.
Done: repo created, companies.csv uploaded
Next: write search.js
```

If this chat ends, paste that note into a new one and say "continue from here".

Type **done** when it's uploaded.

## User

## Claude

Your repo is created ✅ but **`companies.csv` isn't there yet**: only `README.md` is listed. You're on the page showing your first save, so let's go back.

1. Click **`<> Code`** at the top left.
2. Click **Add file** (next to the green Code button), then **Upload files**.
3. Drag `companies.csv` into the box. It's probably in your **Downloads** folder. If you don't have it, [download it here](https://careers.filesure.in/public/data/companies.csv) first.
4. Wait for the file name to appear, then click the green **Commit changes** button.

Then paste the progress note into `README.md`, if you haven't already.

**Send me a screenshot of the `<> Code` page.** You should see both `companies.csv` and `README.md`.

## User

## Claude

Perfect, both files are there ✅

**Step 3: add your progress note**

1. Click the **pencil ✏️** icon on the right side of the README box.
2. Click below `# company-search` and paste this:

```
## Progress note
Goal: company search page (plain HTML, CSS, JavaScript) using companies.csv
Ideas: search with half-remembered details (state, year), handle spelling
variants and "Pvt Ltd", warn when a name is also another company's old name,
show what differs between similar companies, suggest what to try if no match.
Done: repo created, companies.csv uploaded
Next: write search.js
```

3. Click the green **Commit changes** button (top right), then click it again in the pop-up.

Type **done** after this. Next we start writing the **search code** 🔍

## User

done

## Claude

**Step 4: teach the code to clean names** 🧹

People type "M/s. Kaveriya Trading Pvt. Ltd." but the list says "Kaveriya Trading Private Limited". So we remove the extra bits from both before comparing.

1. On your repo page, click **Add file → Create new file**.
2. Name it `search.js`.
3. Paste this, then click **Commit changes**:

```js
function clean(name) {
  return name
    .toLowerCase()                    // ignore capital letters
    .replace(/\bm\/s\b\.?/g, " ")     // remove "M/s"
    .replace(/[^a-z0-9 ]/g, " ")      // remove dots, brackets etc.
    .replace(/\b(private|pvt|limited|ltd)\b/g, " ")
    .replace(/\s+/g, " ")             // many spaces become one
    .trim();                          // remove spaces at the ends
}
```

**Now test it:**

1. Open a new tab and press **F12**, then click **Console**.
2. Paste the same code and press Enter. If Chrome blocks pasting, type `allow pasting` first. It will show `undefined`, which is normal.
3. Type this and press Enter:

```js
clean("M/s. Kaveriya Trading Pvt. Ltd.")
```

You should see `'kaveriya trading'`.

Then **try one messy name of your own** and send me a screenshot. Your own tests are a nice thing to show in the video 🎥

## User

which is my repo page?

## Claude

It's your **company-search** page, where you added the README:

**https://github.com/Ayesha-0202/company-search**

Open it, click **Add file → Create new file**, and name it `search.js`. Then paste the code from Step 4 and click **Commit changes**.

## User

how to open a tab?/

## Claude

`search.js` is saved ✅ Now let's test it.

1. Press **Ctrl + T**. A new empty tab opens (or click the **+** next to your tabs).
2. Press **F12**. A panel opens. (On some laptops it's **Fn + F12**, or use **Ctrl + Shift + J**.)
3. Click **Console** at the top of that panel.
4. Open `search.js` on your GitHub tab, click the **copy icon** 📋 above the code, and come back.
5. Click next to the **>** symbol, paste with **Ctrl + V**, and press **Enter**. If Chrome blocks it, type `allow pasting`, press Enter, then paste again.
6. Type this and press **Enter**:

```js
clean("M/s. Kaveriya Trading Pvt. Ltd.")
```

You should see `'kaveriya trading'`. **Send me a screenshot** of what you get 📸

## User

## Claude

You're in the right place 👍 That yellow warning is normal. Chrome shows it to stop people pasting harmful code. Our code only tidies up a name.

1. Click next to the blue **>** arrow.
2. **Type** `allow pasting` (don't paste it) and press **Enter**.
3. Now paste the code from `search.js` and press **Enter**. It should show `undefined`, which is fine.
4. Type this and press **Enter**:

```js
clean("M/s. Kaveriya Trading Pvt. Ltd.")
```

The red message at the bottom is about that web page's styling, not your code, so ignore it.

**Send me a screenshot** of the result 📸

## User

## Claude

**It works!** 🎉 Your code turned `M/s. Kaveriya Trading Pvt. Ltd.` into `kaveriya trading`. You can close that "badge" pop-up.

**Step 5: try to break it** 🔨

The brief checks how you test AI's work, so now you make up a messy name. Type it like this and press **Enter**:

```js
clean("your messy name here")
```

Some ideas to twist in your own way:

- A company name with **(India)** in it
- Extra spaces and ALL CAPITALS
- A short form someone might type, like **Co.** or **Pvt.Ltd** with no space

**Look at the result and ask yourself:** "Is anything left that shouldn't be, or has something important gone?"

**Send me a screenshot** and tell me in your own words what you think. It's fine if it looks wrong. A mistake you catch and fix is exactly what they ask to see in the video 🎥

## User

## Claude

That ran fine 👍 You typed my placeholder words exactly, so it just gave them back. **Replace the words inside the quotes** with a company name.

Try this one. Many people in India write "Private" as **(P)**:

```js
clean("GIRNAR   Infra (P) Ltd")
```

Press **Enter** and look closely at the answer. **Is there anything left that shouldn't be there?** 🔍

Tell me what you notice in your own words, even in Tanglish, and send a screenshot. Then we'll fix it together.

## User

clean("GIRNAR   Infra (P) Ltd")
'girnar infra p'

## Claude

**You found a bug!** 🐞 There's a leftover **`p`** from **(P)**, which means "Private". It should be `girnar infra`.

**Why:** the code removed the brackets first, so `p` was left alone, and it didn't know that `p` meant Private.

**Fix it:**

1. On GitHub, open `search.js` and click the **pencil ✏️**.
2. Find the line with `// remove "M/s"`.
3. **Just below it**, add this line:

```js
    .replace(/\(\s*p\s*\)/g, " ")     // remove "(P)", short for Private
```

4. Click **Commit changes**, and use this as the message: `Fix leftover p from (P) Ltd`

It must come **before** the line that removes brackets, or it can't find `(P)`.

**Test again:**

1. Copy the whole new code from `search.js`.
2. Paste it in the Console and press **Enter**.
3. Press the **↑ arrow key** until your GIRNAR line comes back, then press **Enter**.

You should see `'girnar infra'`. **Send me a screenshot** 📸

🎥 **Note this for your video:** "The AI's first code left a `p` behind for (P) Ltd. I tested it, noticed it and fixed it." It's a real example of what the AI got wrong, which they asked for.

## User

donee

## Claude

Great, your first bug is fixed 🎉 (If it didn't show `'girnar infra'`, send me a screenshot before going on.)

**Step 6: handle spelling mistakes** ✍️

This function counts **how many letters you must add, remove or change** to turn one word into another. A small number means the words are close.

1. Open `search.js` and click the **pencil ✏️**.
2. Go to the very **bottom**, below the last `}`, and paste this:

```js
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
```

3. Click **Commit changes** with the message `Add spelling distance`.
4. Copy the whole file, paste it in the Console and press **Enter**.
5. Test it:

```js
distance("vasundhara", "vasundhra")
```

It should show **1**, because there's just one extra `a`.

**Now try your own:** spell a company name wrongly, the way *you* might type it, and compare it with the right one. **Send me a screenshot** 📸

## User

`Add spelling distance`. add this in description??

## Claude

No, put it in the **top box**, called **Commit message**. **Leave the description box empty**, then click the green **Commit changes** button.

## User

clean("GIRNAR   Infra (P) Ltd")
'girnar infra'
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
undefined
distance("vasundhara", "vasundhra")
VM127:1 Uncaught ReferenceError: distance is not defined
    at <anonymous>:1:1

## Claude

Your fix works: `'girnar infra'` ✅

The error `distance is not defined` means the Console **never got the new function**. What you pasted has only `clean`.

1. Open `search.js` on GitHub and scroll down. **Is there a `function distance` below `clean`?**

**If it's there:** click the **copy icon** 📋 at the top right of the code, so you get the whole file. Paste it in the Console, press **Enter**, then run:

```js
distance("vasundhara", "vasundhra")
```

**If it's not there:** it didn't get saved. Click the **pencil ✏️**, paste the `distance` code from Step 6 at the bottom, and click **Commit changes**. Then do the copy and test above.

You should see **1**. If not, send me a screenshot of your `search.js` page 📸

## User

## Claude

Your file is **correct** ✅ Both functions are saved. Only the Console has the old copy.

1. On this page, click the **copy icon** (two squares 📋, next to **Raw**). It copies the whole file, so don't select by mouse.
2. Go to your **New Tab** with the Console.
3. Press **Ctrl + L** inside the Console to clear it.
4. Click next to **>**, press **Ctrl + V**, then **Enter**. You should see `undefined`.
5. Type this and press **Enter**:

```js
distance("vasundhara", "vasundhra")
```

You should get **1** 🎯 Tell me what number you see.

## User

1

## Claude

**1 is correct!** 🎯 Your spelling check works.

**Step 7: make your first web page** 🌐

This loads your company list into a real page.

1. On your repo page, click **Add file → Create new file**.
2. Name it `index.html`.
3. Paste this:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Company search</title>
</head>
<body>
  <h1>Company search</h1>
  <p id="status">Loading...</p>

  <script src="search.js"></script>
  <script>
    let companies = [];

    fetch("companies.csv")
      .then(response => response.text())
      .then(text => {
        const lines = text.trim().split(/\r?\n/);
        const headings = lines[0].split(",");
        // turn each line into { name: ..., state: ... }
        companies = lines.slice(1).map(line => {
          const values = line.split(",");
          return Object.fromEntries(headings.map((h, i) => [h, values[i]]));
        });
        document.getElementById("status").textContent =
          "Loaded " + companies.length + " companies";
      });
  </script>
</body>
</html>
```

4. Click **Commit changes**, with the message `Add first page`.

**Now put it online:**

5. Click **Settings** (top of your repo), then **Pages** (left side).
6. Under **Branch**, choose **main**, then click **Save**.
7. Wait a minute or two, then open **https://ayesha-0202.github.io/company-search/**

You should see **Loaded 600 companies**. It'll look plain for now; we'll design it later 🎨

**Send me a screenshot** of that page 📸

## User

## Claude

**Your website is live!** 🎉 All 600 companies are loading. Now let's add the **search box**, in two small parts.

**Part A: the matching code**

Open `search.js`, click the **pencil ✏️**, paste this at the **very bottom**, and commit with the message `Add company matching`.

```js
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
```

**Part B: the search box**

Open `index.html`, click the **pencil ✏️**, and make these two changes.

1. **Find** this line:

```html
  <p id="status">Loading...</p>
```

**Replace** it with:

```html
  <input id="box" type="search" placeholder="Company name or number">
  <p id="status">Loading...</p>
  <ul id="results"></ul>
```

2. **Find** `</script>` at the bottom (the last one) and paste this **just above** it:

```js
    document.getElementById("box").addEventListener("input", event => {
      const found = findCompanies(event.target.value, companies);
      const list = document.getElementById("results");
      list.textContent = "";
      for (const r of found.slice(0, 10)) {
        const c = r.company;
        const item = document.createElement("li");
        item.textContent = `${c.name} | ${c.state} | ${c.incorporated.slice(0, 4)} | ${c.status} | ${c.company_number} (${r.why})`;
        list.appendChild(item);
      }
      document.getElementById("status").textContent =
        !event.target.value.trim() ? "Type to search" : found.length + " matches";
    });
```

Commit with the message `Add search box`. Wait a minute or two, refresh your page with **Ctrl + Shift + R**, and type `udayan healthcare`.

**Send me a screenshot** 📸 and tell me if anything in the results looks odd to you.

## User

which page?

## Claude

**Your website**, this one:

**https://ayesha-0202.github.io/company-search/**

The order is:

1. **On GitHub:** edit `search.js` (Part A) and commit.
2. **On GitHub:** edit `index.html` (Part B) and commit.
3. **Wait 1–2 minutes.**
4. **On your website tab** (the one titled "Company search"), press **Ctrl + Shift + R** to refresh.
5. Type `udayan healthcare` in the search box.

Then send me a screenshot 📸

## User

Company search
5 matches

* Udayan Healthcare Limited | Delhi | 2015 | Active | U42279DL2015PLC104384 (Matched name)
* Udayan Healthcare Limited | Uttar Pradesh | 2001 | Active | U36867UP2001PLC136990 (Matched name)
* Udayan Healthcare Private Limited | Kerala | 2022 | Active | U77644KL2022PTC152334 (Matched name)
* Udayan Healthcare Private Limited | Telangana | 2013 | Amalgamated | U31713TG2013PTC153841 (Matched name)
* Vasundhra Packaging Limited | Maharashtra | 2014 | Under Liquidation | U86586MH2014PLC102740 (Matched old name: Udayan Healthcare Limited)

## Claude

**It's working!** 🎉 Your search found all 5, including the company that *used to be* called Udayan Healthcare.

But a CA in a hurry could miss that last line, so let's add **your warning idea** ⚠️

Open `index.html` and click the **pencil ✏️**.

**Change 1:** find this line:

```html
  <p id="status">Loading...</p>
```

Paste this **just below** it:

```html
  <p id="warning" style="background:#fff3cd;color:#111;padding:8px" hidden></p>
```

**Change 2:** find the line `list.textContent = "";` and paste this **just below** it:

```js
      const names = new Set(found.map(r => clean(r.company.name)));
      const clash = found.find(r => r.why.startsWith("Matched old name") && names.has(clean(r.company.old_name)));
      const warning = document.getElementById("warning");
      warning.hidden = !clash;
      if (clash) {
        warning.textContent = `⚠️ Check carefully: "${clash.company.old_name}" is also the old name of ${clash.company.name} (${clash.company.state}).`;
      }
```

Commit with the message `Add old name warning`. Wait 1–2 minutes, press **Ctrl + Shift + R** on your website, and search `udayan healthcare` again.

You should see a **yellow warning** above the results. **Send me a screenshot** 📸

## User

## Claude

**Your warning works!** ⚠️✅ This is the part that can make your project stand out.

**Step 8: state and status filters** (the brief asks for these)

To avoid find-and-replace mistakes, **replace the whole file** this time. Open `index.html`, click the **pencil ✏️**, press **Ctrl + A**, paste this, and commit with the message `Add filters and no-match help`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Company search</title>
</head>
<body>
  <h1>Company search</h1>
  <input id="box" type="search" placeholder="Company name or number">
  <select id="state"><option value="">All states</option></select>
  <select id="status-filter"><option value="">All statuses</option></select>
  <p id="status">Loading...</p>
  <p id="warning" style="background:#fff3cd;color:#111;padding:8px" hidden></p>
  <ul id="results"></ul>

  <script src="search.js"></script>
  <script>
    let companies = [];
    const $ = id => document.getElementById(id);

    // add each state or status to its dropdown once
    function fill(select, key) {
      for (const value of [...new Set(companies.map(c => c[key]))].sort()) {
        select.add(new Option(value, value));
      }
    }

    function show() {
      const query = $("box").value;
      const all = findCompanies(query, companies);
      const found = all.filter(r =>
        (!$("state").value || r.company.state === $("state").value) &&
        (!$("status-filter").value || r.company.status === $("status-filter").value));

      // warning checks all matches, so a filter cannot hide it
      const names = new Set(all.map(r => clean(r.company.name)));
      const clash = all.find(r => r.why.startsWith("Matched old name") && names.has(clean(r.company.old_name)));
      $("warning").hidden = !clash;
      if (clash) {
        $("warning").textContent = `⚠️ Check carefully: "${clash.company.old_name}" is also the old name of ${clash.company.name} (${clash.company.state}).`;
      }

      $("results").textContent = "";
      for (const r of found.slice(0, 10)) {
        const c = r.company;
        const item = document.createElement("li");
        item.textContent = `${c.name} | ${c.state} | ${c.incorporated.slice(0, 4)} | ${c.status} | ${c.company_number} (${r.why})`;
        $("results").appendChild(item);
      }

      let message = found.length + " matches";
      if (found.length > 10) message += ", showing the first 10. Add more of the name or use a filter.";
      if (!found.length && all.length) message = `Nothing with these filters, but ${all.length} matches without them. Set the filters back to "All".`;
      if (!all.length) message = "No match. Try fewer words, the old name, or the company number.";
      if (!query.trim()) message = "Type a company name or number to search.";
      $("status").textContent = message;
    }

    for (const id of ["box", "state", "status-filter"]) $(id).addEventListener("input", show);

    fetch("companies.csv")
      .then(response => response.text())
      .then(text => {
        const lines = text.trim().split(/\r?\n/);
        const headings = lines[0].split(",");
        companies = lines.slice(1).map(line => {
          const values = line.split(",");
          return Object.fromEntries(headings.map((h, i) => [h, values[i]]));
        });
        fill($("state"), "state");
        fill($("status-filter"), "status");
        show();
      });
  </script>
</body>
</html>
```

Wait 1–2 minutes, press **Ctrl + Shift + R**, search `udayan healthcare` and pick **Kerala**.

You should see **1 result**, with the warning still there. **Send me a screenshot** 📸 Next comes the design 🎨

## User

## Claude

Your search still works, but **the two dropdowns (All states, All statuses) are missing**, so this is the **old version** of the page.

1. Open your file here: **https://github.com/Ayesha-0202/company-search/blob/main/index.html**
2. Look for this line near the top:

```html
<select id="state">
```

**If it's not there**, the change wasn't saved. Click the **pencil ✏️**, press **Ctrl + A**, paste the whole code from Step 8, and click **Commit changes** (then confirm in the pop-up).

**If it is there**, the website just hasn't updated yet. Wait 2 minutes, go to your website tab and press **Ctrl + Shift + R**.

Once you see the two dropdowns next to the search box, pick **Kerala** and send me a screenshot 📸

## User

## Claude

**The filters are here now** ✅ The new version has loaded.

**Test them:**

1. Type `udayan healthcare`.
2. Choose **Kerala** in "All states". You should see **1 result**, with the warning still showing.
3. Now choose **Gujarat**. You should see a message saying there's nothing with these filters, but 5 matches without them.

**Then one test I expect to fail** 🔨 Set the state back to **All states** and type:

```
manthan logistics maharashtra
```

It will probably say **No match**, because the search thinks "maharashtra" is part of the company name. This is your **half-remembered search** idea, which we haven't built yet.

**Send me a screenshot** of that last search 📸 Then we'll fix it, and you'll have another before-and-after for your video 🎥

## User

donee

## Claude

Good. If `manthan logistics maharashtra` showed **No match**, that's the gap we're fixing now. The search will pick out a **state** or **year** from what you type.

**Step 9, change 1:** open `search.js`, click the **pencil ✏️**, paste this at the **very bottom**, and commit.

```js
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
```

**Change 2:** open `index.html` and click the **pencil ✏️**. Select from `const all =` down to the line ending `$("status-filter").value));` and replace it with:

```js
      const hint = readQuery(query, [...new Set(companies.map(c => c.state))]);
      const all = findCompanies(hint.text, companies);
      const found = all.filter(r =>
        (!hint.state || r.company.state === hint.state) &&
        (!hint.year || r.company.incorporated.startsWith(hint.year)) &&
        (!$("state").value || r.company.state === $("state").value) &&
        (!$("status-filter").value || r.company.status === $("status-filter").value));
```

**Change 3:** find `$("status").textContent = message;` and paste this **just above** it:

```js
      if (hint.state || hint.year) message += ` (From your typing: ${[hint.state, hint.year].filter(Boolean).join(", ")})`;
```

Commit, wait 1–2 minutes, press **Ctrl + Shift + R**, and type `manthan logistics maharashtra`.

You should see **1 result**, the Maharashtra one. **Send me a screenshot** 📸

## User

doneeee

## Claude

Nice 👍 Since I can't see your page, **check this**: does `manthan logistics maharashtra` show **1 match**, ending with `(From your typing: Maharashtra)`? If not, send me a screenshot.

**Now one more test** 🔨 Clear the box and type only:

```
kerala
```

I expect it to say **No match**, which is wrong because there are many Kerala companies. That's a flaw in the code I gave you. Let's fix it.

1. Open `index.html` and click the **pencil ✏️**.
2. Find this line:

```js
      if (!query.trim()) message = "Type a company name or number to search.";
```

3. Paste this **just below** it:

```js
      if ((hint.state || hint.year) && !clean(hint.text)) message = "Now add part of the company name.";
```

4. Commit with the message `Ask for name when only state or year typed`.
5. Wait 1–2 minutes, press **Ctrl + Shift + R**, and type `kerala` again.

You should see **"Now add part of the company name."** Send me a screenshot 📸

After this we do the **design** 🎨, which counts as much as the code.

## User

Company search
kerala
 
All states
 
All statuses
Now add part of the company name. (From your typing: Kerala)

## Claude

**That's correct** ✅ Now **the design** 🎨

Open `index.html`, click the **pencil ✏️**, press **Ctrl + A**, paste this, and commit with the message `Add design`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Company search</title>
  <style>
    :root { --accent: #1d4ed8; --grey: #5b6472; --line: #dde1e7; }
    * { box-sizing: border-box; }
    body { margin: 0; background: #f6f7f9; color: #14181f; font: 16px/1.5 system-ui, sans-serif; }
    main { max-width: 720px; margin: 0 auto; padding: 32px 16px; }
    h1 { margin: 0; font-size: 28px; }
    .intro, #status, .details { color: var(--grey); }
    input, select { font: inherit; padding: 12px; border: 1px solid var(--line); border-radius: 8px; background: white; }
    input { width: 100%; border-color: var(--accent); }
    .filters { display: flex; gap: 8px; margin-top: 8px; }
    select { flex: 1; min-width: 0; }
    #warning { background: #fff3cd; border: 1px solid #f0d58a; border-radius: 8px; padding: 12px; }
    ul { list-style: none; padding: 0; }
    li { background: white; border: 1px solid var(--line); border-radius: 10px; padding: 16px; margin-bottom: 10px; overflow-wrap: anywhere; }
    .name { font-weight: 600; font-size: 18px; }
    .why { color: var(--accent); font-size: 14px; }
    .status { display: inline-block; padding: 0 8px; border-radius: 99px; background: #fdecec; color: #9b1c1c; font-size: 14px; }
    .status.Active { background: #e5f5ea; color: #166534; }
  </style>
</head>
<body>
<main>
  <h1>Company search</h1>
  <p class="intro">Spelling not exact? That's fine. Try a name, old name or company number.</p>
  <input id="box" type="search" maxlength="120" aria-label="Company name or number" placeholder="e.g. manthan logistics maharashtra">
  <div class="filters">
    <select id="state" aria-label="State"><option value="">All states</option></select>
    <select id="status-filter" aria-label="Status"><option value="">All statuses</option></select>
  </div>
  <p id="status" aria-live="polite">Loading...</p>
  <p id="warning" hidden></p>
  <ul id="results"></ul>
</main>

<script src="search.js"></script>
<script>
  let companies = [];
  const $ = id => document.getElementById(id);

  function fill(select, key) {
    for (const value of [...new Set(companies.map(c => c[key]))].sort()) {
      select.add(new Option(value, value));
    }
  }

  // make one line of a result card
  function line(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  }

  function show() {
    const query = $("box").value;
    const hint = readQuery(query, [...new Set(companies.map(c => c.state))]);
    const all = findCompanies(hint.text, companies);
    const found = all.filter(r =>
      (!hint.state || r.company.state === hint.state) &&
      (!hint.year || r.company.incorporated.startsWith(hint.year)) &&
      (!$("state").value || r.company.state === $("state").value) &&
      (!$("status-filter").value || r.company.status === $("status-filter").value));

    const names = new Set(all.map(r => clean(r.company.name)));
    const clash = all.find(r => r.why.startsWith("Matched old name") && names.has(clean(r.company.old_name)));
    $("warning").hidden = !clash;
    if (clash) {
      $("warning").textContent = `⚠️ Check carefully: "${clash.company.old_name}" is also the old name of ${clash.company.name} (${clash.company.state}).`;
    }

    $("results").textContent = "";
    for (const r of found.slice(0, 10)) {
      const c = r.company;
      const item = document.createElement("li");
      item.append(
        line("div", "name", c.name),
        line("span", "status " + c.status, c.status),
        line("div", "details", `${c.state} · Incorporated ${c.incorporated.slice(0, 4)} · ${c.company_number}`),
        line("div", "why", r.why));
      $("results").appendChild(item);
    }

    let message = found.length + (found.length === 1 ? " match" : " matches");
    if (found.length > 10) message += ", showing the first 10. Add a state or year to narrow down.";
    if (!found.length && all.length) message = `Nothing with this state, year or status, but ${all.length} without them. Try removing one.`;
    if (!all.length) message = "No match. Try fewer words, the old name, or the company number.";
    if (!query.trim()) message = "Type a company name or number to search.";
    if ((hint.state || hint.year) && !clean(hint.text)) message = "Now add part of the company name.";
    if (hint.state || hint.year) message += ` (From your typing: ${[hint.state, hint.year].filter(Boolean).join(", ")})`;
    $("status").textContent = message;
  }

  for (const id of ["box", "state", "status-filter"]) $(id).addEventListener("input", show);

  fetch("companies.csv")
    .then(response => response.text())
    .then(text => {
      const lines = text.trim().split(/\r?\n/);
      const headings = lines[0].split(",");
      companies = lines.slice(1).map(row => {
        const values = row.split(",");
        return Object.fromEntries(headings.map((h, i) => [h, values[i]]));
      });
      fill($("state"), "state");
      fill($("status-filter"), "status");
      show();
    })
    .catch(() => $("status").textContent = "Could not load the company list. Please refresh.");
</script>
</body>
</html>
```

Refresh your website and search `udayan healthcare`. Also open it **on your phone**.

**Now your turn to direct the design:** what do you want changed? Colour, spacing, the text at the top? Tell me in your own words, with a screenshot 📸 Your own design choices are good to explain in the video.

## User

y is the type company msg at the very bottom  and we can try the design i gavee

## Claude

**Why the message looks stranded:** it's where results and "no match" messages appear. With an empty box there's nothing else below it, and the line above already says what to do. So we'll hide it until you type.

**Your design** works well for this: a big centred headline and one wide search bar. We'll skip the menu and Login, because they'd lead nowhere.

Open `index.html`, click the **pencil ✏️**, and make these 4 changes.

**1.** Replace everything from `<style>` to `</style>` with:

```html
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fcfcfd; color: #1c1f26; font: 16px/1.5 system-ui, sans-serif; }
    main { max-width: 760px; margin: 0 auto; padding: 72px 16px 32px; }
    .hero { text-align: center; }
    h1 { font-size: clamp(30px, 6vw, 48px); line-height: 1.2; margin: 0 0 12px; }
    h1 span { color: #4a6cd4; }
    .icons { font-size: 28px; opacity: .5; letter-spacing: 40px; }
    .intro, #status, .details { color: #5b6472; }
    input, select, button { font: inherit; border: 0; background: white; padding: 12px; }
    .bar { display: flex; gap: 4px; padding: 6px; margin-top: 28px; background: white; border: 1px solid #b9bfca; border-radius: 12px; }
    .bar input { flex: 1; min-width: 0; }
    .bar select { border-left: 1px solid #dde1e7; }
    button { background: #1c1f26; color: white; border-radius: 8px; padding: 10px 22px; cursor: pointer; }
    .more { text-align: right; }
    .more select { background: transparent; color: #4a6cd4; padding: 8px 0; }
    #status, #warning { text-align: center; }
    #status:empty { display: none; }
    #warning { background: #fff3cd; border-radius: 8px; padding: 12px; }
    ul { list-style: none; padding: 0; }
    li { background: white; border: 1px solid #dde1e7; border-radius: 10px; padding: 16px; margin-bottom: 10px; overflow-wrap: anywhere; }
    .name { font-weight: 600; font-size: 18px; }
    .why { color: #4a6cd4; font-size: 14px; }
    .status { display: inline-block; padding: 0 8px; border-radius: 99px; background: #fdecec; color: #9b1c1c; font-size: 14px; }
    .status.Active { background: #e5f5ea; color: #166534; }
    @media (max-width: 560px) {
      main { padding-top: 32px; }
      .bar { flex-direction: column; }
      .bar select { border-left: 0; border-top: 1px solid #dde1e7; }
    }
  </style>
```

**2.** Replace everything from `<main>` to `</main>` with:

```html
<main>
  <div class="hero">
    <div class="icons" aria-hidden="true">🏢📄🔍</div>
    <h1>Search <span>600 companies</span>,<br>even half-remembered</h1>
    <p class="intro">Try a name, old name or company number. Spelling needn't be exact.</p>
  </div>
  <div class="bar">
    <input id="box" type="search" maxlength="120" aria-label="Company name or number" placeholder="e.g. manthan logistics">
    <select id="state" aria-label="State"><option value="">All states</option></select>
    <button id="go" type="button">Search</button>
  </div>
  <div class="more">
    <select id="status-filter" aria-label="Status"><option value="">All statuses</option></select>
  </div>
  <p id="status" aria-live="polite">Loading...</p>
  <p id="warning" hidden></p>
  <ul id="results"></ul>
</main>
```

**3.** Find `message = "Type a company name or number to search.";` and replace it with:

```js
message = "";
```

**4.** Find `for (const id of ["box", "state", "status-filter"])` and paste this **just above** it:

```js
  $("go").addEventListener("click", show);
```

Commit with the message `New hero design`, refresh, and **send screenshots from laptop and phone** 📸

## User

## Claude

**That looks great** 🎉 It's very close to your reference.

I see one rough edge: the **black box inside the search bar**. Let's make the whole bar glow blue instead.

1. Open `index.html` and click the **pencil ✏️**.
2. Find the line `</style>` and paste this **just above** it:

```css
    .bar input:focus { outline: none; }
    .bar:focus-within { border-color: #4a6cd4; box-shadow: 0 0 0 3px #4a6cd433; }
```

3. Commit with the message `Cleaner search focus`.

Then wait 1–2 minutes, refresh, and check two things:

- On your laptop, search `udayan healthcare`
- On your **phone**, open the same link and search it again

**Send me both screenshots** 📸 The brief says they'll check the phone view, so we mustn't skip it.

## User

but i dont like the serch 600 ccompanies...

## Claude

Both screenshots work well: the phone layout stacks neatly, and the Gujarat message is correct ✅

**Pick a new headline:**

| Option | Headline |
|---|---|
| A | **Find the right company** |
| B | **Which company** are you looking for? |
| C | Close enough is **good enough** to search |

I'd pick **A**: it's short, clear, and fits your idea of avoiding the wrong twin. You can also write your own.

**To change it:** open `index.html`, click the **pencil ✏️**, and find this line:

```html
    <h1>Search <span>600 companies</span>,<br>even half-remembered</h1>
```

Replace it with this (option A):

```html
    <h1>Find the <span>right company</span></h1>
```

The words inside `<span>…</span>` show in **blue**.

Commit with the message `Simpler headline`, refresh, and tell me which one you went with and **why**, in one line. That's a good design decision to mention in your video 🎥

## User

nahh something unique and funny and eyecatching too like makes them stay and look at it and go okayy...

## Claude

Here are some with more personality:

| Option | Headline |
|---|---|
| A | **You forgot the name. We didn't.** |
| B | **Pvt? Ltd? (P)? Relax.** |
| C | **Same name. Different company. Oops?** |
| D | **"Something something Traders"? We got you.** |

I'd go with **A**. It's funny, quick to read and says what your search does. It's cheeky without being silly, which matters as CAs and lawyers are the users.

In `index.html`, find the `<h1>` line and replace it with:

```html
    <h1>You forgot the name.<br><span>We didn't.</span></h1>
```

Commit with the message `Catchier headline`, then refresh.

Or mix these and **write your own**. A headline that's yours is a lovely thing to talk about in the video: "I rejected the AI's first headline because it felt boring." 🎥

## User

i like D et more creativee dudee u got itt!! i am a clumpsy and funny person who always has something catchy or funny line to sayy

## Claude

Haha, D it is! 😄 Here it is with extra masala:

| Option | Headline |
|---|---|
| D1 | **"Something something Traders"? Say no more.** |
| D2 | **"Uh... that Traders company?" Got it.** |
| D3 | **It's on the tip of your tongue? We'll take it from there.** |
| D4 | **"Kaveri... Kaveriya... that one!" Yes, that one.** |

My favourite is **D4**: it sounds like a real person fumbling, and it shows off your spelling feature.

In `index.html`, find the `<h1>` line and replace it with:

```html
    <h1>"Kaveri... Kaveriya... that one!"<br><span>Yes, that one.</span></h1>
```

Then find the line starting `<p class="intro">` and replace it with:

```html
    <p class="intro">Butter-fingered typing welcome. Try a name, old name or company number.</p>
```

Commit with the message `Funnier headline`, refresh, and check it on your phone too.

Since you're the funny one, **try writing one line of your own**. Maybe for the "No match" message, something like how *you'd* say "oops". Keep the helpful tip after the joke, so people still know what to do. Send me your line and I'll put it in 😄

## User

lovee thesee try some moreee

## Claude

More coming up 😄

| Option | Headline |
|---|---|
| E | **Spell it wrong. Find it right.** |
| F | **"That company... you know, THAT one?" Yes, we know.** |
| G | **Your memory: 40%. Our search: we'll manage.** |
| H | **Typos? Bring them. We've seen worse.** |
| I | **Sharma-ji's friend's company? Okay, give us a clue.** |
| J | **Forgot the name? Happens to the best CAs.** |

My top pick is **E**: short, catchy and instantly clear. **F** is the funniest if you want people to smile.

And some for the **"No match"** message:

- **"Oops, that one's playing hide and seek.** Try fewer words, the old name, or the company number."
- **"We looked everywhere. Even under the sofa.** Try fewer words, the old name, or the company number."

**To use your pick:** put the headline in the `<h1>` line. For "No match", find `message = "No match.` and change only the words inside the quotes.

Pick **one of each**, then let's move on to the README and your video, as those need time too. Which ones? 👀

## User

i likee D2, I ,F somemore like those

## Claude

Ooh, the **"that one... you know"** family 😂

| Option | Headline |
|---|---|
| K | **"It had 'Infra' in it... I think?" Good enough.** |
| L | **Your client said "that textile wala". Say less.** |
| M | **"Arre, the one near Uncle's office!" Okay, name-ish?** |
| N | **"Starts with M... or was it N?" Let's find out.** |
| O | **Boss said "you know which company". You don't. We might.** |

**K** and **O** are my favourites.

**An idea:** why pick only one? Show a **different headline on each refresh** 🎲

Open `index.html`, find the line `for (const id of ["box", "state", "status-filter"])` and paste this **just above** it:

```js
  const headlines = [
    '"Uh... that Traders company?" Got it.',
    "Sharma-ji's friend's company? Okay, give us a clue.",
    '"That company... you know, THAT one?" Yes, we know.'
  ];
  document.querySelector("h1").textContent =
    headlines[Math.floor(Math.random() * headlines.length)];
```

These are your D2, I and F, and you can add K or O to the list. The whole headline will be dark, without the blue part.

Commit with the message `Rotating funny headlines`, then refresh a few times and tell me if you like it 👀

## User

nahh

## Claude

No problem, **one headline it is** 👍 I'd go with **F**: it's funny, and it still sounds like a search page.

In `index.html`, find the `<h1>` line and replace it with:

```html
    <h1>"That company... you know, THAT one?"<br><span>Yes, we know.</span></h1>
```

**If you added the rotating code**, delete it, from `const headlines` down to `Math.random() * headlines.length)];`. Otherwise it'll overwrite your headline.

Commit with the message `Final headline`.

Prefer D2 or I? Just swap the words. Or if "nahh" meant none of these feel right, tell me your own funny line, even a rough one, and I'll polish it 😄

Once this is done, we move to the **README and video**, so we don't run short of time before Tuesday ⏰

## User

noo somemoree try somemoree

## Claude

Fresh batch 😄

| Option | Headline |
|---|---|
| P | **"Wait, wait, it's coming... it's coming..."** Don't strain. Type what you've got. |
| Q | **You: "Some Blue... something?"** Us: "Bluepeak. Next." |
| R | **Brain.exe stopped at "Private Limited"?** |
| S | **99% sure of the name? The 1% is why we're here.** |
| T | **"I'll remember it in the shower."** Or just search now. |
| U | **Half a name is still a name.** |
| V | **Guess loudly. We'll guess smartly.** |

My picks are **Q** for funny and **U** for classy. Q also shows your search in action.

For Q, use this `<h1>` line:

```html
    <h1>You: "Some Blue... something?"<br><span>Us: "Bluepeak?"</span></h1>
```

I wrote "Bluepeak?" as a question there, because there are several Bluepeak companies.

**Pick from these or any earlier one**, and you can change it any time later, as it's just one line. Don't let the headline eat your time: the **README, chat export and video** are still left, and no video means no review ⏰

## User

nahhh i dont like these as the ones i liked earlier

## Claude

Then go with one you **already loved** 😄 No need to force a new one.

- **D2:** "Uh... that Traders company?" Got it.
- **I:** Sharma-ji's friend's company? Okay, give us a clue.
- **F:** "That company... you know, THAT one?" Yes, we know.

I'd pick **I**. It's the most *you*: desi, funny and easy to remember. "Give us a clue" also invites people to type.

In `index.html`, replace the `<h1>` line with:

```html
    <h1>Sharma-ji's friend's company?<br><span>Okay, give us a clue.</span></h1>
```

If you added the rotating headline code, delete that too. Then commit with the message `Final headline`.

**Send me a screenshot**, and next we'll do the README ⏰

## User

no try some more not very long not very shortt

## Claude

Medium length, in the same style as the ones you liked 😄

1. **"Uh... that Logistics fellow?"** Okay, which one?
2. **Sharma-ji said it's a good company.** Which one, though?
3. **"You know na, that Foods company!"** We're getting there.
4. **"It was Something Infra, pakka."** Pakka? Let's check.
5. **Your uncle's "very famous" company?** Let's find it.
6. **"Wait, that Chemicals one... haan!"** Haan, found it?

My favourites are **2** and **4**.

To use **2**, replace the `<h1>` line with:

```html
    <h1>Sharma-ji said it's a good company.<br><span>Which one, though?</span></h1>
```

For any other, put the bold part before `<br>` and the rest inside `<span>`.

## User

i like those too now i give u a task brainstorm and take ur time come up with something i  will love as of the ones i liked until now u would have an idea about what i would like so use those and take your time and comeup with few unique ones and done we will select from those and go ahead

## Claude

You like a **fumbled line that sounds like a real person, plus a cheeky reply**, with some desi flavour. Here are five made that way:

1. **"Met him at a wedding. He has a company..."** Lovely. Called what?
2. **"Arre, that Steels uncle's company!"** Uncle needs a surname.
3. **"It's Kaveriya... Kaveriya something."** Something what, boss?
4. **"Starts with Z. Very stylish name."** Zephyrus, is it?
5. **"The one with the big blue board, no?"** Board we can't see. Name, try.

My favourite is **1**: everyone has met that person at a wedding 😄 **3** is the best fit for your search, because the list really has many Kaveriya companies.

For **1**, use:

```html
    <h1>"Met him at a wedding. He has a company..."<br><span>Lovely. Called what?</span></h1>
```

**Pick one, from these or the earlier ones, and we lock it** 🔒 Then it's the README and your video, which matter more now with Tuesday night coming ⏰

## User

all these are not broad idea ones they are focused on a particular thing i dont like it

## Claude

Got it: lines that fit **any** company and **anyone** searching, with no uncle, wedding or "Steels".

1. **"What was that company called again?"** Relax, we'll jog your memory.
2. **"It's on the tip of my tongue!"** Type it from there.
3. **You remember a bit of it, right?** A bit is plenty.
4. **"I know it when I see it."** Great, let's show you.
5. **Close enough? That's our speciality.** Go on, try us.
6. **Your memory is buffering...** Type while it loads.

My pick is **6**: everyone gets buffering, it's funny, and it works for any search. **2** is the safest.

For **6**, use:

```html
    <h1>Your memory is buffering...<br><span>Type while it loads.</span></h1>
```

Which number?

## User

theres no desi kick to it

## Claude

Broad **and** desi this time 🌶️

1. **"Arre, what's that company name yaar?"** Tension mat lo, type.
2. **"Naam yaad nahi, but I know it!"** Chalega. Start typing.
3. **Name is on the tip of your tongue, aa?** Konjam type pannunga.
4. **"Ayyo, what was it called?"** Relax, we'll find it.
5. **Half yaad hai?** Full result milega.
6. **Thoda sa naam, full company.** Adjust we will.

My pick is **4**: "Ayyo" is instantly desi, and the whole line is still clear to someone who doesn't know Hindi or Tamil. That matters for a real website, so I'd avoid making the full headline Hinglish.

For **4**, use:

```html
    <h1>"Ayyo, what was it called?"<br><span>Relax, we'll find it.</span></h1>
```

Which one makes you go "okayy..."? 👀

## User

no hindii

## Claude

No Hindi, done. These get the desi kick from **Indian English**, so everyone understands them:

1. **"Ayyo, what was that company name?"** Don't worry, we'll find it only.
2. **"Name is not coming, aiyo!"** No tension. Type what's coming.
3. **Forgot the company name, is it?** Happens. Tell us half.
4. **"It's there in my mouth, not coming out!"** We'll take it out for you.
5. **You're knowing the company, not the name?** Same pinch. Start typing.
6. **"One minute, one minute, I'll tell..."** Take your time. Or just type.

My pick is **3**: "is it?" and "tell us half" sound very desi, it's clear at a glance, and it matches your half-remembered search.

```html
    <h1>Forgot the company name, is it?<br><span>Happens. Tell us half.</span></h1>
```

If you want a **Tamil** touch instead: **"Ayyo, marandhutten!"** No problem, type what you remember.

Which one? 👀

## User

nahhh some are longg

## Claude

Short and snappy, then ✂️

1. **Name forgot, aa?** No tension.
2. **Ayyo, which company?** Let's find.
3. **Name not coming?** It'll come.
4. **Forgot it, is it?** Tell us half.
5. **That company, no?** Yes, that one.
6. **Aiyo, tip of tongue!** Type it out.

My pick is **4**: short, desi and it tells people what to do.

```html
    <h1>Forgot it, is it?<br><span>Tell us half.</span></h1>
```

## User

2 or 5

## Claude

**5** 🎯 "That company, no?" sounds like someone actually talking, and "Yes, that one" is the cheeky reply you like. "It'll come" in 2 doesn't say the page will help.

In `index.html`, replace the `<h1>` line with:

```html
    <h1>That company, no?<br><span>Yes, that one.</span></h1>
```

If you added the rotating headline code, delete it. Commit with the message `Final headline`.

**Headline locked** 🔒 Send me a screenshot, then we do the README.

## User

where??

## Claude

In your **`index.html`** file on GitHub:

1. Open **https://github.com/Ayesha-0202/company-search/blob/main/index.html**
2. Click the **pencil ✏️** at the top right.
3. Press **Ctrl + F** and search for `<h1>`. It's below `<div class="hero">`, and you'll see only your current headline line, something like:

```html
    <h1>Search <span>600 companies</span>,<br>even half-remembered</h1>
```

4. Select that **whole line** and paste this over it:

```html
    <h1>That company, no?<br><span>Yes, that one.</span></h1>
```

5. Click the green **Commit changes** button, then confirm in the pop-up.

Wait 1–2 minutes, then open your website and press **Ctrl + Shift + R** 📸

## User

are we done?? the project is done ryt??

## Claude

**Not yet.** The page is built and live, but **without the AI chats and video, they won't review it.**

| Task | Status |
|---|---|
| Search, filters, old-name warning | ✅ |
| Live link and public code | ✅ |
| New headline | Check it's showing |
| Final testing | ⬜ |
| README | ⬜ |
| AI chats in `ai-chats` folder | ⬜ |
| 5-minute video | ⬜ |
| Submit on FileSure's page | ⬜ |

You have until **Tuesday, 29 Dec, 11:59 pm**. Aim to submit by **Tuesday afternoon**, in case something breaks.

**Next: final testing** 🔨 Search these on your website:

| Type this | You should see |
|---|---|
| `Vasundhara Chemicals Kerala` | The Kerala Vasundhra Chemicals |
| `M/s. Zephyrs Foods Pvt. Ltd.` | Zephyrus Foods |
| `U42279DL2015PLC104384` | Udayan Healthcare, Delhi |
| `Infosys` | No match, with a tip |
| A very long line of random letters | No match, and the page doesn't break |

**Tell me which ones fail**, or send screenshots 📸

And don't forget to ask FileSure about hiding your **personal application link** before you upload this chat to GitHub.

## User

Send your work
We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
We’d like to hear the story of your project:

* What you built. Open the page and use it, the way a customer would.
* How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
* The decisions you made. What did you choose, and why? What did you decide against?
* How you steered the AI. What did you ask for, and where did you have to change its direction?
* What the AI got wrong. Show us a real example.
* How you fixed it. How did you notice, and what did you do?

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

### Pasted
````
Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Tuesday, 29 December at 11:59 pm India time.

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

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

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
[Send my project](https://careers.filesure.in/project/send)
````

## Claude

That's the submit page. **Don't press Send yet, because you can send only once.**

This brief also shows the marks, and **AI steering is the biggest at 35** (architecture 20, functionality 20, presentation 15, design 10).

**Do it in this order:**

1. **Test** the five searches from my last message.
2. **README:** a short note on what you built.
3. **Video.**
4. **Chats:** ask about your personal link first, then export to `ai-chats` and create the share links.
5. **Send**, after opening every link in an Incognito window.

**Points for your video (speak in your own words, don't read)**

- **Show it:** a misspelling, an old-name warning, filters, "no match" and your phone view.
- **Trace one search:** type `manthan logistics maharashtra` → it picks out the state → cleans the name → compares it with current and old names, allowing typos → filters → shows cards.
- **AI got it wrong:** `(P) Ltd` left a stray `p`, and typing only `kerala` showed "No match".
- **You steered it:** you asked for deeper ideas, gave a design reference and rejected lots of headlines.
- **What could break:** the code splits the CSV at every comma, so a company name containing a comma would mix up the columns. You'd check this by testing such a row.

**Now do step 1** and send me anything that looks wrong 📸

## User

step 1 is donee

## Claude

Good 👍 **Step 2: the README.** It's the first thing people see on GitHub.

Open `README.md`, click the **pencil ✏️**, press **Ctrl + A**, and paste this:

```markdown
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
(write 2 or 3 lines here)

## Known limits
- Shows only the first 10 matches
- The CSV reader would break on a value containing a comma
```

**Fill in "Why I built it this way" yourself**, replacing the text in brackets. Simple English is perfect. Think about:

- Why did you choose the half-remembered idea?
- Why no backend for 600 companies?

Commit with the message `Add README`.

Send me your lines if you want me to check them. **Next is the video** 🎥

## User

nahh fill it urself

## Claude

Here's a draft based on the choices made in this chat. Paste it over the `(write 2 or 3 lines here)` line:

```markdown
People rarely remember a company's exact name, so the search accepts half-remembered details and explains why each result appeared. Many names look alike, so it also warns about old-name clashes. With only 600 companies, everything runs in the browser, so no backend is needed.
```

Commit with the message `Add README`.

**Read it once and change anything you don't agree with.** The chat will show that I wrote it, and they may ask you about it. The one bit to be sure of is **why no backend**: 600 rows are small enough for the browser to search itself. With lakhs of companies, you'd need a server and a database.

**Next is Step 3, the video** 🎥 Keep these five points on paper, not full sentences:

1. Demo: typo, old-name warning, filters, phone
2. Trace: `manthan logistics maharashtra`
3. My choices and headline
4. AI mistake: `(P)` and `kerala`
5. Limit: commas in the CSV

Do **one practice run**, then record with your **screen, face and voice** (Loom is an easy option). Tell me when it's recorded.

## User

wht kinda video is needed screenrecord with voiceover???

## Claude

**Not just a voiceover.** It needs your **screen, face and voice**, all together. You talk while you click, like an interview. No script.

- **Length:** about 5 minutes, 10 at most
- **Upload:** Loom, YouTube (**Unlisted**) or Google Drive (**Anyone with the link**)

**Easiest way, with Loom:**

1. Go to [loom.com](https://www.loom.com) and sign up.
2. Start a new recording and choose **screen + camera**.
3. Allow the camera and microphone, and pick your **entire screen**.
4. Record a **10-second test** to check your face and voice come through. Also check the free plan's length limit, so it doesn't cut you off.
5. Record the real one, then copy the link and open it in an **Incognito window**.

**Before recording,** close WhatsApp and Gmail, turn off notifications, and keep only your website and GitHub open.

Small pauses and mistakes are fine, so don't keep re-recording 😄

## User

i would have to do it tmrw

## Claude

Tomorrow's fine 👍 It's Monday, and you have until **Tuesday, 11:59 pm**.

**Today, just send one message to FileSure** (reply to their project email), so you get an answer in time:

> Hi, my AI chat includes the pasted project email with my personal application link. Since the repository is public, may I redact only that link in the exported file? Thank you, Ayesha

**Tomorrow (Monday):**

1. Record the video and check the link in Incognito.
2. Export **every AI chat** you used for this project to the `ai-chats` folder, and create the share links. Do this **after** you finish chatting. Share links also show the pasted email, so ask about that too if they reply.
3. Open each file and check your messages are all there.

**Tuesday morning:** final check and **Send**. Don't leave it for the night.

Your page is live and your five notes are ready. Rest well, and message me when you've recorded 😄