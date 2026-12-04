# UtkarshOS: Utkarsh Waghmare's portfolio

A portfolio styled as an operating system: a boot screen, draggable windows, a dock, a terminal and apps.
It's a static site in plain HTML, CSS and JS, with no build step.

- `index.html`: **UtkarshOS** (the main site)
- `classic.html`: a normal scrolling website for recruiters in a hurry (linked from the OS menu and the Welcome window)

## Run locally
```
npx serve .
```
Opening `index.html` directly also works, but the resume preview needs a local server.

## Where to edit
| What | File |
|---|---|
| Projects and skills (both versions) | `js/data.js` |
| OS apps, incidents, trash, boot text, terminal commands | `js/os.js` |
| OS look (wallpapers, windows, dock) | `css/os.css` |
| Contact form → Google Form | `js/contact.js` (setup steps are at the top of the file) |
| Classic site text and style | `classic.html`, `css/style.css` |

## Assets (`assets/`)
- `utkarsh.webp` / `utkarsh.jpg`: portrait
- `og-image.png`: 1200×630 link-preview image
- `Utkarsh_Waghmare_Resume.pdf`: **replace it with a version without your phone number before you deploy**
- Optional: `projects/*.png` screenshots. Set each project's `image` field in `js/data.js`.

## Before deploying
1. Fill in `GOOGLE_FORM` in `js/contact.js`.
2. Replace `SITE_URL` in the `<head>` of both HTML files with your domain.
3. Don't upload `Photo.png` or the original resume from the project root.
