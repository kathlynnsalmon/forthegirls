# For the Girls · Good News of Great Joy landing page

This folder is a single page where anyone can download the guide and sign up for each new week.

## Go live today (GitHub Pages, free)
1. On github.com, create a new public repository (e.g. `for-the-girls`).
2. Click **Add file > Upload files** and drag in everything in this folder (`index.html`, `assets`, `downloads`). Commit.
3. Go to **Settings > Pages**. Under "Build and deployment," pick **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. In a minute or two your link appears at the top of that page: `https://<your-username>.github.io/for-the-girls/`. Share that link.

The download buttons work right away, even before the signup is connected.

## Connect the signup (Kit, free)
1. Make a free account at kit.com.
2. **Subscribers > Custom fields**: add `phone`, `wants_guide`, `wants_kids`.
3. **Grow > Landing Pages & Forms > Create new > Form**, then **Publish > HTML**. Copy the number in `https://app.kit.com/forms/XXXXXXX/subscriptions`.
4. In `assets/js/site.js`, paste it into `kitFormId: ""` and upload that file again.

## Every Monday
1. Upload that week's two PDFs into the `downloads` folder, named like the others:
   `Good-News-of-Great-Joy_Week-2.pdf` and `Good-News-of-Great-Joy_Kids_Week-2.pdf`.
2. In `assets/js/site.js`, find `DOWNLOADS` and change that week's `ready: false` to `ready: true`. Upload the file.
3. In Kit, send a broadcast to your list with the link to the page.

## Later: the full site
When the full For the Girls site is ready, upload it to the same repo and this page becomes good-news-of-great-joy.html. Your link and your Kit list stay the same.
