const { retrieve } = require("./dist/engine");
const assert = require("node:assert/strict");
const tests = [
  "What if the shop is closed?",
  "GPS pin is wrong",
  "Photo rejected",
  "How do I sync offline visits?",
  "consent refused",
  "duplicate outlet",
  "wrong address",
  "How to correct submitted form",
  "quality checklist",
];
tests.forEach((q, i) => assert.equal(retrieve(q)[0]?.i, i, q));
assert.equal(retrieve("dukaan band hai kya karu")[0].i, 0);
for (const q of ["What is my salary?", "What is the weather today?"])
  assert.equal(retrieve(q).length, 0);
console.log("12 retrieval checks passed");
const { normalize, splitPages, lexical } = require("./dist/engine");
assert.equal(retrieve(normalize("दुकान बंद है"))[0].i, 0);
let passages = splitPages(["red", "A blue receipt is needed"], "example.pdf");
assert.equal(passages[1].page, 2);
assert.ok(lexical("blue receipt", passages)[1] > 0);
assert.equal(lexical("unrelated", passages)[1], 0);
assert.equal(splitPages(["x".repeat(801)], "f").length, 2);
console.log("5 language and document checks passed");
