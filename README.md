# A Little World of Anuradha ❤️

## Run in VS Code
1. Install Node.js (20 or newer) from nodejs.org.
2. Unzip, then in VS Code: File > Open Folder > anuradha-birthday.
3. Terminal > New Terminal:

       npm install
       npm run dev

4. Open http://localhost:3000

## Personalise
- All text: `data/birthdayData.ts`
- Photos: copy into `public/images/` as photo1.jpg ... photo6.jpg. Names are case-sensitive on Vercel. Convert iPhone HEIC to JPG.
- Music: put your own MP3 at `public/music/our-song.mp3` and restart the dev server.

## Deploy to Vercel
Run `npm run build` first. Then run `npx vercel`, log in, accept the defaults, and finally run `npx vercel --prod`.
(Or push to GitHub and import the repo at vercel.com/new.)
Anyone with the link can see the site and photos, so share it only with her.
