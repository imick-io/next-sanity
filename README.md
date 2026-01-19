# Next.js + Sanity CMS Starter

A modern full-stack boilerplate combining Next.js and Sanity CMS with a dynamic page builder architecture.

## Features

- Dynamic page builder with modular block system
- 70+ pre-built component blocks
- Contact form with Resend integration
- Dynamic navigation system
- Site-wide settings management
- OG image generator
- Fully integrated Sanity TypeGen for type safety
- Automated development workflow for GROQ queries, schemas, types and components

![Screenshot of Sanity Studio using Presentation Tool to do Visual Editing](https://cdn.sanity.io/images/a03xrv11/sanityblocks/a9bf6332120dbf94711d59f0379fb211ea124acb-1174x759.webp)

[![Next.js][next-js]][next-js-url] [![Sanity][sanity]][sanity-url] [![React][react]][react-url] [![Typescript][typescript]][typescript-url] [![Tailwind][tailwind]][tailwind-url] [![Shadcn][shadcn]][shadcn-url]

## Getting Started

### Prerequisites

This project uses pnpm as package manager. Install pnpm globally:

```bash
npm install -g pnpm
```

### Installation

#### 1. Install Sanity CLI globally

```bash
pnpm install --global sanity@latest
```

#### 2. Clone the repository

```bash
git clone <your-repository-url>
cd <your-project-folder>
```

#### 3. Install dependencies

```bash
pnpm install
```

This will install dependencies for both `/frontend` and `/studio` workspaces.

#### 4. Set up Sanity project

1. Login to Sanity CLI:
   ```bash
   sanity login
   ```

2. Navigate to [Sanity](https://www.sanity.io/manage) and create a new project

3. Configure API settings:
   - Add CORS origin `http://localhost:3000`
   - Create an API token with read access (Viewer)

4. Environment setup:
   - Copy `.env.example` to `.env.local` in both `/frontend` and `/studio` folders
   - Add your Sanity project ID as `NEXT_PUBLIC_SANITY_PROJECT_ID` (frontend) and `SANITY_STUDIO_PROJECT_ID` (studio)
   - Add your API token as `SANITY_API_READ_TOKEN` (frontend)

#### 5. Configure Resend (Optional)

To enable the contact form:

1. Create a [Resend account](https://resend.com/signup)
2. Generate an [API key](https://resend.com/api-keys)
3. Add your domain to [domains](https://resend.com/domains)
4. Set the following in `/frontend/.env.local`:
   - `RESEND_API_KEY`
   - `RESEND_TO_EMAIL`
   - `RESEND_FROM_EMAIL`

#### 6. Start development servers

```bash
pnpm dev
```

- Next.js app: [http://localhost:3000](http://localhost:3000)
- Sanity Studio: [http://localhost:3333](http://localhost:3333)

## Content Management

### Import Sample Data (Optional)

To populate your studio with sample content:

```bash
cd studio
sanity dataset import sample-data.tar.gz production --replace
```

⚠️ **Warning**: The `--replace` flag will replace all existing data in the dataset.

### Creating Content

The schema includes the following document types:
- Author
- Category
- FAQ
- Page
- Post
- Testimonial
- Contact
- Settings

1. Open the Studio at [http://localhost:3333](http://localhost:3333)
2. Click "+ Create" and select a document type
3. Create and publish your content
4. View your content at [http://localhost:3000](http://localhost:3000)

### Extending the Schema

Schema files are located in `studio/schemas/`. You can [add more document types](https://www.sanity.io/docs/schema-types) by creating new schema files following the existing patterns.

## Type Generation

Generate TypeScript types from your Sanity schema:

```bash
pnpm typegen
```

This creates:
- `studio/schema.json` - Schema definition
- `frontend/sanity.types.ts` - TypeScript types

Run this command after making schema changes or creating new document types.

## Deployment

### Deploy Next.js Frontend

1. Create a GitHub repository and push your code
2. Create a [new Vercel project](https://vercel.com/new)
3. Import your repository (set root directory to `/frontend`)
4. Add environment variables from `.env.local`
5. Deploy

### Deploy Sanity Studio

1. Create another [Vercel project](https://vercel.com/new)
2. Import the same repository (set root directory to `/studio`)
3. Add environment variables from `.env.local`
4. Deploy

### Configure CORS

Add your deployed domains to CORS Origins in your Sanity project settings:
- Frontend: `https://yourwebsite.com`
- Studio: `https://studio.yourwebsite.com`

### Invite Collaborators

Invite team members via [Sanity Manage](https://www.sanity.io/manage) → Select Project → "Invite project members"

## Workspace Commands

### Installing Packages

**Frontend:**
```bash
pnpm i -w <package-name> --filter frontend
```

**Studio:**
```bash
pnpm i -w <package-name> --filter studio
```

**Root:**
```bash
pnpm i -w <package-name>
```

### Updating Dependencies

**All workspaces:**
```bash
pnpm up --latest --recursive
```

**Specific workspace:**
```bash
pnpm up --latest --filter frontend
pnpm up --latest --filter studio
```

## Environment Variables

### Frontend (`/frontend/.env.local`)

- `NEXT_PUBLIC_SITE_URL` - Your website URL (e.g., `https://yourwebsite.com`) without trailing slash
- `NEXT_PUBLIC_SITE_ENV` - Environment type (`development`/`production`). Set to `development` for staging to prevent search engine indexing
- `NEXT_PUBLIC_STUDIO_URL` - Your Sanity Studio URL (e.g., `https://studio.yourwebsite.com`) without trailing slash
- `NEXT_PUBLIC_SANITY_API_VERSION` - Sanity API version in YYYY-MM-DD format
- `NEXT_PUBLIC_SANITY_PROJECT_ID` - Your Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` - Your Sanity dataset name (e.g., `production`)
- `SANITY_API_READ_TOKEN` - Sanity read token for data fetching
- `RESEND_API_KEY` - Resend API key for contact form
- `RESEND_TO_EMAIL` - Email address to receive form submissions
- `RESEND_FROM_EMAIL` - Email address to send form submissions from

### Studio (`/studio/.env.local`)

- `SANITY_STUDIO_PROJECT_ID` - Your Sanity project ID
- `SANITY_STUDIO_DATASET` - Your Sanity dataset name

## Tech Stack

[react-url]: https://reactjs.org/
[next-js-url]: https://nextjs.org/
[typescript-url]: https://www.typescriptlang.org/
[tailwind-url]: https://tailwindcss.com/
[shadcn-url]: https://ui.shadcn.com/
[sanity-url]: https://www.sanity.io/
[react]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[next-js]: https://img.shields.io/badge/Next.js-20232A?style=for-the-badge&logo=Next.js
[typescript]: https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white
[tailwind]: https://img.shields.io/badge/Tailwind_CSS-20232A?style=for-the-badge&logo=tailwindcss&logoColor=319795
[shadcn]: https://img.shields.io/badge/shadcn/ui-20232A?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBjbGFzcz0iaC02IHctNiI+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIGZpbGw9Im5vbmUiPjwvcmVjdD48bGluZSB4MT0iMjA4IiB5MT0iMTI4IiB4Mj0iMTI4IiB5Mj0iMjA4IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMzIiPjwvbGluZT48bGluZSB4MT0iMTkyIiB5MT0iNDAiIHgyPSI0MCIgeTI9IjE5MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjMyIj48L2xpbmU+PC9zdmc+&logoColor=ffffff
[sanity]: https://img.shields.io/badge/Sanity-20232A?style=for-the-badge&logo=sanity&logoColor=F97316