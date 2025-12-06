# Portfolio Site - Amol Doifode

A professional portfolio website for a Senior Software Developer specializing in Java, Spring Boot, Microservices, and Kafka.

## Features

- **Modern Design**: Clean, professional, and subtle design with dark mode support
- **Responsive Layout**: Fully responsive across all device sizes
- **Sections**:
  - Hero section with introduction
  - About section highlighting expertise
  - Skills showcase
  - Experience timeline
  - Featured projects
  - Contact information
- **CV Download**: Download functionality for resume/CV

## Tech Stack

- **Next.js 16** - React framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Inter Font** - Professional typography
- **Nodemailer** - Email sending functionality

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun

### Installation

1. Install dependencies:
```bash
npm install
```

2. Add your CV file:
   - Place your CV file (`AmolDoifode(JavaDeveloper).pdf`) in the `public/` folder
   - The download links are already configured to work with this filename

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Update Personal Information

- Edit `components/Hero.tsx` for the main introduction
- Edit `components/About.tsx` for the about section
- Edit `components/Experience.tsx` to update work experience
- Edit `components/Projects.tsx` to showcase your projects
- Edit `components/Contact.tsx` to update contact information and social links

### Styling

The site uses Tailwind CSS with custom CSS variables defined in `app/globals.css`. You can customize:
- Colors in the `:root` CSS variables
- Fonts in `app/layout.tsx`
- Component styles in individual component files

## Build for Production

```bash
npm run build
npm start
```

## Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy with one click

## Project Structure

```
portfolio-site/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts  # API route for contact form
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main page combining all sections
│   └── globals.css     # Global styles
├── components/
│   ├── Navigation.tsx  # Navigation bar
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Skills.tsx      # Skills showcase
│   ├── Experience.tsx  # Work experience
│   ├── Projects.tsx    # Featured projects
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Footer
└── public/             # Static assets (place CV here)
```

## Contact Information

The contact section displays your contact information including email, LinkedIn, and GitHub. Update the links in `components/Contact.tsx` to point to your actual profiles.

## Notes

- Make sure to place your CV file in the `public/` folder with the exact filename: `AmolDoifode(JavaDeveloper).pdf`
- Update contact information and social media links in the Contact component
- Customize project descriptions and technologies to match your actual work
- Update social media links in the Contact component
- Configure email settings before deploying to production
