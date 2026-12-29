<div align="center">

# getHired

A full-stack job portal connecting candidates and recruiters, built with React, Clerk and Supabase.

[**Live Demo**](https://gethired-seven.vercel.app) &nbsp;•&nbsp; [Features](#features) &nbsp;•&nbsp; [Tech Stack](#tech-stack) &nbsp;•&nbsp; [Setup](#getting-started)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Clerk](https://img.shields.io/badge/Clerk-6C47FF?style=flat-square&logo=clerk&logoColor=white)

</div>

<!-- Add screenshots to a /screenshots folder, then remove these comment markers
<p align="center">
  <img src="screenshots/dark.png" width="49%" alt="getHired in dark mode" />
  <img src="screenshots/light.png" width="49%" alt="getHired in light mode" />
</p>
-->

---

## Features

| Candidates | Recruiters |
| --- | --- |
| Search jobs by title | Post jobs with a Markdown editor |
| Filter by location and company | Add new companies |
| Save and unsave jobs | Open or close hiring |
| Apply with a resume | Review applications and resumes |
| Track application status | Update application status |
| View detailed job descriptions | Delete your own job listings |

**Also included:** Clerk sign-in, role-based onboarding, light and dark themes, a responsive layout, and loading and empty states.

## Tech Stack

| Layer | Tools |
| --- | --- |
| Frontend | React, Vite, React Router |
| UI | Tailwind CSS, shadcn/ui, Lucide Icons |
| Forms | React Hook Form, Zod |
| Authentication | Clerk |
| Database | Supabase (PostgreSQL) |
| Deployment | Vercel |

## How It Works

```mermaid
flowchart LR
    A([Sign in]) --> B{Choose role}
    B -->|Candidate| C[Browse jobs] --> D[Save or apply] --> E[Track status]
    B -->|Recruiter| F[Post a job] --> G[Review applications] --> H[Update status]
```

## Getting Started

### Prerequisites

- Node.js and npm
- A [Clerk](https://clerk.com) application
- A [Supabase](https://supabase.com) project with the required tables and policies

### Installation

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Run Locally

```bash
npm run dev
```

## Project Structure

```text
src/
├── api/          # Supabase queries
├── components/   # Reusable UI (job cards, drawers, header)
├── data/         # Company logos list and FAQs
└── hooks/        # Custom hooks such as useFetch
```

## Contributing

Contributions are welcome. Fork the repository, create a branch and open a pull request.