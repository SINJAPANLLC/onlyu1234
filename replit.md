# Only-U Fans Platform

## Overview
Only-U is a social media platform connecting creators and fans, offering robust tools for content monetization and audience engagement. It features post management, real-time messaging, a comprehensive payment system, and a ranking system, aiming to be a leading platform for creator-fan interaction. Its business vision is to become a leading platform for creator-fan interaction by providing advanced tools for content monetization and audience engagement.

## User Preferences
I prefer iterative development with clear communication on changes. Please ask before making major architectural changes or introducing new dependencies. For UI/UX, maintain the consistent pink gradient design. Ensure all interactive elements have `data-testid` attributes for testing purposes.

## System Architecture
The platform uses a React frontend with Vite, Tailwind CSS, and Framer Motion. Internationalization is handled by i18next. The backend is built with Express.js and MongoDB (Mongoose). Firebase provides user authentication, real-time messaging, and Firestore for data management. Replit Object Storage (Google Cloud Storage-based) handles large-scale video and image uploads, supporting adult content and ACL-based access. Supabase is also integrated for additional backend services.

**Key Features:**
*   **User Management**: Authentication, KYC/identity verification for creators.
*   **Content Management**: Image/video posting, likes, comments, subscriber-only content, and administrative tools for content.
*   **Communication**: Real-time messaging and push/email notifications.
*   **Monetization & Payments**: Subscriptions, creator monetization, normal and early payment options with Stripe integration, and comprehensive payment calculations.
*   **Ranking System**: Creator and post rankings with period-based filtering and real-time updates.
*   **Admin Dashboard**: Comprehensive management for users, content, revenue, reports, and analytics.
*   **Creator Dashboard**: Analytics, post performance, and marketing tools.

**UI/UX Decisions:**
*   Consistent pink gradient design across all interactive elements, banners, and buttons.
*   Simplified header designs and smooth animations (scale, hover, pulse) using Framer Motion.
*   Responsive design and `data-testid` attributes for all interactive elements.
*   Enhanced designs for creator cards and subscription displays.
*   Internationalization for Japanese language support.

**Technical Implementations:**
*   Dynamic data display and management from Firestore with real-time listeners (`onSnapshot`).
*   Replit Object Storage for large-scale video/image uploads with presigned URLs and ACL policies.
*   Web Share API integration and `localStorage` for user-specific data.
*   Framer Motion for drag-and-drop functionality and optimized swiping for carousels.
*   Stripe SDK for secure payment processing and embedded Stripe Elements for in-app payments.
*   Firebase for real-time messaging, authentication (including password reset), and data storage.
*   Optimized Firestore queries with `limit`, `orderBy`, and batching (`where('__name__', 'in', chunk)`) to prevent N+1 issues.
*   Robust error handling and user-friendly Japanese error messages across the application.
*   KYC approval workflow for creators with status tracking and conditional UI rendering.
*   All creator displays fetch from Firestore (isCreator: true, creatorStatus: 'approved'):
    - CreatorPage.jsx: Home page creator list (top 10 approved creators)
    - Ranking/Creators.jsx: Ranking tab with period-based creator stats (Daily/Weekly/Monthly/All-time)
    - CreatorRankingPage.jsx: Dedicated creator ranking page with period filtering
    - FeaturedAdmin.jsx: Featured creators section (top 6 by follower count)
*   Post ranking displays placeholder images (/genre-1.png) when thumbnails are video files (.mp4).
*   Featured Pickup section (運営Pik UP):
    - Client-side Firestore integration for featuredPickups collection
    - Fetches active pickups and associated post data from Firestore
    - Avoids composite index requirements by sorting on client-side
    - Backend API endpoints exist but use Firebase Admin SDK (authentication issues in Replit environment)
    - Admin management page at FeaturedPickupManagement.jsx for adding/removing/reordering featured posts
*   Featured Creators API endpoints (server/routes.ts):
    - GET /api/featured-creators: Fetch active featured creators with user details
    - POST /api/featured-creators: Add creator to featured list
    - PATCH /api/featured-creators/:id: Update creator position
    - DELETE /api/featured-creators/:id: Soft delete (isActive: false)
*   Tag-based Ranking System (October 26, 2025):
    - RankingPage.jsx: Tag filter UI with chips (すべて, サンプル, 素人, 個人撮影, 巨乳, 美少女, 人妻)
    - Posts.jsx: Client-side tag filtering (Firestore composite index avoided)
    - Tags stored as strings in Firestore, normalized to arrays in frontend for consistent filtering
    - Ranking calculated by score (likes + bookmarks) and sorted client-side
    - Known issue: Time filters (Daily/Weekly/Monthly) displayed but not yet functional

## External Dependencies
*   **Firebase**: Authentication, Realtime Database, Firestore.
*   **Replit Object Storage**: Large-scale video/image storage (Google Cloud Storage-based).
*   **Supabase**: Additional backend services.
*   **MongoDB**: Primary database.
*   **React**: Frontend library.
*   **Vite**: Frontend build tool.
*   **Tailwind CSS**: Utility-first CSS framework.
*   **Framer Motion**: Animation library.
*   **i18next**: Internationalization framework.
*   **Headless UI**: Unstyled, accessible UI components.
*   **Express.js**: Backend web application framework.
*   **Mongoose**: MongoDB ODM.
*   **Stripe**: Payment processing.
*   **Uppy**: File upload library.