# A flower shop's page

Day 3, challenge 1. About 60 minutes, with a few minutes of waiting. You put a page online, ruin it twice, and bring it back each time.

First exercise, or stuck on how to start? [How to approach exercises in this course?]({{SITE_URL}}/c/no-code/approach)

## Background and objectives

Fiori Rosa is a made-up flower shop. Its page lists twelve bouquets and the opening hours.

You learn save points with a sentence, the two ways back, a copy of the page to try things in, and the three places the page lives: laptop, preview and live.

A save point is called a commit on GitHub. A repo is a folder with its line of save points.

## Before you start

Two accounts, in your browser, with your own hands.

- **GitHub.** You made the account on day 1. Open github.com and check that you can log in.
- **Vercel.** Open vercel.com, click Sign up, choose Continue with GitHub, and the free Hobby plan. Vercel's free plan is for personal, non-commercial use. Read its terms on the day you launch something that makes money, and write the date.

If a screen confuses you, take a screenshot and ask Claude "Don't click anything. Where do I click?"

## Before you ask Claude

Read `WIRING.md` and `DONT-TOUCH.md`. Then write these in `ANSWERS.md`, under "Before I asked".

1. **One decision.** Which of your two ruins you will do on a copy, and why. A copy costs one step more, and the main line stays as it is.
2. **Two predictions.** After you go back from the unsaved ruin, where will the new files be: still in the folder, put aside, or gone? After the saved ruin and its undo, how many save points will that line have?

Then ask for a save point with `ANSWERS.md` in it. Its sentence says what a person can now do. In our run Claude named it:

> **Save point made: "A reader can now see my decision and my predictions about the flower shop page".**

## Step 1: The page on your laptop

Ask Claude to start the page so you can open it in Chrome. It gives you an address that starts with `localhost`. Open it.

![The good page, on the laptop](readme-pictures/1-laptop.png)

This is the good page. Remember it: you're about to ruin it twice.

Say out loud where you are: "Laptop, localhost:3000." Only you can see this address.

## Step 2: Put it online

Your repo is already on GitHub. Now Vercel puts the page on the internet.

1. On vercel.com, click **Add New**, then **Project**.
2. Find your repo in the list and click **Import**. Not in the list? Click the link under it that gives Vercel access to your repos, and pick this one.
3. Leave every setting as it is. Click **Deploy**.
4. Wait about a minute. Vercel shows your page and an address that ends in `.vercel.app`. That's your **live address**.

<!-- picture to come: 2-vercel-deployed.png, Vercel's page after Deploy, with the live address -->

Open the live address on your phone and take a screenshot. Write the address in `ANSWERS.md`. Say "Live" and read the address aloud.

From now on, every save point that reaches the main line on GitHub goes live within a minute. That's why Claude stops and asks before it pushes to the main line.

## Step 3: Ruin it, without saving

Ask Claude for an ugly change that also **adds new files**: loud colours, a banner, silly slogans. Write it yourself, and say not to save. If this is the ruin you chose to do on a copy, ask for the copy first.

Open the page. It should look wrong.

Before you throw anything away, ask Claude what changed since your last save point. You should get two lists. In our run, a little shorter:

```
 last save point     the folder now
 page.tsx (good)  →  page.tsx (changed)
                     Banner.tsx  (new)
                     ruin.css    (new)
                     slogans.ts  (new)
```

New means the file was never in any save point.

Open each new file yourself in VS Code. Then ask Claude to go back to your last save point.

Now look at the folder. Where are the new files? Check prediction 1. In our runs Claude did three different things: it left them, it put them aside, or it copied them to a folder. Ask where they are before anything gets deleted.

<details>
<summary>After going back, you can't find the new files, or they are still there</summary>

New files were never part of a save point, so going back has to decide what to do with them. Ask Claude where it put them, and to show you before it deletes any.
</details>

## Step 4: Ruin it, and save it

If this is the ruin you chose to do on a copy, ask for the copy first.

Ask for another ruin, and this time for a save point with a sentence. Ours: "Visitors can now see a very loud page that I do not want".

![The saved ruin](readme-pictures/4-saved-ruin.png)

Ask Claude to push it to GitHub. On the main line this goes live: open the live address and see. On a copy, live doesn't change.

Now ask for a **new save point that undoes the ruin**. Don't ask to delete the ruin. In our run Claude drew the line like this:

```
 [my notes]
     │
 [a very loud page that I do not want]
     │
 [the calm green page again]   ← you are here
```

Push again. On github.com, open your repo and click the commits count (a clock icon and "… Commits"). If you used a copy, pick it in the branch menu first. You should see the ruin and the undo, both with their sentences.

<!-- picture to come: 4-github-commits.png, the list of save points on github.com, with the ruin and the undo -->

Take a screenshot. Count the save points and check prediction 2.

<details>
<summary>I want to delete the last save point after the saved ruin</summary>

Why does the line only grow? What if in a month you want one piece of that look?
</details>

## Step 5: A change on a copy

The shop is closed on 8 December. That line travels on a copy.

1. Ask Claude for a new copy from the main line, with the line "Closed on 8 December." and a save point. Open the page on your laptop.

   ![The 8 December line, on the laptop](readme-pictures/5-closed-line.png)

2. Ask Claude to push the **copy**, not the main line. Vercel builds it at its own address, the **preview**, with the copy's name in it. Find it on vercel.com: your project, then **Deployments**, the newest one.
3. Open the preview and the live address side by side. The preview has the line. Live doesn't.

   <!-- picture to come: 5-preview-and-live.png, the preview with the line next to live without it -->

4. Ask Claude to bring the copy into the main line and push. It stops before live and asks: that's your yes to give. Wait a minute and reload the live address. The line is there.

Say which place you're in at each step, with its address. Write the preview address in `ANSWERS.md`.

<details>
<summary>I said "it's live" and I looked at the preview</summary>

Read the address aloud. Is it the one you were given first?
</details>

<details>
<summary>The preview asks me to log in to Vercel</summary>

That's on purpose. Previews are for you and the people you invite. Log in with your Vercel account. The live address is the one that's open to everyone.
</details>

## Evidence

From places Claude can't see. Put the two screenshots in `evidence/`:

- the live page on your phone, from step 2 or later,
- the list of save points on github.com, with the undo in it, from step 4.

In `ANSWERS.md`, write the live address and the preview address.

## Send it

Ask Claude to CHECK, and fix what it finds. Make sure your repo on GitHub is **public**: the platform can't read a private one. On the Exercises tab, give your repo's name.

## Self-check

- Did you write your decision and your predictions before the first ruin?
- Does every save point's sentence say what a person can now do, and not "changes"?
- After the unsaved ruin, did you look at the new files before you deleted any?
- After the saved ruin, is the ruined version still in the list on github.com?
- Did the live address stay the same while the preview showed the new change?
- Do the live and preview addresses differ, and can you say which one is for whom?
- Is there a key or a password in anything you pushed?

## Going further

Ask Claude to explain, in plain words, what the line of save points would look like if the saved ruin had been erased. Say why that would be bad for a team.

## Key learning points

Answer these in `ANSWERS.md`, about your own build.

1. Which of your ruins would have cost you twenty files, and which save point saved you?
2. Where did the new files go when you went back, why, and what did you say to Claude?
3. Why does the undo for a saved ruin add to the line and not erase?
4. What made the preview different from live, and who could see each?

## What is made up

The shop, the bouquets, the prices and the hours. No real shop.
