# Liquid Ingenuity

![App Preview](https://imgix.cosmicjs.com/8052d400-8198-11f1-90a0-bb34f9b6dfc3-autopilot-photo-1581092160607-ee22621dd758-1784262741258.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive brand marketing website for **Liquid Ingenuity** — presenting industry-leading dewatering solutions, real-world case studies, rental equipment, and an integrated quote request system. Built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🏠 **Dynamic Homepage** — Hero section, featured solutions, case study highlights, and calls to action driven entirely by Cosmic content
- 🛠️ **Solutions Showcase** — Full dewatering solution pages with benefits, overviews, and industry tags
- 📊 **Case Studies** — Detailed client success stories with challenge/solution/results breakdowns
- 🚜 **Equipment Rental Catalog** — Browse rental equipment with specs, galleries, daily/weekly rates, and availability
- 📩 **Quote Request Form** — Fully functional form that saves submissions directly to your Cosmic bucket
- 📱 **Fully Responsive** — Beautiful modern design that works across all devices
- ⚡ **Server-Side Rendering** — Fast page loads with Next.js App Router and Server Components

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a59afddbac0261361d65417&clone_repository=6a59b13cbac0261361d654a5)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Brand marketing website for presenting Liquid Inguenity, dewaterring solutions, case studies, equipents they offer for renting, Quote form"

### Code Generation Prompt

> Brand marketing website for presenting Liquid Inguenity, dewaterring solutions, case studies, equipents they offer for renting, Quote form

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) — App Router with Server Components
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing the required object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Cosmic SDK Examples

Fetching solutions:

```typescript
import { cosmic } from '@/lib/cosmic'

const response = await cosmic.objects
  .find({ type: 'solutions' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const solutions = response.objects
```

Creating a quote request:

```typescript
await cosmic.objects.insertOne({
  type: 'quote-requests',
  title: `Quote from ${fullName}`,
  metadata: {
    full_name: fullName,
    company: company,
    email: email,
    project_details: details,
    status: 'New',
  },
})
```

## Cosmic CMS Integration

This app uses the following object types from your Cosmic bucket:

- **pages** — Homepage hero and body content
- **solutions** — Dewatering solutions
- **case-studies** — Client success stories
- **equipment** — Rental equipment catalog
- **quote-requests** — Form submissions (write access)

All content is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs) with the `depth` parameter to resolve connected objects.

## Deployment Options

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project in [Vercel](https://vercel.com)
3. Add the environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Connect your repository to [Netlify](https://netlify.com)
2. Set the build command to `bun run build`
3. Add environment variables in the site settings
4. Deploy

<!-- README_END -->