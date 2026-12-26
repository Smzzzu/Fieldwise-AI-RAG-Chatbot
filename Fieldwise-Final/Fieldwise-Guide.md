# Fieldwise | Interview aur demo guide
[Open Fieldwise](https://fieldwise-rag-sl26.optimisticpony16.chatgpt.site)

## 45-second introduction

“I built Fieldwise to help field agents find the right procedure during a visit. It can search a sample handbook or a PDF and show the supporting page. Basic search works straight away. MiniLM adds semantic matching, and an optional Qwen model generates answers from retrieved passages. I kept files in the browser for the public demo. I also included a local FastAPI version using SQLite and NumPy for vector search. The assistant can look up current weather and draft follow-up tasks for human review.”

## Demo ka order

1. Interview se pehle laptop par AI models mein MiniLM aur Qwen load karo. Wi-Fi use karo. Ready hone par tab refresh mat karna. Agar downloads unavailable hain toh extractive mode clearly bata dena.
2. Select Hinglish. Ask “Dukaan band hai kya karu?” Open the citation. Explain that the sample handbook has nine fictional procedures. English, Hindi and Hinglish handbook wording is built in.
3. Upload Sample-Visits.pdf. Ask “Which receipt is required for reimbursement?” Check the page 2 source. The test document says blue receipt within 48 hours. Without Qwen you see the passage directly. With Qwen verify the wording against the PDF.
4. Switch to Field handbook. Ask “My GPS pin is wrong.” Choose Create follow-up, review the date and save. Open Visit tasks. Explain why review comes before saving. Tasks stay in this tab.
5. Tools → Current weather → Indore. The app looks up coordinates and then requests current conditions. It does not forecast using its own model.
6. With Qwen ready, select General chat and ask “Explain cosine similarity in one sentence.” General answers are not sourced to the handbook.

## Interview ke common questions

**Why RAG?** Agar procedure badle toh document update kar sakte hain. Model ko retrain karna zaroori nahi. Citation kholkar user original rule dekh sakta hai.

**What is chunking?** PDF.js se page text nikalta hai. Har chunk maximum 800 characters ka hai, 85 characters overlap ke saath. Overlap se boundary par tooti lines ka context kuch had tak preserve hota hai. Page number saath mein store hota hai.

**TF-IDF aur embeddings mein difference?** TF-IDF exact words par weight lagata hai. Rare words ko zyada weight milta hai. MiniLM sentence ko numerical vector mein badalta hai. Similar meaning wale phrases ka vector paas ho sakta hai even if words alag hain.

**Why cosine similarity?** Normalized vectors ka dot product unki direction ki similarity batata hai. Ye probability ya answer ki accuracy nahi hai. Browser mein optional hybrid score 48% lexical aur 52% semantic hai. Ye demo weights hain, trained values nahi.

**Where is generation?** Browser mein ai.js ka generate function Qwen ko retrieved evidence aur question deta hai. General chat recent three turns use karta hai. Handbook aur file follow-ups kuch short phrases ke liye previous query reuse karte hain. Extractive mode sirf steps ya passages dikhata hai.

**Why a vector database?** Browser Map ek temporary vector index hai. Python lab mein SQLite vector bytes rakhta hai aur NumPy exact similarity calculate karta hai. Small dataset ke liye simple hai. Large deployment mein access controls aur indexed vector retrieval benchmark karunga.

**Is this an autonomous agent?** Tool routing is rule-based. Weather tool calls two APIs. Task creation requires review. No autonomous external actions. Next improvement could be permission-checked model tool calls.

**What are the limits?** Weak matches, missing OCR, small model hallucinations, lost session on reload and no multi-user backend. Check sources and collect labelled questions for recall at three, citation correctness and unsupported-query tests.

**What did you personally do?** AI assistance honestly mention karna. Jo steps khud test kiye, code mein jo changes samjhe aur jo trade-offs defend kar sakte ho, wahi describe karna.
