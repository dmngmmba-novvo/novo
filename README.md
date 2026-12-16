# NovvoEduversity

A study-abroad and admissions website for NovvoEduversity. It presents country banners, university lists, services, online IELTS preparation, testimonials, and an enquiry form.

## Run locally

```bash
npm install
npm run dev -- --hostname 127.0.0.1 --port 43147
```

Open [http://127.0.0.1:43147](http://127.0.0.1:43147).

## Put it on Vercel

Upload or push this folder to a new GitHub repository. Do not include `node_modules` or `.next`. Keep `package.json`, `package-lock.json`, `next.config.ts`, `src`, and `public`.

In Vercel, choose **Add New → Project**, import that GitHub repository, and deploy. Vercel detects Next.js. The project asks for Node.js 22, which Vercel provides.

To deliver enquiry forms straight into novvoeduversity@gmail.com, add `GMAIL_APP_PASSWORD` in the Vercel project’s environment variables. Create that password in the Google account for novvoeduversity@gmail.com under Security → 2-Step Verification → App passwords, and choose Mail. Without it, the form still opens a message addressed to that inbox for the visitor to send.

After that first import, every push to the repository’s main branch updates the live site.

## Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run start` serves the production build
- `npm run lint` runs ESLint

## Contact

- Phone and WhatsApp: +91 98964 75223
- Email: novvoeduversity@gmail.com

## Notes

Enquiry submissions are validated by `/api/enquiry` and emailed to novvoeduversity@gmail.com when `GMAIL_APP_PASSWORD` is set. They are not stored in a database. Visitors can also call or WhatsApp +91 98964 75223.

University names shown on country pages come from the names supplied for this site. Where fewer than five names were available, the page shows the names on hand and a counsellor confirms the rest.

Brand images in `public/images` come from the current NovvoEduversity website. Country flags are stored locally in `public/images/flags`.
