# BS-R1 · Personal Portfolio

One-page personal portfolio built with React and Bootstrap 5. It presents a fictional developer (Ada Lovelace) with a hero, about section, skills, projects, contact and footer. Content is static and comes from arrays of data.

## Features

- Responsive navbar that collapses on mobile
- Hero with photo, name and tagline
- Skill progress bars generated from an array
- Project cards generated with `.map()` and passed to `ProjectCard` as props
- Footer with social links and the current year calculated with JavaScript
- Optional: dark mode toggle (`data-bs-theme`) and Bootstrap Icons

## Tech stack

- React (Vite)
- Bootstrap 5 (grid, components and utilities only, no custom CSS)
- Bootstrap Icons
- pnpm

## Installation and run

```bash
pnpm install
pnpm dev
```

Production build:

```bash
pnpm build
pnpm preview
```

With npm it works the same: `npm install` and `npm run dev`.

## Component structure

```
src/
├── main.jsx              Imports Bootstrap CSS, JS bundle and icons
├── App.jsx               Holds the theme state and composes the page
└── components/
    ├── Navbar.jsx        Collapsible nav, links from an array, theme toggle button
    ├── Hero.jsx          Photo, name, tagline and call-to-action buttons
    ├── About.jsx         Short presentation text
    ├── Skills.jsx        Progress bars from a skills array
    ├── Projects.jsx      Projects array, renders the responsive grid
    ├── ProjectCard.jsx   Receives one `project` prop and renders a card
    ├── Contact.jsx       Contact text and mailto button
    └── Footer.jsx        Social links and current year
```

Data flow: `Projects` owns the array and passes each object to `ProjectCard` through the `project` prop. `App` passes `theme` and `onToggleTheme` to `Navbar`.

Layout: every section uses `container` / `row` / `col-*`. The project grid uses `col-12 col-md-6 col-lg-4` (1, 2 and 3 columns on mobile, tablet and desktop).

## Justified exception to "no custom CSS"

The progress bar width uses an inline style (`style={{ width: `${level}%` }}`), because Bootstrap has no utility class for arbitrary percentages coming from data.

## Use of AI and external resources

- The code of this project was written with the help of Claude (Anthropic), reviewed by the author.
- Images are external placeholders: portrait from [pravatar.cc](https://pravatar.cc) and project images from [picsum.photos](https://picsum.photos).
- Documentation consulted: [Bootstrap](https://getbootstrap.com/docs), [React](https://react.dev).
