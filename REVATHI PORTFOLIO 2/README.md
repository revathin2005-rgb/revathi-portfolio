# Revathi N - Portfolio

React + Vite.

## Run
    npm install
    npm run dev

## Update
| What | Where |
|---|---|
| Text, links, skills, education | `src/data/profile.js` |
| New project | add a block to `projects` in `src/data/profile.js` |
| Photo | `src/assets/photo.jpg` |
| Resume | `src/assets/resume.pdf` |
| Colours | top of `src/styles.css` |

## Deploy on Vercel
1. Push this folder to a new GitHub repository.
2. In Vercel choose Add New > Project and import it (Vite is detected automatically).
3. Deploy.

## Turn on the contact form (one time)
The form uses FormSubmit. On the deployed site, send one test message.
FormSubmit emails an activation link to your address. Click it (check spam),
then send another test. Until then the form correctly shows "not sent".
