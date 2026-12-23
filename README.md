# FindYourNaat

A mobile-responsive, glassmorphism-style Islamic kalaam discovery website starter.

## Included
- Responsive mobile and desktop layout (does not disable browser zoom/accessibility controls).
- Animated transition from the Durood Shareef hero panel to the search panel.
- Category dropdown: All, Naat, Hamd, Manqabat, Seharh Bar, Kalam, Salam, Qaseeda, Munajaat and Others.
- Trending kalaam cards, sample lyrics dialog, local favourites.
- Hindi, Urdu and Roman Urdu language selector.
- Dark and light themes.
- Legal and policy pages in `/policies` (review and complete all placeholders before public launch).

## Deploy on Render
Create a **Static Site** connected to this GitHub repository:
- Build command: leave blank
- Publish directory: `.`
- Root directory: leave blank if `index.html` is in repository root

No Supabase environment variables are used by this starter yet. The current entries are sample data in `src/app.js`; Supabase integration must be implemented before adding Supabase keys.

## Important before launch
- Replace sample kalaam with content you own or have permission to publish.
- Review legal pages with a qualified Indian lawyer and complete contact/owner details.
- Add a real grievance contact and a secure, tested content moderation/takedown workflow before accepting public submissions.
- Never expose a Supabase service-role/secret key in browser code or GitHub.
