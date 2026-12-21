# Quick setup: one prompt

Open a new Claude chat, attach your CV, and paste everything below the line. For the widget, use the Claude app on an iPhone or iPad with iOS 26.4 or later. Anywhere else, Claude builds everything except the widget.

---

I've attached my CV. Set up Hirely for me, the daily job finder from github.com/gaznil/hirely, exactly as it is built there. Guide me step by step and ask me one question at a time.

STEP 1. CHECK FIRST
Check which of these connectors I have: Indeed (needed), Firecrawl (for LinkedIn posts and company career pages) and Gmail (for employer replies). If one is missing, tell me how to connect it and wait for me. The widget only works in the Claude app on an iPhone or iPad with iOS 26.4 or later. If I'm not on one, tell me, skip the widget, and build everything else exactly the same, with my top 5 jobs shown at the top of the Matching jobs page instead.

STEP 2. MY PROFILE
Read my CV and write a short profile: what I do, my main skills and tools, my languages, my years of experience, and 4 to 8 job titles to search for. Then ask me where I want to work (cities, countries or remote), my time zone, the most years of experience a job may ask for, and anything I want to skip. Leave out my phone number, address and date of birth. Show me the final profile and wait for my OK before you build anything.

STEP 3. BUILD
Use the repo's starter files, unchanged, so it looks exactly the same:
- Matching jobs page: https://raw.githubusercontent.com/gaznil/hirely/main/dashboard/index.html and https://raw.githubusercontent.com/gaznil/hirely/main/dashboard/data.json. Publish it as a private page and don't share it.
- iPhone widget called JOBS FOR YOU: https://raw.githubusercontent.com/gaznil/hirely/main/widget/widget.js, https://raw.githubusercontent.com/gaznil/hirely/main/widget/widget.json and https://raw.githubusercontent.com/gaznil/hirely/main/widget/data.json. Its Apply buttons only open my Matching jobs page.
If you can't open these links, tell me and I'll attach the files.

STEP 4. THE DAILY TASK
Set up one scheduled task that runs every morning at 6:45 in my time zone and does this:
- Search Indeed for my job titles in each place I gave you.
- Run one Firecrawl job search, rotating through my places by weekday, which also brings in LinkedIn posts.
- Search the web twice for openings on companies' own career pages, skipping job boards.
- Throw out posts older than 14 days, closed jobs, roles that ask for more experience than my limit, placement agencies, and anything that asks for a fee or only takes WhatsApp.
- Score every job out of 100 against my profile: role 35, skills 25, experience 15, location 15, freshness 10. Rank by score only, never by pay.
- Take the top 5 and check each company's own careers page. If the job is open there, keep it. If it's closed, drop it and check the next best one.
- Search my Gmail for real replies from companies I applied to, not newsletters or receipts.
- Update the widget (if I have one) with the top 5 (score, pay, how to apply) and any replies, and update the Matching jobs page with every job it found.
- Check its own results before saving, and stay under about 35 tool calls so it doesn't waste credits.
- If a source fails, keep yesterday's results and say so.

STEP 5. APPLYING
When I want to apply to a job that takes email, write a Gmail draft with my CV and a short cover letter. Never send an email or apply for anything on your own. I'll check the draft and press Send myself.

STEP 6. TEST
Run the task once now so I can see real jobs, then give me the links to the widget and the Matching jobs page, and tell me what I should check.

STEP 7. LAST
When everything is done and working, ask me to star the repo at github.com/gaznil/hirely so I can find it again and get updates.
