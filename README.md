# Learn-Next.js-15 with Typescript
Next.js 15 is a full-stack React framework built on top of React 19. It gives you everything you need to build production-ready web applications — server-side rendering, static site generation, API routes, file-based routing, and more — all out of the box.

# 📦 Next.js 15 — Complete Concepts Guide

> A comprehensive reference covering all core and advanced concepts of Next.js 15 with examples, explanations, and best practices.

---

## 📚 Table of Contents

1. [What is Next.js 15?](#1-what-is-nextjs-15)
2. [Project Setup](#2-project-setup)
3. [Folder Structure](#3-folder-structure)
4. [App Router](#4-app-router)
5. [Routing](#5-routing)
6. [Layouts & Templates](#6-layouts--templates)
7. [Server Components vs Client Components](#7-server-components-vs-client-components)
8. [Data Fetching](#8-data-fetching)
9. [Server Actions](#9-server-actions)
10. [Caching](#10-caching)
11. [Rendering Strategies](#11-rendering-strategies)
12. [Route Handlers (API Routes)](#12-route-handlers-api-routes)
13. [Middleware](#13-middleware)
14. [Metadata & SEO](#14-metadata--seo)
15. [Image Optimization](#15-image-optimization)
16. [Font Optimization](#16-font-optimization)
17. [Styling](#17-styling)
18. [Error Handling](#18-error-handling)
19. [Loading UI & Streaming](#19-loading-ui--streaming)
20. [Parallel & Intercepting Routes](#20-parallel--intercepting-routes)
21. [Environment Variables](#21-environment-variables)
22. [Turbopack](#22-turbopack)
23. [Deployment](#23-deployment)

---

# Topics will be covered in Next Js 

- Intro & demo
- Installing Next.js project and folder structure
- page.tsx file
- Server and client component
- Nested routes
- Dynamic routes
- Layout component
- Catch all routes and optional catch all route
- useRouter, usePathname, useSearchParams
- Not found component
- Loading component
- Error boundary and error component
- Route groups
- Metadata and generateMetadata
- Data fetching in server component
- Data fetching using use hook
- Caching
- Data fetching using useEffect
- Data fetching using swr hook
- Data fetching using react query
- Blog project
- Asset management project


## 1. What is Next.js 15?

Next.js 15 is a full-stack React framework built on top of React 19. It gives you everything you need to build production-ready web applications — server-side rendering, static site generation, API routes, file-based routing, and more — all out of the box.

**Key highlights of Next.js 15:**

- React 19 support
- Turbopack (opt-in, significantly faster dev builds)
- Stable `after()` API for post-response tasks
- Async `params` and `searchParams` in pages and layouts
- Improved caching defaults (fetch requests are no longer cached by default)
- Stable `instrumentation.ts` for observability hooks
- Enhanced Forms with `<Form>` component

---

## 2. Project Setup

### Create a new project

```bash
npx create-next-app@latest my-app
```

You'll be asked:

```
Would you like to use TypeScript?         → Yes
Would you like to use ESLint?             → Yes
Would you like to use Tailwind CSS?       → Yes
Would you like to use the `src/` dir?     → Optional
Would you like to use App Router?         → Yes (recommended)
Would you like to use Turbopack?          → Yes (faster dev)
Would you like to customize the alias?    → No
```

### Run the development server

```bash
npm run dev        # starts at http://localhost:3000
npm run build      # production build
npm run start      # run production build
npm run lint       # lint check
```

---

## 3. Folder Structure

```
my-app/
├── app/                    # App Router (main directory)
│   ├── layout.tsx          # Root layout (required)
│   ├── page.tsx            # Home page "/"
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx        # Route "/about"
│   └── api/
│       └── hello/
│           └── route.ts    # API route "/api/hello"
├── components/             # Shared UI components
├── lib/                    # Utility functions, DB clients
├── public/                 # Static assets (images, fonts)
├── next.config.ts          # Next.js config
├── tailwind.config.ts      # Tailwind config
├── tsconfig.json           # TypeScript config
└── package.json
```

---

## 4. App Router

The **App Router** (inside the `app/` directory) is the default and recommended routing system introduced in Next.js 13 and matured in v15. It uses React Server Components by default and supports layouts, streaming, and nested routing.

```
app/
├── layout.tsx       → Wraps all pages (persistent UI)
├── page.tsx         → The actual page content
├── loading.tsx      → Shown while page loads
├── error.tsx        → Shown when an error occurs
├── not-found.tsx    → Shown for 404 errors
└── template.tsx     → Like layout but re-mounts on navigation
```

> **Note:** The old `pages/` directory (Pages Router) still works in v15 for backward compatibility but is not recommended for new projects.

---

## 5. Routing

Next.js uses **file-system based routing**. Every folder inside `app/` becomes a route segment.

### Basic routes

| File path                        | URL           |
|----------------------------------|---------------|
| `app/page.tsx`                   | `/`           |
| `app/about/page.tsx`             | `/about`      |
| `app/blog/page.tsx`              | `/blog`       |
| `app/blog/first-post/page.tsx`   | `/blog/first-post` |

### Dynamic routes

```
app/blog/[slug]/page.tsx    →   /blog/my-post
app/shop/[...slug]/page.tsx →   /shop/a/b/c  (catch-all)
app/shop/[[...slug]]/page.tsx → /shop or /shop/a/b  (optional catch-all)
```

```tsx
// app/blog/[slug]/page.tsx
export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params  // ⚠️ must await in Next.js 15
  return <h1>Post: {slug}</h1>
}
```

### Route Groups

Route groups let you organize routes without affecting the URL using `(folderName)`.

```
app/
├── (marketing)/
│   ├── about/page.tsx      → /about
│   └── contact/page.tsx    → /contact
└── (dashboard)/
    └── settings/page.tsx   → /settings
```

---

## 6. Layouts & Templates

### Layout

A `layout.tsx` wraps pages and **persists across navigation** (does not re-render).

```tsx
// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <nav>My Nav</nav>
        {children}
        <footer>My Footer</footer>
      </body>
    </html>
  )
}
```

### Nested Layouts

```
app/
├── layout.tsx           → applies to all routes
└── dashboard/
    ├── layout.tsx       → applies only to /dashboard/*
    └── page.tsx
```

### Template

`template.tsx` works like `layout.tsx` but **re-mounts on every navigation** — useful for animations or resetting state.

```tsx
// app/template.tsx
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="fade-in">{children}</div>
}
```

---

## 7. Server Components vs Client Components

### Server Components (default)

- Run only on the server
- Can directly access databases, file system, secrets
- Cannot use `useState`, `useEffect`, event listeners
- Result in smaller JS bundles (no JS sent to browser)

```tsx
// app/users/page.tsx — Server Component by default
async function UsersPage() {
  const users = await fetch('https://api.example.com/users').then(r => r.json())

  return (
    <ul>
      {users.map((u: { id: number; name: string }) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  )
}

export default UsersPage
```

### Client Components

Add `"use client"` at the top. These are needed when using:
- `useState`, `useEffect`, `useContext`
- Event handlers (`onClick`, `onChange`)
- Browser APIs (`localStorage`, `window`)

```tsx
// components/Counter.tsx
"use client"

import { useState } from "react"

export default function Counter() {
  const [count, setCount] = useState(0)
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  )
}
```

> **Best practice:** Keep components as Server Components by default. Only add `"use client"` when necessary, and push client boundaries as far down the component tree as possible.

---

## 8. Data Fetching

In Next.js 15, data fetching happens directly inside Server Components using `async/await`.

> ⚠️ **Important change in Next.js 15:** `fetch()` requests are **NOT cached by default** anymore. You must opt into caching explicitly.

### Fetch in a Server Component

```tsx
async function ProductsPage() {
  // Not cached by default in Next.js 15
  const products = await fetch('https://api.example.com/products').then(r => r.json())

  return <ProductList products={products} />
}
```

### Fetch with caching options

```tsx
// Force cache (like getStaticProps)
const data = await fetch('/api/data', { cache: 'force-cache' })

// No cache (like getServerSideProps)
const data = await fetch('/api/data', { cache: 'no-store' })

// Revalidate every 60 seconds (like ISR)
const data = await fetch('/api/data', { next: { revalidate: 60 } })

// Tag-based revalidation
const data = await fetch('/api/data', { next: { tags: ['products'] } })
```

### Parallel Data Fetching

```tsx
async function Dashboard() {
  // Fetch in parallel — don't await one then the other
  const [user, posts] = await Promise.all([
    fetch('/api/user').then(r => r.json()),
    fetch('/api/posts').then(r => r.json()),
  ])

  return <div>...</div>
}
```

---

## 9. Server Actions

Server Actions let you run server-side code directly from your components — no separate API route needed. Great for form submissions, database mutations, and more.

### Basic Server Action

```tsx
// app/actions.ts
"use server"

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string
  // Save to database...
  console.log('Created post:', title)
}
```

### Using in a form

```tsx
// app/new-post/page.tsx
import { createPost } from '../actions'

export default function NewPostPage() {
  return (
    <form action={createPost}>
      <input name="title" placeholder="Post title" />
      <button type="submit">Create</button>
    </form>
  )
}
```

### Using `useActionState` (React 19)

```tsx
"use client"

import { useActionState } from "react"
import { createPost } from "../actions"

export default function PostForm() {
  const [state, formAction, isPending] = useActionState(createPost, null)

  return (
    <form action={formAction}>
      <input name="title" />
      {isPending && <p>Saving...</p>}
      {state?.error && <p>{state.error}</p>}
      <button type="submit">Create</button>
    </form>
  )
}
```

### Revalidating data after mutation

```tsx
"use server"

import { revalidatePath, revalidateTag } from "next/cache"

export async function deletePost(id: string) {
  await db.post.delete({ where: { id } })
  revalidatePath('/posts')           // revalidate a path
  revalidateTag('posts')             // revalidate tagged fetches
}
```

---

## 10. Caching

Next.js 15 has four layers of caching.

| Cache Layer | What it stores | Duration |
|---|---|---|
| Request Memoization | `fetch()` results in a single render | Per request |
| Data Cache | `fetch()` results on the server | Persistent (until revalidated) |
| Full Route Cache | Rendered HTML + RSC payload | Persistent (until revalidated) |
| Router Cache | RSC payload in browser | Session / configurable |

### Key changes in Next.js 15

- `fetch()` is **not cached** by default (previously was `force-cache`)
- `GET` Route Handlers are **not cached** by default
- Client-side Router Cache no longer caches page segments by default

### Manual revalidation

```tsx
import { revalidatePath, revalidateTag } from 'next/cache'

revalidatePath('/blog')           // revalidate a URL path
revalidatePath('/blog', 'layout') // revalidate layout too
revalidateTag('posts')            // revalidate all fetches tagged 'posts'
```

---

## 11. Rendering Strategies

### Static Rendering (SSG)

Generated at build time. Default for pages with no dynamic data.

```tsx
// This page is statically rendered
export default async function AboutPage() {
  return <h1>About</h1>
}
```

### Dynamic Rendering (SSR)

Rendered on every request. Triggered automatically when using:
- `cookies()`, `headers()`, `searchParams`
- `fetch` with `no-store`

```tsx
import { cookies } from 'next/headers'

export default async function Dashboard() {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')
  // ...
}
```

### Incremental Static Regeneration (ISR)

Regenerate static pages in the background after a set interval.

```tsx
// Option 1: via fetch
const data = await fetch('/api/posts', { next: { revalidate: 3600 } })

// Option 2: via segment config
export const revalidate = 3600 // revalidate every hour
```

### Static Params (for dynamic routes)

```tsx
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await fetch('/api/posts').then(r => r.json())
  return posts.map((post: { slug: string }) => ({ slug: post.slug }))
}
```

---

## 12. Route Handlers (API Routes)

Route Handlers replace the old `pages/api/` pattern. They live in `app/` and use `route.ts` files.

```tsx
// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const users = await db.user.findMany()
  return NextResponse.json(users)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const user = await db.user.create({ data: body })
  return NextResponse.json(user, { status: 201 })
}
```

### Dynamic Route Handler

```tsx
// app/api/users/[id]/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = await db.user.findUnique({ where: { id } })
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(user)
}
```

---

## 13. Middleware

Middleware runs before a request is processed — perfect for auth, redirects, and A/B testing. It runs on the **Edge Runtime**.

```tsx
// middleware.ts (root of project)
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')

  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

// Only run on these paths
export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*'],
}
```

---

## 14. Metadata & SEO

### Static metadata

```tsx
// app/about/page.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn more about our company',
  openGraph: {
    title: 'About Us',
    description: 'Learn more about our company',
    images: ['/og-image.png'],
  },
}

export default function AboutPage() {
  return <h1>About</h1>
}
```

### Dynamic metadata

```tsx
// app/blog/[slug]/page.tsx
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await fetchPost(slug)

  return {
    title: post.title,
    description: post.excerpt,
  }
}
```

---

## 15. Image Optimization

Next.js `<Image>` component automatically:
- Resizes images for each device
- Converts to modern formats (WebP, AVIF)
- Lazy loads by default
- Prevents layout shift (CLS)

```tsx
import Image from 'next/image'

export default function Avatar() {
  return (
    <Image
      src="/profile.jpg"
      alt="Profile photo"
      width={200}
      height={200}
      priority             // load eagerly for above-the-fold images
      placeholder="blur"   // show blur while loading
    />
  )
}
```

### Remote images — whitelist domains

```ts
// next.config.ts
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}
```

---

## 16. Font Optimization

`next/font` automatically optimizes fonts and eliminates layout shift.

```tsx
// app/layout.tsx
import { Inter, Roboto_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${robotoMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

---

## 17. Styling

### Tailwind CSS (recommended)

```tsx
export default function Card() {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md hover:shadow-lg transition-shadow">
      <h2 className="text-xl font-semibold text-gray-800">Card Title</h2>
      <p className="mt-2 text-gray-500">Card content here.</p>
    </div>
  )
}
```

### CSS Modules

```css
/* components/Button.module.css */
.btn {
  padding: 8px 16px;
  background: #0070f3;
  color: white;
  border-radius: 6px;
}
```

```tsx
import styles from './Button.module.css'

export default function Button() {
  return <button className={styles.btn}>Click me</button>
}
```

---

## 18. Error Handling

### error.tsx

Catches runtime errors in a route segment.

```tsx
// app/dashboard/error.tsx
"use client"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  )
}
```

### not-found.tsx

```tsx
// app/not-found.tsx
export default function NotFound() {
  return (
    <div>
      <h2>404 — Page Not Found</h2>
      <p>Could not find the requested resource.</p>
    </div>
  )
}
```

### Throwing 404 programmatically

```tsx
import { notFound } from 'next/navigation'

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = await fetchPost(id)
  if (!post) notFound()
  return <div>{post.title}</div>
}
```

---

## 19. Loading UI & Streaming

### loading.tsx

Shown instantly while a page loads (uses React Suspense under the hood).

```tsx
// app/dashboard/loading.tsx
export default function Loading() {
  return <div className="animate-pulse">Loading dashboard...</div>
}
```

### Manual Suspense with Streaming

```tsx
import { Suspense } from 'react'
import PostList from './PostList'
import UserInfo from './UserInfo'

export default function Dashboard() {
  return (
    <div>
      {/* UserInfo loads instantly */}
      <Suspense fallback={<p>Loading user...</p>}>
        <UserInfo />
      </Suspense>

      {/* PostList streams in separately */}
      <Suspense fallback={<p>Loading posts...</p>}>
        <PostList />
      </Suspense>
    </div>
  )
}
```

---

## 20. Parallel & Intercepting Routes

### Parallel Routes

Render multiple pages simultaneously in the same layout using `@slot` convention.

```
app/dashboard/
├── layout.tsx
├── page.tsx
├── @analytics/
│   └── page.tsx      → rendered in @analytics slot
└── @team/
    └── page.tsx      → rendered in @team slot
```

```tsx
// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode
  analytics: React.ReactNode
  team: React.ReactNode
}) {
  return (
    <div>
      {children}
      <div className="grid grid-cols-2">
        {analytics}
        {team}
      </div>
    </div>
  )
}
```

### Intercepting Routes

Show a route inside the current layout (e.g. open a photo in a modal without leaving the page).

```
app/
├── feed/
│   └── page.tsx
├── photo/
│   └── [id]/page.tsx
└── feed/
    └── (.)photo/
        └── [id]/page.tsx   ← intercepts /photo/[id] when navigating from /feed
```

---

## 21. Environment Variables

```bash
# .env.local
DATABASE_URL=postgresql://...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

- Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser
- All other variables are server-only
- Never commit `.env.local` to Git

```tsx
// Server only
const dbUrl = process.env.DATABASE_URL

// Available in browser
const appUrl = process.env.NEXT_PUBLIC_APP_URL
```

---

## 22. Turbopack

Turbopack is the new Rust-based bundler replacing Webpack. In Next.js 15 it is opt-in.

```bash
# Enable Turbopack in dev
npx next dev --turbopack
```

Or in `package.json`:

```json
{
  "scripts": {
    "dev": "next dev --turbopack"
  }
}
```

**Benefits over Webpack:**
- Up to 76% faster Fast Refresh
- Up to 96% faster initial build times
- Written in Rust for low memory usage

> In **Next.js 16**, Turbopack becomes the default — no flag needed.

---

## 23. Deployment

### Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments.

### Deploy with Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

Enable standalone output in `next.config.ts`:

```ts
const nextConfig = {
  output: 'standalone',
}
export default nextConfig
```

---

## 🔗 Resources

- [Next.js Official Docs](https://nextjs.org/docs)
- [Next.js 15 Release Notes](https://nextjs.org/blog/next-15)
- [Next.js Learn (free interactive course)](https://nextjs.org/learn)
- [React 19 Docs](https://react.dev)
- [Vercel Deployment Docs](https://vercel.com/docs)

---

## ⭐ Give a Star

If this helped you learn Next.js 15, consider giving the repository a star! It helps others find it too.

