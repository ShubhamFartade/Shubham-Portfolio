# Shubham Fartade — Java Full Stack Developer Portfolio

A responsive static portfolio built with HTML, CSS, vanilla JavaScript, Bootstrap 5, Font Awesome, and Google Fonts.

## Run locally

1. Open the `portfolio` folder in Visual Studio Code.
2. Install/enable the **Live Server** extension if needed.
3. Right-click `index.html` and choose **Open with Live Server**.

The site uses CDN links for Bootstrap, Font Awesome, and Google Fonts, so those resources need an internet connection.

## Personalization

- **Profile picture:** the hero currently uses `assets/shubhu-image.jpeg`. Replace that file or update the image `src` in `index.html` to use another portrait. The hero image is styled to fit a portrait crop.
- **Resume:** the navigation, hero, and About buttons download `assets/Shubham_Fartade_Java_Full_Stack_Resume.pdf`. Keep that filename or update all three `href` values in `index.html` if you rename it.
- **Project repository links:** search `index.html` for `?tab=repositories` and replace each project card's `href` with the correct repository URL when you have it. The current links open your GitHub repositories page and are explicitly marked as placeholders.
- **Personal details and content:** edit the text and contact links in `index.html`. The contact form recipient and WhatsApp text are in `js/script.js` and `index.html`, respectively.
- **Project screenshots:** replace `assets/images/ai-mock-interview.svg` and `assets/images/hospital-management.svg` with screenshots, then update the corresponding image paths in `index.html`.
- **Colors and styling:** adjust the CSS custom properties at the top of `css/style.css`.

The contact form uses `mailto:` to prepare an email in the visitor's default mail application; it does not send a message through a server. WhatsApp opens a prefilled message for the visitor to review and send.

## Files

- `index.html` — portfolio content and page structure
- `css/style.css` — responsive visual design and animations
- `js/script.js` — typing effect, navigation state, reveal effects, year, and contact form
- `assets/` — image placeholders and favicon
- `404.html` — static not-found page for hosting providers that support custom 404 pages
