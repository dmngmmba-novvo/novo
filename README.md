# NovoEduversity

A redesigned marketing website for NovoEduversity, the Panipat counselling and study-abroad practice. It presents career architecture (NeuroGlyph-MBA), study abroad, MBBS abroad, Indian campus and online programmes, the online test series, franchise enquiries, and a callback form.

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

## Notes

Enquiry submissions are validated by `/api/enquiry` and acknowledged in the browser. They are not stored, because this project has no database or mail service yet. Visitors are asked to call or WhatsApp +91 98960 00223 for a reply.

Brand images in `public/images` come from the current NovoEduversity website.
