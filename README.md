# NovvoEduversity

A study-abroad and admissions website for NovvoEduversity. It presents country banners, university lists, services, online IELTS preparation, testimonials, and an enquiry form.

## Run locally

```bash
npm install
npm run dev -- --hostname 127.0.0.1 --port 43147
```

Open [http://127.0.0.1:43147](http://127.0.0.1:43147).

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
