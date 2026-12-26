# Fieldwise AI

[Open the live demo](https://fieldwise-ai-five.vercel.app/) · [Sample PDF](Fieldwise-Final/Sample-Visits.pdf) · [Setup guide](Fieldwise-Final/README.md)

Fieldwise helps field agents look up a procedure, check the original source and plan a follow-up visit. The demo includes nine fictional procedures in English, Hindi and Hinglish. Basic search works without an account, API key or model download.

## Try it in a minute

1. Choose **Resolve a GPS issue**. Expand **GPS mismatch** to check the source.
2. Select **Create follow-up**, review the due date and save. Open **Visit tasks** to complete or export the task.
3. Download the [sample PDF](Fieldwise-Final/Sample-Visits.pdf), attach it and ask “Which receipt is required for reimbursement?” The answer should cite page 2 and mention the blue receipt and the 48-hour deadline.

## How retrieval works

PDF.js reads each page and splits the text into passages of up to 800 characters with 85 characters of overlap. Each passage retains its page number.

| Mode | How it answers |
| --- | --- |
| Default search | Ranks handbook procedures with TF-IDF and cosine similarity, or scores file passages by weighted term overlap. Shows the matching text. |
| Hybrid search | Blends keyword scores with cosine similarity between MiniLM embeddings. |
| Retrieval-augmented generation | Gives Qwen the question and retrieved evidence. Expand the sources to verify the generated answer. |
| General chat | Uses Qwen with recent conversation context, without document grounding. |

Open **AI models** for optional on-device downloads. MiniLM is about 25 MB and Qwen is about 500 MB. Performance depends on browser support and available memory.

## Run locally

From the repository root, run these commands and open [localhost](http://127.0.0.1:8000/).

```sh
cd Fieldwise-Final
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Vercel serves the browser app from `Fieldwise-Final/dist`. The optional [Python service](Fieldwise-Final/server.py) runs locally with FastAPI, Sentence Transformers, SQLite, NumPy and Ollama. See the [setup guide](Fieldwise-Final/README.md) for dependencies and endpoints.

## Tests and limits

Run `node test.js` and, after installing Python dependencies, `python test_api.py` inside `Fieldwise-Final`. The API checks use fixture vectors. They do not measure real-world answer accuracy.

The hosted demo keeps documents, tasks and chats in tab memory until refresh. Weather lookups send a city and coordinates to Open-Meteo. Scanned PDFs require OCR first. Task creation requires review and saves only in the current tab.
