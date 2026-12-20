// Hirely: JOBS FOR YOU. Each morning your Hirely scheduled task writes today's best job matches from your CV into data.json.
// Optional background art: put 3 crops of your own image on a public https site you control and fill in the addresses
// (s = 1:1, m = about 2.1:1, l = about 1:1.05), then add that site's host name to "hosts" in widget.json.
// Left empty, the widget draws a plum, midnight and teal gradient instead.
const ART = { s: "", m: "", l: "" };
// APPLY ONE and APPLY ALL open your Hirely dashboard in Claude: you tick jobs there, and Claude drafts the emails for you to send.
// Replace with your dashboard's address, for example https://claude.ai/artifact/AbC123... (README, step 3).
const PAGE = "{{DASHBOARD_URL}}";
const DRAFTS = PAGE;
const INK = "#1E1218", PLUM = "#3A2333", MIDNIGHT = "#1D2346", TEAL = "#3F8F8C", CREAM = "#F3DDB0", WHITE = "#FFF6E6", SILVER = "#C9CBD0", STEEL = "#8E939C";
const DAY = 86400000, OLD = 2 * DAY + 3600000;
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const pin = (...kids) => ZStack({ align: "topLeading", ...FULL, frameAlign: "topLeading" }, kids);
const place = (align, pad, ...kids) => ZStack({ align, ...FULL, frameAlign: align }, ZStack({ align, padding: pad }, kids));
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: WHITE, lineLimit: 1, ...o });
const label = (s, o = {}) => t(s, 13, "heavy", { color: { color: CREAM, opacity: 0.9 }, ...o });
const text = v => (typeof v === "string" ? v.trim() : "");
const link = v => (/^https:\/\//.test(text(v)) ? text(v) : "");

// Panel grounds lie on the art in 1 layer: an ink edge and a plum face, so they stay dark on a Tinted Home Screen.
const rr = (x, y, w, h, r, W, H) => { const X = v => v / W, Y = v => v / H; return [["M", X(x + r), Y(y)], ["L", X(x + w - r), Y(y)], ["Q", X(x + w), Y(y), X(x + w), Y(y + r)], ["L", X(x + w), Y(y + h - r)],
  ["Q", X(x + w), Y(y + h), X(x + w - r), Y(y + h)], ["L", X(x + r), Y(y + h)], ["Q", X(x), Y(y + h), X(x), Y(y + h - r)], ["L", X(x), Y(y + r)], ["Q", X(x), Y(y), X(x + r), Y(y)], ["Z"]]; };
const grounds = (W, H, boxes) => [
  Path({ d: boxes.flatMap(b => rr(b[0], b[1], b[2], b[3], 12, W, H)), fill: INK, width: W, height: H }),
  Path({ d: boxes.flatMap(b => rr(b[0] + 3, b[1] + 3, b[2] - 6, b[3] - 6, 9, W, H)), fill: PLUM, width: W, height: H })];
const rim = () => RoundedRectangle({ radius: 9, stroke: { color: WHITE, opacity: 0.95 }, lineWidth: 2.5, padding: 3 });
const sticker = (w, h, ...kids) => ZStack({ width: w, height: h }, rim(),
  VStack({ align: "leading", spacing: 0, padding: { horizontal: 12, top: 6, bottom: 8 }, ...FULL, frameAlign: "topLeading" }, kids));

// A job row: the score on a silver chip, then company over role and city. The whole row opens the post.
const chip = (n, w) => ZStack({ width: w, height: 30 }, RoundedRectangle({ radius: 8, fill: SILVER }),
  t(n, 13, "black", { color: INK, monospacedDigit: true, accentable: true }));
// How to apply: by email, on Indeed (the link opens the Indeed app if it is installed, else Safari) or on the company's site.
const via = a => (a === "email" ? "BY EMAIL" : a === "indeed" ? "ON INDEED" : "ON SITE");
const tag = j => t(via(j.apply), 13, "heavy", { color: SILVER, fixedSize: true });
// wide: the tag stands at the end of the company line and the role is the 2nd line. Else the tag is the 2nd line.
const row = (j, h, cw = 36, wide = false) => Link(j.url || DRAFTS, HStack({ spacing: 10, height: h, ...LEFT },
  chip(j.score, cw),
  VStack({ align: "leading", spacing: 6, ...LEFT },
    wide ? HStack({ spacing: 8, ...LEFT }, t(j.role, 13, "heavy", LEFT), tag(j)) : t(j.company, 13, "heavy", { textCase: "uppercase", ...LEFT }),
    wide ? HStack({ spacing: 0, ...LEFT }, t(j.company, 13, "semibold", { textCase: "uppercase", color: { color: CREAM, opacity: 0.85 } }), j.pay ? t(" · " + j.pay, 13, "semibold", { color: { color: CREAM, opacity: 0.85 } }) : null, Spacer({ minLength: 0 })) : tag(j))));
// A 1-line job row: score chip, company (and pay when there is room), and how to apply. The whole row opens the post.
const short = a => (a === "email" ? "EMAIL" : a === "indeed" ? "INDEED" : "SITE");
const line = (j, h, withPay) => Link(j.url || PAGE, HStack({ spacing: 8, height: h, ...LEFT },
  ZStack({ width: 32, height: 22 }, RoundedRectangle({ radius: 6, fill: SILVER }), t(j.score, 13, "black", { color: INK, monospacedDigit: true, accentable: true })),
  t(withPay && j.pay ? j.company + " · " + j.pay : j.company, 13, "heavy", LEFT),
  withPay ? t(short(j.apply), 13, "heavy", { color: SILVER, fixedSize: true })
    : Icon(j.apply === "email" ? "envelope-simple" : "briefcase", { font: 15, color: SILVER, label: j.apply === "email" ? "Apply by email" : j.apply === "indeed" ? "Apply on Indeed" : "Apply on site" })));
// The 2 Apply keys: outlined keys. They open your dashboard in Claude; nothing is sent from the widget.
const key = (word, w, sub, hash = "") => Link(PAGE + hash, ZStack({ width: w, height: 32 },
  RoundedRectangle({ radius: 8, fill: PLUM, padding: 1.5 }), RoundedRectangle({ radius: 8, stroke: WHITE, lineWidth: 2.5, padding: 1.5 }),
  t(word, 13, "heavy")));
const keys = (w, gap, across) => (across ? HStack : VStack)({ spacing: gap }, key("APPLY ONE", w, "", "#one"), key("APPLY ALL", w, "", "#all"));

widget = {
  layout: 2,
  initialState: { at: 0, jobs: [], replies: [] },
  refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN, s = ctx.state;
    s.at = isNaN(at) ? 0 : at;
    s.jobs = (d && Array.isArray(d.jobs) ? d.jobs : []).filter(j => j && text(j.company)).slice(0, 10).map(j => ({
      company: text(j.company), role: text(j.role), city: text(j.city), url: link(j.url), pay: text(j.pay), apply: ["email", "indeed", "site"].includes(text(j.apply)) ? text(j.apply) : "site",
      score: Math.max(0, Math.min(100, Math.round(+j.score || 0))) }));
    // A reply is "Company: what they said". It opens Gmail, where you read and answer it yourself.
    s.replies = (d && Array.isArray(d.replies) ? d.replies : []).map(r => text(r)).filter(Boolean).slice(0, 5).map(r => { const i = r.indexOf(":");
      return { company: i > 0 ? r.slice(0, i).trim() : r, gist: i > 0 ? r.slice(i + 1).trim() : "", url: "https://mail.google.com/mail/" }; });
  },
  timeline(ctx) { return ctx.state.at ? [{ at: ctx.state.at + OLD, state: {} }] : []; },
  render(ctx) {
    const s = ctx.state, f = ctx.family, W = ctx.width, H = ctx.height, jobs = s.jobs, n = jobs.length, got = s.replies.length;
    const old = s.at > 0 && ctx.now - s.at >= OLD;
    const art = f === "small" ? "s" : f === "medium" || f === "extraWide" ? "m" : "l";
    const root = (boxes, ...kids) => ZStack({ containerBackground: { linear: [PLUM, PLUM] }, tint: SILVER, color: WHITE, lineGap: 3, fullBleed: true, padding: 0, align: "topLeading", ...FULL },
      ART[art] ? Image(ART[art], { mode: "fill", media: true, width: W, height: H, label: "Background art" }) : Rectangle({ fill: { linear: [PLUM, MIDNIGHT, TEAL], from: "topLeading", to: "bottomTrailing" }, width: W, height: H }), grounds(W, H, boxes), pin(kids));
    const title = small => (n ? "JOBS · " + n : "JOBS");
    // No list: no run yet, or a run that found nothing.
    const empty = small => VStack({ align: "leading", spacing: 4, ...FULL, frameAlign: "topLeading", padding: { top: 6 } },
      label(title(small)), t(s.at ? "None new today" : "First list tomorrow", small ? 15 : 17, "heavy", { lineLimit: 2, ...LEFT }),
      t(s.at ? "Back tomorrow" : "From your CV", 13, "semibold", { color: { color: CREAM, opacity: 0.85 }, lineLimit: 2, ...LEFT }));
    const age = () => old ? HStack({ spacing: 4 }, label("FROM"), Text({ date: s.at, style: "relative", font: 13, weight: "heavy", color: CREAM, lineLimit: 1 })) : null;
    const head = (small, h = 26) => Header({ height: h }, label(old && !small ? "OLD LIST" : title(small), { maxWidth: "infinity", frameAlign: "leading" }));
    const list = (rh, small, cw, wide) => n ? List({ id: "jobs", spacing: 0 }, head(small), jobs.map(j => row(j, rh, cw, wide))) : empty(small);

    if (f === "small") {
      const pw = W - 32, ph = H - 32, rh = ph - 14 - 26;
      return root([[16, 16, pw, ph]], place("topLeading", 16, sticker(pw, ph,
        n ? List({ id: "jobs", spacing: 0 }, head(true), jobs.map(j => VStack({ align: "leading", spacing: 4, height: rh, ...LEFT, frameAlign: "topLeading" },
          chip(j.score, 40), t(j.company, 13, "heavy", { textCase: "uppercase", lineLimit: 2, ...LEFT }), old ? Text({ date: s.at, style: "relative", font: 13, weight: "semibold", color: CREAM, lineLimit: 1 }) : tag(j)))) : empty(true))));
    }
    if (f === "medium") {
      // Medium: the jobs panel and its 2 keys on the left, the replies count on a small caption at the top right, the art around them.
      const pw = 210, bh = 98, rw = W - 16 - pw - 8 - 16;
      const capTop = old ? "OLD" : got ? String(got) : "NO", capLow = old ? "LIST" : got === 1 ? "REPLY" : "REPLIES";
      return root([[16, 10, pw, bh], [W - 16 - rw, 10, rw, 54]],
        place("topLeading", { top: 10, leading: 16 }, VStack({ align: "leading", spacing: 4 },
          ZStack({ width: pw, height: bh }, rim(), VStack({ align: "leading", spacing: 0, padding: { horizontal: 12, top: 4, bottom: 4 }, ...FULL, frameAlign: "topLeading" },
            n ? List({ id: "jobs", spacing: 0 }, Header({ height: 24 }, label("JOBS · " + n, { maxWidth: "infinity", frameAlign: "leading", minScale: 0.7 })), jobs.map(j => line(j, 32, false)))
              : VStack({ align: "leading", spacing: 4, ...FULL, frameAlign: "topLeading" }, label("MATCHING JOBS"), t(s.at ? "None new today" : "First list tomorrow", 13, "heavy", LEFT)))),
          keys((pw - 8) / 2, 8, true))),
        place("topTrailing", { top: 10, trailing: 16 }, ZStack({ width: rw, height: 54 }, RoundedRectangle({ radius: 9, stroke: { color: WHITE, opacity: 0.95 }, lineWidth: 2.5, padding: 3 }),
          VStack({ spacing: 0 }, t(capTop, 17, "black", { color: WHITE, monospacedDigit: true }), t(capLow, 13, "heavy", { color: CREAM })))));
    }
    const wide = f === "extraWide", xl = f === "extraLarge";
    if (wide) {
      const cw = (W - 64) / 2, ph = H - 32, rh = (ph - 14 - 26) / 5;
      return root([[16, 16, cw, ph], [W - 16 - cw, H - 16 - 140, cw, 140]],
        place("topLeading", 16, sticker(cw, ph, list(rh, false, 40, true))),
        place("bottomTrailing", 16, sticker(cw, 140, label("REPLIES · " + got), t(got ? s.replies[0].company : "None yet", 15, "heavy", { ...LEFT, padding: { top: 4 } }),
          t(got ? s.replies[0].gist : "Replies to your applications show here", 13, "semibold", { color: { color: CREAM, opacity: 0.85 }, lineLimit: 2, ...LEFT, padding: { top: 6 } }), Spacer(), keys((cw - 32) / 2, 8, true))));
    }
    // Large and extra large: 1 panel with the matching jobs, the replies from your mail (or "No replies yet") and the 2 Apply keys.
    // With art, extra large shows it as a band at the top; the panel below holds the jobs, the replies and the keys.
    const top = xl && ART.l ? 150 : 64, ph = H - top - 16, rep = xl ? 80 : 40, per = xl ? 5 : 4, rh = (ph - 14 - 32 - 48 - rep) / per;
    const replyLine = r => t(r.gist ? r.company + ": " + r.gist : r.company, 13, "semibold", { lineLimit: xl ? 2 : 1, minScale: 0.7, ...LEFT });
    return root([[16, top, W - 32, ph]],
      place("topLeading", { top, leading: 16 }, sticker(W - 32, ph,
        n ? List({ id: "jobs", spacing: 0 }, Header({ height: 32 }, t(old ? "OLD LIST" : "MATCHING JOBS · " + n, 15, "heavy", { color: CREAM, maxWidth: "infinity", frameAlign: "leading" })), jobs.map(j => line(j, rh, true))) : VStack({ spacing: 0, height: ph - 14 - 48 - rep }, empty(false)),
        VStack({ align: "leading", spacing: 4, height: rep, ...LEFT, frameAlign: "topLeading" }, label(got ? "REPLIES · " + got : "REPLIES"),
          got ? s.replies.slice(0, xl ? 2 : 1).map(replyLine) : t("No replies yet", 13, "semibold", { color: { color: CREAM, opacity: 0.85 }, ...LEFT })),
        HStack({ spacing: 8, height: 48, ...LEFT }, keys((W - 64 - 8) / 2, 8, true)))));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const j = ctx.state.jobs[0]; return j ? Gauge({ value: j.score, min: 0, max: 100, valueLabel: String(j.score), label: "Top job", style: "circularCapacity" }) : VStack({ spacing: 0 }, Icon("briefcase", { font: 17, label: "Jobs" }), Text("Jobs", { font: 13 })); },
    rectangular: ctx => { const s = ctx.state, j = s.jobs[0]; return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text("Jobs for you", { font: 15, weight: "semibold", lineLimit: 1 }),
      Text(j ? s.jobs.length + " matches, top " + j.score : s.at ? "No new matches" : "First list tomorrow", { font: 15, lineLimit: 1, minScale: 0.6 }),
      Text(j ? j.company : "Matched to your CV", { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })); },
    inline: ctx => { const n = ctx.state.jobs.length; return Text(n ? n + " job matches today" : "Jobs for you", { lineLimit: 1, minScale: 0.6 }); },
  },
};
