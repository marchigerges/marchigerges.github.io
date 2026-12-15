# Men in Motion: website redesign (first draft)

Next.js 16 + TypeScript + Tailwind v4, static export (`out/`), works on GitHub Pages or any static host.

```
npm install
npm run dev                                        # local
NEXT_PUBLIC_SHOW_PLACEHOLDERS=true npm run build   # preview build with labelled photo/testimonial slots
```

All business content lives in `src/content/site.ts`. Config is in `.env.example` (Calendly URL, form endpoint, site URL, base path).

## Before launch: content to supply and verify
The live site could not be accessed during this draft, so nothing was copied from it.
- [ ] Testimonials: paste verbatim into `testimonials` (results sections stay hidden until then)
- [ ] Photos: hero, founder, coaching, consultation, client shots (slots listed in `images`)
- [ ] Phone, email, location, social links (`contact`, `social`)
- [ ] Confirm qualification wording and "5 years" experience
- [ ] Dawit's own story for the About page (`founder.story`)
- [ ] Confirm consultation is free, run by Dawit, and the six-step process wording
- [ ] Vector (SVG) logo; current logo is traced from a 500px PNG
- [ ] Booking: set `NEXT_PUBLIC_CALENDLY_URL` and/or `NEXT_PUBLIC_FORM_ENDPOINT` (e.g. Formspree). Without them, the form validates but says it's not connected. It never fakes a booking.
