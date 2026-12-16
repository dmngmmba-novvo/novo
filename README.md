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

In Vercel, choose **Add New → Project**, import that GitHub repository, and deploy. Vercel detects Next.js. No environment variables are required. The project asks for Node.js 22, which Vercel provides.

After that first import, every push to the repository’s main branch updates the live site.

## Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run start` serves the production build
- `npm run lint` runs ESLint

## Contact

- Phone and WhatsApp: +91 99964 75223
- Email: novvoeduversity@gmail.com

## Notes

Enquiry submissions are validated by `/api/enquiry` and acknowledged in the browser. They are not stored, because this project has no database or mail service yet. Visitors are asked to call or WhatsApp +91 99964 75223 for a reply.

University names shown on country pages come from the names supplied for this site. Where fewer than five names were available, the page shows the names on hand and a counsellor confirms the rest.

Brand images in `public/images` come from the current NovvoEduversity website. Country flags are stored locally in `public/images/flags`.
