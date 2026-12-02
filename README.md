# IELS – International English Language School (website)

Frontend-only site: HTML, CSS and vanilla JavaScript. No build step.

## Run
Open `index.html` in a browser (internet needed for Google Fonts and Font Awesome).

## Edit your content
- **School text, contact details, map:** `index.html` (search "Your school address here", `+855 00 000 000`, `info@iels.example`).
- **Courses, computer/AI topics, facilities, student life, teachers, achievements, stats, social names:** arrays at the top of `js/main.js`.
- **Slideshow photos:** `HERO_SLIDES` and `GALLERY_SLIDES` in `js/slideshow.js`; **gallery photos:** `GALLERY` in `js/gallery.js`. Slideshow speed: `delay` (milliseconds).
- **Social links:** replace each `href="#"` (they open in new tabs).
- **Google Maps:** open `js/main.js`, find `const MAP` at the top. Type your school name/address in `query`, or (exact pin) in Google Maps choose Share > Embed a map and paste only the `src="..."` link into `embedUrl`.
- **Logo:** save your logo as `assets/icons/logo.png`. It shows in the top bar, footer, loading screen and browser tab. To hide the school name next to it, delete the `<span class="logo-txt">` part in `index.html`.
- **Owner and school details:** the yellow `[brackets]` in `index.html` (About and Teachers sections) are placeholders: replace them with real information.
- **Colours:** variables at the top of `css/style.css`.

## Photos
Until real photos exist, each image shows a blue gradient with an icon. Add a `.jpg` with the same file name to the matching `assets/images/` folder (for example `assets/images/school/building.jpg`, `assets/images/teachers/owner.jpg`) and it appears automatically.

## Notes
- The contact form is a demo. It validates input and shows a success message but sends nothing. Use a backend or form service to receive messages.
- Teacher names, achievements, numbers and AI topics are samples. Add only verified information; do not claim AI courses or certificates IELS does not offer.
