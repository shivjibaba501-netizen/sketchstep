# SketchStep AI

A mobile-friendly drawing tutor. Upload a reference image and get an image-specific, beginner-friendly drawing plan with 7–10 ordered steps.

## What works
- Image upload with preview (PNG, JPG, WEBP)
- Beginner / Intermediate / Advanced levels
- Drawing medium and difficulty notes
- AI analysis through the OpenAI Responses API
- Step-by-step navigation and completion checkboxes
- Print / save tutorial
- Installable PWA shell

## Important
The app needs an OpenAI API key to generate image-specific lessons. API usage may incur charges. Ask a parent/guardian to help review and approve any API account or billing setup. Never put the API key in `index.html` or any browser code.

## Deploy with Vercel
1. Upload the contents of this folder to a GitHub repository.
2. In Vercel, import that repository as a project.
3. In the Vercel project settings, open **Environment Variables**.
4. Add `OPENAI_API_KEY` with your API key as the value. Keep it private.
5. Optionally add `OPENAI_MODEL` if your account uses a different vision-capable model. The default is `gpt-6.2-astra`.
6. Redeploy the project.
7. Open the deployed URL on Android. In Chrome, use **⋮ → Add to Home screen**.

## Run locally
This project uses a Vercel serverless function (`/api/generate`), so use the Vercel CLI rather than opening `index.html` directly:
```bash
npm install -g vercel
vercel dev
```
Set `OPENAI_API_KEY` in your local environment before starting the dev server.

## Project files
- `index.html` — app interface and upload/tutorial interaction
- `api/generate.js` — secure server-side image analysis endpoint
- `manifest.webmanifest` — installable app metadata
- `sw.js` — basic offline caching for the app shell

## Notes
- Images are resized in the browser to a maximum 1600 px edge and JPEG-compressed before upload. The server also enforces a request-size limit.
- This first version returns written drawing steps, not generated step-by-step picture panels. A future version can add generated visual demonstrations for each stage.
