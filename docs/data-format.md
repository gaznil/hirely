# Data formats

The daily task writes two JSON files. Both are UTF-8, one JSON object, under 16 KB.

## widget/data.json (the widget)

Exactly these keys and no others. The widget can't show longer text, so the task keeps to these lengths.

| Key | Type | Notes |
|---|---|---|
| `at` | string | Time of the run, ISO 8601 in UTC, for example `2026-12-20T01:20:00Z`. The widget uses it to show "OLD LIST" after about 2 days. |
| `jobs` | array | Up to 5 jobs, best first. Empty array when nothing fits. |
| `jobs[].company` | string | Up to 14 characters. |
| `jobs[].role` | string | Up to 17 characters. |
| `jobs[].city` | string | Up to 6 characters, one word (`Remote` is fine). |
| `jobs[].score` | number | 0 to 100. |
| `jobs[].url` | string | The post's own `https://` link, or `""` if it is over 400 characters. |
| `jobs[].apply` | string | `email`, `indeed` or `site`. |
| `jobs[].pay` | string | Up to 7 characters, monthly pay as the post states it, or `""`. |
| `replies` | array of strings | Up to 5, each `"Company: what they said"`, up to 35 characters. |

## dashboard/data.json (the dashboard)

Everything in the widget file, plus:

| Key | Type | Notes |
|---|---|---|
| `all` | array | Every job that passed the filters, top 5 first, then best first, up to 30. Same keys as `jobs`. |
| `health` | object | The morning self-check, see below. |
| `log` | array | Up to 7 entries, oldest first: `{ "at": "2026-12-20", "status": "ok", "note": "one line" }`. The next run reads it. |

`health`:

| Key | Type | Notes |
|---|---|---|
| `status` | string | `ok`, `warn` or `fail`. |
| `sources` | object | `indeed`, `firecrawl`, `gmail`, each `ok`, `failed` or `skipped`. |
| `checked` | number | Links checked in the self-check. |
| `dropped` | number | Jobs dropped as closed or broken. |
| `fixed` | array of strings | What the run fixed by itself. |
| `issues` | array of strings | What still needs you. Shown on the dashboard. |

The dashboard also accepts an older top-level `issues` array, and ignores keys it doesn't know.
