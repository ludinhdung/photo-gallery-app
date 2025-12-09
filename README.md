# Photo Gallery App

A modern photo gallery application built with Next.js that allows users to upload images and add comments. The app features a clean, responsive UI and real-time updates.

## Features

- 📸 **Image Upload** - Upload images with support for JPG, JPEG, PNG, WebP, and SVG formats
- 💬 **Comments** - Add comments to any image
- 🎨 **Modern UI** - Built with Ant Design components and Tailwind CSS
- 🗄️ **Database** - PostgreSQL database with Prisma ORM

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **UI Library**: Ant Design


## Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm, yarn, pnpm, or bun

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd photo-gallery-app
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/photo_gallery?schema=public"
```

Replace the connection string with your PostgreSQL database credentials.

### 4. Set up the database

Run Prisma migrations to create the database schema:

```bash
npx prisma migrate dev
```

(Optional) Seed the database with sample data:

```bash
npm run seed
```

### 5. Run the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
photo-gallery-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── images/      # Image API endpoints
│   │   │   └── comments/    # Comment API endpoints
│   │   ├── page.tsx         # Main page
│   │   └── layout.tsx       # Root layout
│   ├── components/
│   │   ├── ImageGallery.tsx # Gallery component
│   │   ├── ImageUpload.tsx   # Upload component
│   │   └── CommentForm.tsx  # Comment form component
│   └── lib/
│       └── prisma.ts        # Prisma client
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Database seed script
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run seed` - Seed the database with sample data

## API Endpoints

- `GET /api/images` - Fetch all images with comments
- `POST /api/images` - Upload a new image
- `POST /api/comments` - Add a comment to an image
- `GET /api/health` - Health check endpoint



