# Fieldwise
[Live demo](https://fieldwise-rag-sl26.optimisticpony16.chatgpt.site)

A browser-first field assistant with an optional single-user Python service. The handbook is fictional. Do not use these procedures as official company policy.

## Run the web app

From the extracted folder, run `python -m http.server 8000 --bind 127.0.0.1 --directory dist` and open http://127.0.0.1:8000/ in Chrome. Opening HTML directly from disk can block modules. The hosted version uses the static files in dist.

1. Start with the GPS suggestion. Open the source. Change language and type “dukaan band hai”.
2. Attach a text PDF, TXT or Markdown file. Use the source selector to switch documents. Search a unique term or type “summarize”. Without generation the summary shows samples, up to four passages. It does not read every page into a model. Scanned documents need OCR elsewhere.
3. AI models lets you download MiniLM (~25 MB) and Qwen2.5-0.5B-Instruct (~500 MB) separately. These models are not included in this ZIP. Transformers.js uses WebAssembly. Allow memory beyond the download size. Loading is optional and can be slow. After Qwen loads, select General chat to ask open-ended questions. Results can be wrong. Prefer English for these small models.
4. Tools opens current weather and visit tasks. Weather sends a city name and coordinates to Open-Meteo. Confirm the city shown. A task is saved only after review. Export tasks before refreshing. No external calendar, reminder notification or CRM is connected.
5. Conversations, passages, task list and embedding index exist in tab memory. Refresh clears them. The browser may cache library assets and model weights. Do not include secrets in a city lookup. Removing a document also removes chats that used it.

## Optional Python service

Use a single-user machine and Python 3.11 or 3.12. Run these in a terminal from the extracted folder. On Windows replace python with py if needed.

    python -m venv .venv
    .venv\Scripts\activate
    python -m pip install -r requirements.txt
    python -m uvicorn server:app --host 127.0.0.1 --port 8000

On macOS or Linux activate with `source .venv/bin/activate`. In another terminal with Ollama running use `ollama pull qwen2.5:1.5b`. Open http://127.0.0.1:8000 and select AI models → Use localhost FastAPI + Ollama. This switch appears only when FastAPI serves the page. The browser sends selected document text and questions to the local Python process. The first indexing request downloads sentence-transformers/all-MiniLM-L6-v2. Ollama is optional for the API's extractive answers.

At http://127.0.0.1:8000/docs try POST /api/index with {"source":"training","pages":["The store closes at six.","Bring a blue receipt for reimbursement."]} and POST /api/ask with {"question":"What receipt is needed?","generate":false}. Set generate to true for Ollama. DELETE /api/index clears all rows. The frontend clears the local database before and after an indexed document query. Manual API calls share this same process. Use one tab and one worker. No authentication or tenant separation is provided. Never expose the local service publicly.

## Architecture and verification

- engine.js holds procedures, language aliases, chunking and lexical ranking. app.js contains conversation state, user interface, retrieval and deterministic tool routing. ai.js loads the two browser models.
- Server.py (filename server.py) stores normalized vectors as SQLite BLOBs in memory. NumPy scans them using a dot product. This is a small exact vector search, without a dedicated vector extension. The browser uses a separate in-memory Map.
- Run `node test.js` for 17 retrieval, chunking and language checks. Run `python test_api.py` for 6 API checks using controlled test vectors. Neither measures real-world answer accuracy or tests Ollama.
- The PDF reader uses PDF.js 4.10.38. Browser models use Transformers.js 3.5.2. Local font, icon and library notices are in dist. Model repositories are Xenova/all-MiniLM-L6-v2 and onnx-community/Qwen2.5-0.5B-Instruct.
