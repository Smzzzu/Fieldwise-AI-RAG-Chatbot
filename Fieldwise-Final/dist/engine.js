// Each record is one self-contained procedure, with a title, search tags and source text.
const docs = [
  [
    "Closed shop",
    "closed locked shutter shut revisit owner absent unavailable store shop band dukaan",
    "Mark the visit as “Closed” and record the time. Add a storefront photo only if permitted. Request a revisit instead of marking the survey complete.",
  ],
  [
    "GPS mismatch",
    "gps location inaccurate wrong mismatch coordinates pin distance geofence map",
    "Check location permissions and step into an open area. Refresh the GPS fix at the assigned outlet. If the pin still differs, send the visit ID and measured distance to the supervisor for review.",
  ],
  [
    "Photo quality",
    "photo blurry blur dark rejected image unclear camera retake",
    "Retake the photo in good light with the whole sign in focus. Check the preview for glare and keep people and personal documents out of the frame. Never substitute a photo from another visit.",
  ],
  [
    "Offline collection",
    "offline internet network connection signal sync pending data slow",
    "Save the survey as an offline draft. When the connection returns, open Pending visits and tap Sync once. Confirm the visit shows “Submitted” before clearing the local draft.",
  ],
  [
    "Consent refused",
    "consent permission refused refuses denied declines interview recording mana",
    "Explain the survey purpose and ask for permission before collecting details. If the respondent declines, stop immediately and mark “Consent declined”. Do not take photos or record personal details.",
  ],
  [
    "Duplicate outlet",
    "duplicate same twice repeated already listed outlet shop merge",
    "Compare the address and outlet ID with the existing entry. Flag a possible duplicate with both IDs and send it for review. Leave the records separate until a reviewer confirms the match.",
  ],
  [
    "Incorrect address",
    "address incorrect wrong missing moved relocated find directions",
    "Check the assigned address against nearby landmarks. If the outlet has moved, flag “Address mismatch” and send the corrected landmark to the supervisor. Wait for reassignment before visiting a new location.",
  ],
  [
    "Submission correction",
    "submitted edit mistake correct correction fix reopen error form",
    "Open the submitted visit and request a correction with the field name and reason. After a reviewer reopens it, update the field and resubmit once.",
  ],
  [
    "Quality review",
    "quality review checklist audit verify validation approval checks",
    "Check consent status, required fields, GPS accuracy and photo clarity before approval. Return incomplete records with a specific reason and the field that needs attention.",
  ],
];
const aliases = {
  dukan: "shop",
  dukaan: "shop",
  band: "closed",
  net: "network",
  location: "gps",
  tasveer: "photo",
  blurry: "blur",
  photos: "photo",
  pictures: "photo",
  picture: "photo",
  shops: "shop",
  stores: "store",
  store: "shop",
  outlets: "outlet",
  locked: "closed",
  refuses: "refused",
  rejected: "rejected",
  synchronise: "sync",
  synchronize: "sync",
  duplicates: "duplicate",
};
function words(s) {
  return [
    ...new Set(
      (s.toLowerCase().match(/[a-z0-9]+/g) || [])
        .map((w) => (Object.hasOwn(aliases, w) ? aliases[w] : w))
        .filter(
          (w) =>
            w.length > 1 &&
            !"the and to for when this that what how should is it with of do can my if as in an at on before visit survey please help after from a or who where does why need are me have no"
              .split(" ")
              .includes(w),
        ),
    ),
  ];
}
const index = docs.map((d) => words(d.join(" ")));
const weight = (w) =>
  1 +
  Math.log((docs.length + 1) / (1 + index.filter((d) => d.includes(w)).length));
function retrieve(q) {
  const query = words(q),
    norm = (a) => Math.sqrt(a.reduce((n, w) => n + weight(w) ** 2, 0));
  const ranked = index
    .map((d, i) => {
      const matches = query.filter((w) => d.includes(w));
      const score =
        matches.reduce((n, w) => n + weight(w) ** 2, 0) /
        (norm(query) * norm(d) || 1);
      return { i, score, matches };
    })
    .sort((a, b) => b.score - a.score);
  return ranked
    .filter(
      (r) =>
        r.score >= 0.085 &&
        r.score >= ranked[0].score * 0.68 &&
        r.matches.some((w) =>
          words(docs[r.i].slice(0, 2).join(" ")).includes(w),
        ),
    )
    .slice(0, 2);
}
function compose(hits) {
  return hits
    .map(
      ({ i }) =>
        docs[i][2]
          .split(/(?<=\.) /)
          .map((s, j) => j + 1 + ". " + s)
          .join("\n") +
        "  [" +
        (i + 1) +
        "]",
    )
    .join("\n\n");
}
if (typeof module !== "undefined") module.exports = { retrieve, compose, docs };

const hi = [
  "दुकान बंद दर्ज करें और समय लिखें। अनुमति हो तभी फोटो लें। सर्वे पूरा करने के बजाय दोबारा विज़िट का अनुरोध करें।",
  "लोकेशन की अनुमति जाँचें और खुली जगह पर GPS रीफ़्रेश करें। अंतर रहे तो विज़िट आईडी और दूरी सुपरवाइज़र को भेजें।",
  "अच्छी रोशनी में पूरा बोर्ड साफ दिखाते हुए फोटो दोबारा लें। चमक, चेहरे और निजी दस्तावेज़ से बचें। दूसरी विज़िट की फोटो इस्तेमाल न करें।",
  "सर्वे को ऑफलाइन ड्राफ्ट में रखें। नेटवर्क आने पर Pending visits में Sync एक बार दबाएँ। ड्राफ्ट हटाने से पहले Submitted देखें।",
  "सर्वे का उद्देश्य बताकर अनुमति माँगें। मना करने पर रुकें और Consent declined चुनें। फोटो या निजी जानकारी न लें।",
  "पता और आउटलेट आईडी मिलाएँ। दोनों आईडी के साथ डुप्लिकेट की सूचना दें। समीक्षा तक रिकॉर्ड अलग रखें।",
  "नज़दीकी पहचान से पता मिलाएँ। दुकान बदल गई हो तो Address mismatch चुनें और सही पहचान सुपरवाइज़र को भेजें। नए असाइनमेंट का इंतज़ार करें।",
  "सबमिट की गई विज़िट में फ़ील्ड और कारण के साथ सुधार माँगें। दोबारा खुलने पर बदलाव करके एक बार सबमिट करें।",
  "अनुमति, ज़रूरी जानकारी, GPS और फोटो जाँचें। अधूरी एंट्री को कारण और फ़ील्ड के नाम के साथ लौटाएँ।",
];
const mix = [
  "Visit ko Closed mark karo aur time likho. Permission ho tabhi photo lo. Survey complete karne ki jagah revisit request karo.",
  "Location permission check karo. Open area mein GPS refresh karo. Pin galat rahe toh visit ID aur distance supervisor ko bhejo.",
  "Achhi light mein poore sign ki clear photo lo. Glare, faces aur personal documents avoid karo. Doosri visit ki photo use mat karo.",
  "Survey offline draft mein save karo. Network aane par Pending visits mein Sync ek baar dabao. Draft hatane se pehle Submitted check karo.",
  "Survey ka purpose bata kar permission lo. Mana karne par ruk jao aur Consent declined mark karo. Photo ya personal details mat lo.",
  "Address aur outlet ID match karo. Dono IDs ke saath duplicate flag karo. Review tak records alag rakho.",
  "Landmark se address check karo. Shop shift ho gayi ho toh Address mismatch mark karke supervisor ko sahi landmark bhejo. Reassignment ka wait karo.",
  "Submitted visit par field name aur reason ke saath correction request karo. Reopen hone par update karke ek baar submit karo.",
  "Consent, required fields, GPS aur photo clarity check karo. Incomplete record ko reason aur field name ke saath wapas bhejo.",
];
function normalize(q) {
  for (const [a, b] of Object.entries({
    दुकान: "shop",
    बंद: "closed",
    फोटो: "photo",
    धुंधली: "blur",
    नेटवर्क: "network",
    ऑफलाइन: "offline",
    अनुमति: "consent",
    पता: "address",
    गलत: "wrong",
    लोकेशन: "gps",
    जीपीएस: "gps",
    सुधार: "correction",
    डुप्लिकेट: "duplicate",
    गुणवत्ता: "quality",
    galat: "wrong",
    dukan: "shop",
    kharab: "wrong",
    "nahi chal raha": "problem",
    dhundli: "blur",
  }))
    q = q.replaceAll(a, b);
  return q;
}
function splitPages(pages, name) {
  let items = [];
  pages.forEach((page, n) => {
    let s = page.replace(/\s+/g, " ").trim();
    while (s) {
      let end =
        s.length <= 800 ? s.length : Math.max(640, s.lastIndexOf(" ", 800));
      items.push({
        title: name + " · p. " + (n + 1),
        text: s.slice(0, end),
        page: n + 1,
      });
      if (end >= s.length) break;
      s = s.slice(end - 85);
    }
  });
  return items;
}
function lexical(q, items) {
  const terms = words(q).filter(
      (w) =>
        ![
          "tell",
          "about",
          "explain",
          "please",
          "document",
          "pdf",
          "summarize",
        ].includes(w),
    ),
    vs = items.map((x) => new Set(words(x.text)));
  const weights = terms.map(
    (t) =>
      1 + Math.log((1 + vs.length) / (1 + vs.filter((v) => v.has(t)).length)),
  );
  return vs.map(
    (v) =>
      terms.reduce((s, t, i) => s + (v.has(t) ? weights[i] : 0), 0) /
      (weights.reduce((a, b) => a + b, 0) || 1),
  );
}
if (typeof module !== "undefined")
  Object.assign(module.exports, { normalize, splitPages, lexical });
