# 🌱 Grow - Mentorship & Community Platform

> A modern, full-stack platform connecting mentors with professionals seeking guidance, fostering meaningful discussions, and building thriving company communities.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2.4-61dafb?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38b2ac?logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

---

## 📋 Table of Contents

- [🎯 Overview](#-overview)
- [✨ Features](#-features)
- [🏗️ Architecture](#️-architecture)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Quick Start](#-quick-start)
- [📚 API Endpoints](#-api-endpoints)
- [👥 User Roles](#-user-roles)
- [🔐 Authentication](#-authentication)
- [📖 Development Guide](#-development-guide)
- [🧪 Testing](#-testing)
- [🚢 Deployment](#-deployment)
- [📦 Environment Setup](#-environment-setup)
- [💡 Best Practices](#-best-practices)
- [🤝 Contributing](#-contributing)
- [📝 License](#-license)

---

## 🎯 Overview

**Grow** is a comprehensive mentorship and community platform built with modern web technologies. It empowers users to:

- **Find & Connect** with experienced mentors across various industries
- **Book Sessions** for personalized guidance and skill development
- **Engage in Discussions** within company-specific communities
- **Build Verification** as a trusted company or professional
- **Manage Bookings** and track mentoring relationships

The platform serves three primary user types:
- **Mentors**: Professionals offering guidance and expertise
- **Owners**: Company representatives managing community presence
- **Admins**: Platform administrators overseeing verification and user management

---

## ✨ Features

### 🔑 Core Features

#### 👤 **Authentication & Profiles**
- Email/password registration with verification
- Google OAuth integration
- Role-based access control (Admin, Mentor, Owner, User)
- Password reset & change capabilities
- Profile customization with avatar uploads

#### 👨‍🏫 **Mentorship System**
- Mentor discovery with advanced filtering
- Real-time session booking with availability management
- Live video sessions powered by LiveKit
- Session reviews and ratings
- Mentor profile verification

#### 💼 **Company Management**
- Company profile creation and updates
- Verification request system with admin approval
- Company-specific discussion boards
- Public company profiles with portfolio

#### 💬 **Discussion & Community**
- Create and manage discussion threads
- Nested commenting system
- Public/private discussion control
- Community engagement tracking
- Real-time discussion updates

#### 📅 **Session Management**
- Schedule and manage mentor sessions
- Live video call integration
- Session status tracking (pending, active, completed)
- Session reviews and feedback
- Availability calendar for mentors

#### 🔧 **Admin Dashboard**
- User management and status control
- Company verification workflow
- Platform analytics and overview
- Community moderation tools
- System health monitoring

---

## 🏗️ Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (Next.js 16)                     │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  React 19 Components + TypeScript + Tailwind CSS    │   │
│  │  - Pages: Auth, Dashboard, Profiles, Sessions       │   │
│  │  - Components: Reusable UI with shadcn/ui           │   │
│  │  - Hooks: Custom React hooks for state management   │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  API Service Layer (Centralized Endpoints)          │   │
│  │  - authApi, userApi, companyApi, mentorApi          │   │
│  │  - sessionApi, discussionApi, adminApi              │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Client Libraries                                    │   │
│  │  - Axios (HTTP client with interceptors)            │   │
│  │  - React Query (Data fetching & caching)            │   │
│  │  - Socket.io (Real-time events)                     │   │
│  │  - LiveKit (Video streaming)                        │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                           │
                    (HTTPS/REST/WSS)
                           │
┌─────────────────────────────────────────────────────────────┐
│                    Backend (grow-backend)                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Express.js API Server                              │   │
│  │  - Authentication & Authorization                   │   │
│  │  - User & Profile Management                        │   │
│  │  - Session & Booking Engine                         │   │
│  │  - Discussion & Comments System                     │   │
│  │  - Company Verification Workflow                    │   │
│  │  - Admin Management Tools                           │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Database (MongoDB)                                 │   │
│  │  - Users, Profiles, Sessions                        │   │
│  │  - Discussions, Comments, Reviews                   │   │
│  │  - Companies, Verifications                         │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 16.2.6 | React framework with SSR/SSG |
| **React** | 19.2.4 | UI library |
| **TypeScript** | 5 | Type safety |
| **Tailwind CSS** | 4 | Utility-first CSS |
| **shadcn/ui** | Latest | Component library |
| **React Query** | 5.100.10 | Data fetching & caching |
| **Axios** | 1.16.1 | HTTP client |
| **Zustand** | 5.0.13 | State management |
| **React Hook Form** | 7.76.0 | Form management |
| **Zod** | 4.4.3 | Schema validation |
| **Socket.io Client** | 4.8.3 | Real-time communication |
| **LiveKit** | 2.19.0 | Video streaming |
| **Sonner** | 2.0.7 | Toast notifications |

### Development Tools
| Tool | Purpose |
|------|---------|
| **ESLint** | Code linting |
| **TypeScript** | Static type checking |
| **Tailwind CSS** | Styling |
| **nomad-env** | Environment management |

---

## 📁 Project Structure

```
grow-frontend/
├── public/                          # Static assets
│   └── [favicon, images, etc.]
│
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── (auth)/                # Authentication routes (public)
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── forgot-password/
│   │   │   ├── reset-password/
│   │   │   └── verify-email/
│   │   ├── (dashboard)/           # Dashboard routes (protected)
│   │   │   ├── admin/
│   │   │   ├── mentor/
│   │   │   └── owner/
│   │   │       ├── dashboard/
│   │   │       └── wallet/        # Credit wallet & checkout status pages
│   │   ├── (main)/                # Main app routes (protected)
│   │   │   ├── feed/
│   │   │   ├── discussions/
│   │   │   ├── mentors/
│   │   │   ├── sessions/
│   │   │   ├── profile/
│   │   │   └── company/
│   │   ├── admin/                 # Admin pages
│   │   ├── auth/                  # Auth callbacks
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── error.tsx
│   │   └── globals.css
│   │
│   ├── components/                # Reusable React components
│   │   ├── auth/                 # Auth components (forms, verification)
│   │   ├── billing/              # Wallet, credit packages & checkout status
│   │   ├── company/              # Company-related components
│   │   ├── discussion/           # Discussion & comment components
│   │   ├── layout/               # Layout components (navbar, sidebar)
│   │   ├── mentor/               # Mentor components
│   │   ├── providers/            # Context providers
│   │   ├── session/              # Session components
│   │   ├── shared/               # Shared utilities (dialogs, pagination)
│   │   ├── ui/                   # Base UI components (shadcn/ui)
│   │   └── user/                 # User profile components
│   │
│   ├── hooks/                     # Custom React hooks
│   │   ├── useAuth.ts            # Authentication hook
│   │   └── useSocket.ts          # WebSocket hook
│   │
│   ├── lib/                       # Utility functions & services
│   │   ├── api.ts                # Axios instance
│   │   ├── apiService.ts         # Centralized API endpoints
│   │   ├── auth-utils.ts         # Auth helpers
│   │   ├── queryClient.ts        # React Query config
│   │   ├── socket.ts             # Socket.io setup
│   │   └── utils.ts              # Common utilities
│   │
│   ├── server/                    # Server actions
│   │   ├── loginUser.ts          # Login server action
│   │   └── registrationUser.ts   # Registration server action
│   │
│   ├── stores/                    # Zustand stores
│   │   ├── authStore.ts          # Authentication store
│   │   └── videoStore.ts         # Video session store
│   │
│   ├── types/                     # TypeScript interfaces
│   │   ├── index.ts              # Main types
│   │   └── registration.ts       # Registration types
│   │
│   ├── bones/                     # UI registry
│   │   └── registry.ts
│   │
│   └── ForProxy/                  # Proxy utilities
│       ├── getCookie.ts
│       ├── getNewAccessToken.ts
│       └── verifyAccessToken.ts
│
├── .env.local                     # Local environment variables (gitignored)
├── .env.example                   # Environment template
├── next.config.ts                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.mjs            # PostCSS configuration
├── eslint.config.mjs             # ESLint configuration
├── components.json               # shadcn/ui configuration
├── boneyard.config.json          # UI registry configuration
├── package.json                  # Dependencies
├── package-lock.json             # Locked dependencies
├── README.md                     # This file
└── AGENTS.md                     # Development guidelines
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ 
- **npm** or **yarn**
- **grow-backend** running locally or accessible

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/grow-frontend.git
cd grow-frontend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local with your backend URL and other settings
```

### Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
JWT_ACCESS_SECRET=your_jwt_secret_here
```

### Development

```bash
# Start development server
npm run dev

# The app will be available at http://localhost:3000
```

### Build for Production

```bash
# Generate environment configuration
npm run generate:env

# Build the application
npm run build

# Start production server
npm start
```

---

## 📚 API Endpoints

### Centralized API Service (`src/lib/apiService.ts`)

The frontend uses a centralized API service layer for consistency and maintainability. All endpoints are organized by module:

#### **🔐 Authentication Module** (8 endpoints)
```typescript
authApi.login()                    // POST /auth/login
authApi.logout()                   // POST /auth/logout
authApi.refreshToken()             // POST /auth/refresh-token
authApi.changePassword()           // POST /auth/change-password
authApi.forgotPassword()           // POST /auth/forgot-password
authApi.resetPassword()            // POST /auth/reset-password
authApi.verifyEmail()              // POST /auth/verify-email
authApi.checkVerificationStatus()  // GET /auth/check-verification-status
```

#### **👤 User Module** (3 endpoints)
```typescript
userApi.getCurrentUser()           // GET /user/me
userApi.updateCurrentUser()        // PATCH /user/me
userApi.createUser()               // POST /user/createUser
```

#### **🏢 Company Module** (5 endpoints)
```typescript
companyApi.createCompany()         // POST /company/createCompany
companyApi.updateCompany()         // PATCH /company/updateCompany/:id
companyApi.getSingleCompany()      // GET /company/getSingleCompany/:id
companyApi.getAllCompanies()       // GET /company/getAllCompanies
companyApi.requestVerification()   // POST /company/:id/request
```

#### **💬 Discussion Module** (7 endpoints)
```typescript
discussionApi.getDiscussions()     // GET /discussion/discussion
discussionApi.getDiscussionById()  // GET /discussion/discussion/:id
discussionApi.createDiscussion()   // POST /discussion/discussion
discussionApi.deleteDiscussion()   // DELETE /discussion/discussion/:id
discussionApi.createComment()      // POST /discussion/comments
discussionApi.updateComment()      // PATCH /discussion/comments/:id
discussionApi.deleteComment()      // DELETE /discussion/comments/:id
```

#### **👨‍🏫 Mentor Module** (5 endpoints)
```typescript
mentorApi.getAllMentors()          // GET /mentor/allMentors
mentorApi.getMentorProfile()       // GET /mentor/profile/:id
mentorApi.getCurrentMentorProfile()// GET /mentor/profile/me
mentorApi.createMentorProfile()    // POST /mentor/profile/me
mentorApi.updateMentorProfile()    // PATCH /mentor/profile/:id
```

#### **📅 Session Module** (7 endpoints)
```typescript
sessionApi.createSession()         // POST /session
sessionApi.getSessionById()        // GET /session/:id
sessionApi.updateSessionStatus()   // PATCH /session/:id/status
sessionApi.startSession()          // POST /session/:id/start
sessionApi.joinSession()           // GET /session/:id/join
sessionApi.getMyBookings()         // GET /session/booking/my
sessionApi.reviewSession()         // POST /session/:id/review
```

#### **👨‍💼 Admin Module** (4 endpoints)
```typescript
adminApi.getUsers()                // GET /admin/users
adminApi.updateUserStatus()        // PATCH /admin/users/:id/status
adminApi.getCompanies()            // GET /admin/companies
adminApi.reviewCompanyVerification()// PATCH /verification/:id/review
```

#### **💳 Billing Module** (2 endpoints)
```typescript
billingApi.getWallet()             // GET /billing/wallet
billingApi.createCheckout()        // POST /billing/credits/checkout
```

---

## 👥 User Roles

### 1. **Admin**
- Dashboard: `/admin/dashboard`
- Manages users and their statuses
- Reviews company verifications
- Views platform analytics
- Access: `/admin`, `/admin/users`, `/admin/companies`

### 2. **Mentor**
- Dashboard: `/mentor/dashboard`
- Maintains mentor profile and availability
- Manages incoming booking requests
- Conducts live sessions
- Provides session reviews
- Access: `/profile/mentor`, `/sessions`, `/discussions`

### 3. **Owner** (Company Rep)
- Dashboard: `/owner/dashboard`
- Creates and manages company profile
- Requests company verification
- Posts discussions within company
- Manages company community
- Access: `/profile/company`, `/discussions`, `/feed`

### 4. **User** (Regular)
- Dashboard: `/feed`
- Discovers mentors
- Books mentoring sessions
- Participates in discussions
- Writes session reviews
- Access: `/feed`, `/mentors`, `/sessions`, `/discussions`

---

## 🔐 Authentication

### Authentication Flow

```
1. User enters credentials
   ↓
2. Server action (loginUser.ts) sends to backend
   ↓
3. Backend validates and returns JWT tokens
   ↓
4. Tokens stored in HTTP-only cookies (secure)
   ↓
5. Axios interceptor automatically includes tokens
   ↓
6. On 401: Interceptor refreshes token via /auth/refresh-token
   ↓
7. Zustand authStore maintains user state
   ↓
8. useAuth hook provides user context to components
```

### Protected Routes

Routes are protected using middleware (`src/proxy.ts`) and server components:

- **Public**: `/login`, `/register`, `/forgot-password`, `/reset-password`
- **Authenticated**: `/feed`, `/profile`, `/discussions`, `/mentors`, `/sessions`
- **Admin Only**: `/admin/**`
- **Mentor Only**: `/mentor/**` (dashboard)
- **Owner Only**: `/owner/**` (dashboard)

### Session Management

- **Access Token**: Short-lived JWT (1 hour)
- **Refresh Token**: Long-lived JWT (90 days)
- **Auto-refresh**: Handled by Axios interceptor
- **Logout**: Clears tokens and redirects to login

---

## 📖 Development Guide

### Adding New Features

#### 1. **Create API Endpoint in apiService**
```typescript
// src/lib/apiService.ts
export const newApi = {
  getItems: (query?: string) =>
    api.get(`/newpath${buildQueryString(query)}`),
  createItem: (payload: any) =>
    api.post('/newpath', payload),
  updateItem: (id: string, payload: any) =>
    api.patch(`/newpath/${id}`, payload),
  deleteItem: (id: string) =>
    api.delete(`/newpath/${id}`),
}
```

#### 2. **Create Component Using API**
```typescript
// src/components/feature/ItemForm.tsx
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { newApi } from '@/lib/apiService'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

const itemSchema = z.object({
  // define fields
})

export function ItemForm() {
  const queryClient = useQueryClient()
  const form = useForm({ resolver: zodResolver(itemSchema) })
  
  async function onSubmit(data) {
    try {
      await newApi.createItem(data)
      toast.success('Item created')
      queryClient.invalidateQueries({ queryKey: ['items'] })
    } catch (error) {
      toast.error('Failed to create item')
    }
  }
  
  return <Form {...form}>{/* form fields */}</Form>
}
```

#### 3. **Add Page/Route**
```typescript
// src/app/(main)/items/page.tsx
'use client'

import { useQuery } from '@tanstack/react-query'
import { newApi } from '@/lib/apiService'

export default function ItemsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['items'],
    queryFn: async () => {
      const res = await newApi.getItems()
      return res.data.data
    },
  })
  
  return (
    <div>
      {isLoading ? <Loader /> : <ItemList items={data} />}
    </div>
  )
}
```

### Code Style Guidelines

- **Components**: Use PascalCase, `'use client'` at top for client components
- **Hooks**: Use camelCase, prefix with `use`
- **Types**: Use PascalCase, define in `src/types/index.ts`
- **Utilities**: Use camelCase, organize in `src/lib/`
- **Styling**: Use Tailwind utility classes, no CSS files unless necessary
- **Forms**: Use React Hook Form + Zod for validation
- **Data Fetching**: Use React Query for client components, direct API calls for server components

### State Management

```typescript
// Zustand stores (src/stores/)
// For global app state
import create from 'zustand'

export const useAppStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}))

// React Query (src/hooks/)
// For server state (data fetching/caching)
const { data, isLoading, error } = useQuery({
  queryKey: ['items'],
  queryFn: async () => {
    const res = await api.get('/items')
    return res.data
  },
})
```

### Error Handling

```typescript
// API errors
try {
  await api.post('/action', data)
} catch (error: any) {
  const message = error?.response?.data?.message || 'Something went wrong'
  toast.error(message)
}

// Form validation
const form = useForm({
  resolver: zodResolver(schema),
})
// Automatically displays validation errors via FormMessage component
```

---

## 🧪 Testing

### Run Tests
```bash
# Unit & integration tests (if configured)
npm test

# E2E tests (if configured)
npm run test:e2e
```

### Testing Guidelines
- Test user flows through UI
- Mock API responses for unit tests
- Use React Testing Library for component tests
- Test accessibility with axe

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

```bash
# Push to GitHub first
git push origin main

# Connect repository to Vercel dashboard
# https://vercel.com/new

# Set environment variables in Vercel dashboard
# Redeploy automatically on git push
```

### Environment Variables (Production)
```env
NEXT_PUBLIC_API_URL=https://api.grow-platform.com
NEXT_PUBLIC_SOCKET_URL=https://api.grow-platform.com
JWT_ACCESS_SECRET=production_secret_key
```

### Build Verification
```bash
# Local build test
npm run build
npm start

# Visit http://localhost:3000 and test flows
```

---

## 📦 Environment Setup

### .env.local Template

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000

# JWT Secret (used for verification on client)
JWT_ACCESS_SECRET=dev_secret_key_change_in_production

# Optional: Analytics, tracking, etc.
# NEXT_PUBLIC_ANALYTICS_ID=...
```

### Generate Environment Config
```bash
npm run generate:env
# Creates src/env.auto.ts and src/env.auto.d.ts
```

---

## 💡 Best Practices

### ✅ DO

- ✅ Use centralized `apiService` for all API calls
- ✅ Keep components focused and single-responsibility
- ✅ Use TypeScript for type safety
- ✅ Implement error boundaries for components
- ✅ Validate user input with Zod schemas
- ✅ Use React Query for server state management
- ✅ Keep business logic in hooks and server actions
- ✅ Use Tailwind utilities for styling
- ✅ Add loading and error states to UI
- ✅ Sanitize user-generated content

### ❌ DON'T

- ❌ Make direct `fetch()` calls (use apiService)
- ❌ Store sensitive data in localStorage
- ❌ Create deeply nested component trees
- ❌ Ignore TypeScript errors
- ❌ Skip error handling in async operations
- ❌ Hardcode API URLs
- ❌ Create huge monolithic components
- ❌ Ignore accessibility requirements
- ❌ Commit secrets or env files
- ❌ Make breaking changes to shared types

### Performance Tips

- Use `React.memo()` for expensive components
- Implement image optimization with `next/image`
- Use dynamic imports for large components
- Enable SWR for data caching
- Minimize bundle size with code splitting
- Use CSS modules for critical styles

---

## 🤝 Contributing

### Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make changes following code style**
   - Run ESLint: `npm run lint`
   - Follow TypeScript strict mode
   - Use meaningful commit messages

3. **Test your changes**
   ```bash
   npm run dev
   # Test features locally
   ```

4. **Push and create PR**
   ```bash
   git push origin feature/amazing-feature
   # Create pull request on GitHub
   ```

5. **Code review & merge**

### Branch Naming
- `feature/` - New features
- `bugfix/` - Bug fixes
- `hotfix/` - Production hotfixes
- `refactor/` - Code refactoring
- `docs/` - Documentation updates

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Support

- 📧 **Email**: support@growplatform.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/yourusername/grow-frontend/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/yourusername/grow-frontend/discussions)

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [React Query](https://tanstack.com/query) - Data management
- [LiveKit](https://livekit.io/) - Video streaming

---

**Happy coding! 🚀**

*Last updated: June 10, 2026*
