# Recallwise — PDF Quiz & Active Recall (UI starter)

A responsive React + TypeScript starter for a PDF-based study and revision app.

## Included in this first UI build
- Responsive dashboard inspired by the supplied lime / deep-teal references.
- Three always-visible study categories: General Awareness, Financial Awareness, Computer Knowledge.
- PDF upload and in-browser text extraction using PDF.js.
- Quiz setup controls for question count and difficulty.
- Five-option MCQ interface with answer feedback and explanations.
- Results, local quiz history, and a first-pass active-recall review screen.
- Quiz history is stored in browser localStorage.

## Run locally

```bash
npm install
npm run dev
```

## Important implementation note
This is the first frontend prototype. PDF text extraction works in the browser, but AI question generation is not connected yet. The current quiz uses clearly identified sample questions so the UI flow can be tested without an API key. The next backend step is to send extracted PDF text, selected category, count, and difficulty to a server-side LLM endpoint and require five options plus a source page reference and explanation for every answer. Do not put an API key in frontend code.

## Next engineering steps
1. Add a Node/Express API endpoint for grounded question generation.
2. Chunk PDF text and retain page metadata for source citations.
3. Validate exactly five distinct options and one correct answer per MCQ.
4. Persist PDFs, quiz attempts, and review scheduling in a database.
5. Implement adaptive spaced repetition (missed / uncertain questions due sooner).
6. Add scanned-PDF OCR and file-size / page limits.
