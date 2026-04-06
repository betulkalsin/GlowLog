# GlowLog - Beauty Blog & Portfolio

A full-stack personal beauty blog and portfolio website built with vanilla HTML/CSS/JS, Node.js (Express), and PostgreSQL.

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+) — no frameworks
- **Backend:** Node.js with Express.js
- **Database:** PostgreSQL 15
- **Infrastructure:** Docker & Docker Compose

## Getting Started

### Prerequisites

- [Docker](https://www.docker.com/) and Docker Compose installed

### Run the Project

1. Clone the repository
2. Start all services:

```bash
docker-compose up --build
```

3. Open your browser and visit: **http://localhost:3000**

The database is automatically created and seeded with sample data on first run.

### Environment Variables

The `.env` file contains:

```
POSTGRES_USER=glowlog
POSTGRES_PASSWORD=glowlog123
POSTGRES_DB=glowlog
DATABASE_URL=postgresql://glowlog:glowlog123@postgres:5432/glowlog
```

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Hero section, latest posts, about me |
| Blog | `/blog.html` | All posts with category filter and search |
| Post | `/post.html?id=X` | Single post full detail view |
| Portfolio | `/portfolio.html` | Gallery with lightbox and scroll animations |
| Contact | `/contact.html` | Contact form with validation |
| Admin | `/admin.html` | Manage posts, portfolio items, and view messages |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | List all posts |
| GET | `/api/posts/:id` | Get single post |
| POST | `/api/posts` | Create new post |
| PUT | `/api/posts/:id` | Update post |
| DELETE | `/api/posts/:id` | Delete post |
| GET | `/api/portfolio` | List portfolio items |
| POST | `/api/portfolio` | Add portfolio item |
| DELETE | `/api/portfolio/:id` | Delete portfolio item |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact` | List all messages (admin) |

## Features

- Responsive mobile-first design
- Category filtering with localStorage persistence
- Real-time search
- Toast notification system
- Lightbox gallery with keyboard support
- Scroll animations via Intersection Observer
- Skeleton loading states
- Full CRUD admin panel

## Screenshots

*Screenshots will be added here.*
