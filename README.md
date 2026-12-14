# DS Sprint — CSE201 MCQ Practice

A responsive React + Vite quiz website built from the uploaded Data Structures MCQ PDF.

## What's included
- 150 questions across all 5 units
- Practice mode with instant feedback
- Test mode where answers are checked when you choose
- Unit filters, shuffle, wrong-answer revision, and question navigator
- Progress saved in the browser on the device being used

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL shown by Vite.

## Deploy and get a shareable Vercel URL
1. Create a GitHub repository and upload the contents of this folder.
2. Sign in to https://vercel.com/ and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the defaults: Framework **Vite**, Build Command `npm run build`, Output Directory `dist`.
5. Click **Deploy**. Vercel will give you a public URL you can share.

You can also deploy with the Vercel CLI:

```bash
npm install
npm run build
npx vercel
```

## Notes
- The app is static and does not need a database or API key.
- Attempt history is stored in local browser storage, so it does not sync between devices or between different people.
- The answer key follows the bolded choices in the supplied PDF. A few split/unclear OCR entries were reconstructed from the visible PDF question layout.
