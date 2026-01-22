<p align="center">
<h1 align="center">React Supabase Auth with Protected Routes</h1>
</p>

<p align="center">
<img src="remove_me.png" width="450">
</p>

[**`🌐 App Demo`**](https://react-supabase-auth-template.vercel.app/)

## Features

- 🚀 Protected Routes
- 🚀 Supabase Session Object in Global Context via `useSession`
- 🚀 User Authentication
- 🚀 Routing and Route Guards

It's also blazingly fast 🔥 No really, [try it out for yourself.](https://react-supabase-auth-template.vercel.app/)

[We also have a similar template for FIREBASE 🔥](https://github.com/mmvergara/react-firebase-auth-template)
## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Create `.env` using the `.env.example` as a template
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```
4. Run the app: `npm run dev`

## What you need to know

- `/router/index.tsx` is where you declare your routes
- `/context/SessionContext.tsx` is where you can find the `useSession` hook
  - This hook gives you access to the `session` object from Supabase globally
- `/Providers.tsx` is where you can add more `providers` or `wrappers`

## Architecture

```mermaid
graph TB
    subgraph Entry["Entry Point"]
        Main["main.tsx<br/>ReactDOM.createRoot"]
        RouterProvider["RouterProvider"]
    end

    subgraph Providers["Context Layer"]
        ProvidersComp["Providers.tsx<br/>Root Layout"]
        SessionProvider["SessionProvider<br/>context/SessionContext.tsx"]
        SessionState["State:<br/>session: Session | null<br/>isLoading: boolean"]
    end

    subgraph Auth["Supabase Auth"]
        SupabaseClient["supabase/index.ts<br/>createClient"]
        AuthListener["onAuthStateChange<br/>Real-time listener"]
        SupabaseBackend[("Supabase<br/>Auth Backend")]
    end

    subgraph Router["Router Layer - router/index.tsx"]
        direction TB
        PublicRoutes["Public Routes"]
        ProtectedRoutes["Protected Routes"]
        AuthGuard["AuthProtectedRoute<br/>router/AuthProtectedRoute.tsx"]
    end

    subgraph Pages["Page Components"]
        direction TB
        HomePage["HomePage<br/>/"]
        SignInPage["SignInPage<br/>/auth/sign-in"]
        SignUpPage["SignUpPage<br/>/auth/sign-up"]
        ProtectedPage["ProtectedPage<br/>/protected"]
        LoadingPage["LoadingPage<br/>Auth loading state"]
        NotFoundPage["404Page<br/>Fallback + Auth denied"]
    end

    Main --> RouterProvider
    RouterProvider --> ProvidersComp
    ProvidersComp --> SessionProvider
    SessionProvider --> SessionState

    SessionProvider --> SupabaseClient
    SupabaseClient --> AuthListener
    AuthListener <--> SupabaseBackend

    SessionState -->|isLoading=true| LoadingPage
    SessionState -->|isLoading=false| Router

    Router --> PublicRoutes
    Router --> ProtectedRoutes

    PublicRoutes --> HomePage
    PublicRoutes --> SignInPage
    PublicRoutes --> SignUpPage

    ProtectedRoutes --> AuthGuard
    AuthGuard -->|session exists| ProtectedPage
    AuthGuard -->|no session| NotFoundPage

    HomePage -.->|useSession| SessionState
    SignInPage -.->|useSession| SessionState
    SignUpPage -.->|useSession| SessionState
    ProtectedPage -.->|useSession| SessionState

    SignInPage -->|signInWithPassword| SupabaseBackend
    SignUpPage -->|signUp| SupabaseBackend
    HomePage -->|signOut| SupabaseBackend
```

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 + TypeScript |
| Routing | React Router v7.6.2 |
| Auth/Backend | Supabase v2.49.4 |
| Build | Vite 6.2.6 |

### Component Hierarchy

```
main.tsx
└── RouterProvider
    └── Providers (SessionProvider wrapper)
        ├── HomePage          /
        ├── SignInPage        /auth/sign-in
        ├── SignUpPage        /auth/sign-up
        └── AuthProtectedRoute
            └── ProtectedPage /protected
```

### Data Flow

1. **App Init** - `SessionProvider` attaches `onAuthStateChange()` listener
2. **Loading** - Shows `LoadingPage` while `isLoading=true`
3. **Auth Resolved** - Session state updated, routes render
4. **Components** - Access session via `useSession()` hook
5. **Auth Actions** - Call Supabase auth methods → triggers listener → updates context

### Key Files

| File | Purpose |
|------|---------|
| `src/main.tsx` | Entry point |
| `src/Providers.tsx` | Root context wrapper |
| `src/context/SessionContext.tsx` | Auth state management |
| `src/router/index.tsx` | Route definitions |
| `src/router/AuthProtectedRoute.tsx` | Route guard |
| `src/supabase/index.ts` | Supabase client |

### Database Schema

#### `profiles` table
| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid | Primary key, FK → auth.users.id |
| `email` | text | nullable |
| `display_name` | text | nullable |
| `role` | user_role | enum: `user`, `admin`, `super_admin` |
| `first_name` | text | nullable |
| `last_name` | text | nullable |
| `bio` | text | nullable |
| `date_of_birth` | date | nullable |
| `location` | text | nullable |
| `timezone` | text | nullable |
| `avatar_url` | text | nullable |
| `phone_number` | text | nullable, min 10 chars |
| `preferred_language` | text | default: `en` |
| `profile_completed` | boolean | default: `false` |
| `created_at` | timestamptz | default: `now()` |
| `updated_at` | timestamptz | default: `now()` |

- **RLS:** Enabled

## Other Supabase Templates

- [React ShadCN Supabase Auth Template 🌟](https://github.com/mmvergara/react-supabase-shadcn-auth-template)
- [NextJs ShadCN Supabase Auth Template 🌟](https://github.com/mmvergara/nextjs-shadcn-supabase-auth-starter)

## More Starter Templates

- [NextJs MongoDB Prisma Auth Template 🌟](https://github.com/mmvergara/nextjs-mongodb-prisma-auth-template)
- [NextJs Discord Bot Template 🌟](https://github.com/mmvergara/nextjs-discord-bot-boilerplate)
- [React Firebase🔥 Auth Template 🌟](https://github.com/mmvergara/react-firebase-auth-template)
- [Golang Postgres Auth Template](https://github.com/mmvergara/golang-postgresql-auth-template)
- [Vue Golang PostgresSql Auth Template](https://github.com/mmvergara/vue-golang-postgresql-auth-starter-template)
- [Vue Supabase Auth Template](https://github.com/mmvergara/vue-supabase-auth-starter-template)
- [Remix Drizzle Auth Template](https://github.com/mmvergara/remix-drizzle-auth-template)
