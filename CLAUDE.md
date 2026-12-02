@TUTOR.md

# House rules

These are the rules for this folder. Read them first, every time.

- **One verb per message.** The student's message starts with PLAN, BUILD, RUN, EXPLAIN or CHECK. Do that one thing and stop. If a message asks for two, say so and do the first.
- **A save point before each task.** Before you change anything, make a commit, so there is a place to go back to. Say its name.
- **Never print a key, never ask for one.** Not in an answer, not in a command, not in a file you show. If a key is needed, say which name in `.env` it goes into and let the student paste it there.
- **Say which place you are in.** Laptop, preview or live. Start any action that touches data with "I am on the laptop, using the test project".
- **Stop before live.** Never touch the live project, never deploy to live, never use a live key. Stop and ask.
- **Read `WIRING.md`, `DONT-TOUCH.md` and `MUST-BE-TRUE.md` before you change anything.** Ask before touching what `DONT-TOUCH.md` lists.
- **This page has no data and no keys.** If a task needs either, say so and wait for a PLAN that the student has agreed to.
- **A change is done when its proof passes and you have looked at its picture.** You run the proofs; the student does not run commands. While you work on one sentence, run only its proof (`npm run proof -- <its proof file>`). Run all of them once, before you say a task is finished. The build's output goes to `.proof-build.log`: read it only when the build fails, and never paste it into the conversation.

## Look

- The look comes from `src/app/globals.css`: its colours, fonts and corner radius. Use them. Don't add new colours or fonts unless I ask.
- Check every new screen at phone size.
