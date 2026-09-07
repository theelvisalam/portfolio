# Portfolio

Personal portfolio site — live at [portfolio-elvisalam.vercel.app](https://portfolio-elvisalam.vercel.app).

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- Deployed on **Vercel**

## Features

- Contact info with click-to-copy for email and phone
- Resume viewer — opens as an in-page modal (embedded PDF) instead of a separate download
- Project showcase built from a reusable `ProjectCard` component

## Project Structure

```
app/
  page.tsx           # Main page — header, contact links, project grid
components/
  ProjectCard.tsx    # Reusable card for displaying a project (title, description, tags, link)
public/
  resume.pdf         # Resume, rendered in the modal viewer
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it locally. The page hot-reloads as you edit `app/page.tsx` or any component.

## Adding a Project

Projects are rendered via the `ProjectCard` component. To add one, render it with the relevant props:

```tsx
<ProjectCard
  title="Project Name"
  description="Short description of what it does."
  tags={["Tech", "Stack", "Tags"]}
  link="https://github.com/theelvisalam/project-repo"
/>
```

## Status

Actively being built out — more projects and polish to come.
