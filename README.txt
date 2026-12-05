Khant Kyaw Za portfolio — static site for Vercel

IMPORTANT: Put index.html, vercel.json, and the assets/ folder together at the ROOT of the GitHub repository. Do not upload only index.html, and do not leave the site nested inside another folder.

Expected repository layout:
  index.html
  vercel.json
  assets/
    iphone.jpg
    matcha.jpg
    ...

Vercel settings:
  Framework preset: Other
  Root directory: repository root
  Build command: leave empty
  Output directory: leave empty (or .)

The page uses root-based /assets/... paths so images load consistently from the deployed site root. Once the full folder is committed and pushed to GitHub, Vercel should redeploy automatically.
