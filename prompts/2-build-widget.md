# Step 3. Make the widget (Claude app on iPhone or iPad)

Do this in the **Claude app on an iPhone or iPad with iOS 26.4 or later**, in a new chat. Fill in the `{{...}}` parts first. The order in the middle is your filled copy of `widget-task.txt`.

---

Make me an iPhone Home Screen widget called JOBS FOR YOU, for my Hirely job finder.

Start from the Hirely starter code and keep its layout, look and behaviour:
- widget.js: https://raw.githubusercontent.com/gaznil/hirely/main/widget/widget.js
- widget.json: https://raw.githubusercontent.com/gaznil/hirely/main/widget/widget.json
- data.json (fake sample data): https://raw.githubusercontent.com/gaznil/hirely/main/widget/data.json

Changes to make:
1. In widget.js, set PAGE to my dashboard link: {{DASHBOARD_URL}}
2. Leave ART empty (no background image) unless I give you image links.
3. My time zone is {{TIMEZONE}}. Update it every morning at 7.

The scheduled task should read Indeed, Firecrawl and Gmail, and do exactly this each morning:

{{PASTE YOUR FILLED widget-task.txt HERE}}

The widget must never send email or apply for jobs. The APPLY ONE and APPLY ALL keys only open my dashboard.

When the widget is published, tell me its link (it starts with https://claude.ai/artifact/). I'll use it as my widget link.
