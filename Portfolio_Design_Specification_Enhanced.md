# Portfolio Website Design Specification (Enhanced)

## Visual Design System

### Overall Style

-   Premium minimalist aesthetic
-   White (#FFFFFF) background with soft indigo/purple accents (#6366F1)
-   Plenty of whitespace (96--120px between major sections)
-   Rounded corners (20--24px)
-   Soft shadows (`shadow-lg` / `shadow-xl`)
-   Thin gray borders (`border-gray-200`)
-   Smooth 300ms transitions

### Typography

-   Font: **Manrope** (preferred) or **Inter**
-   Hero Name: 64--72px, font-bold
-   Section Heading: 36--40px
-   Card Title: 22px
-   Body: 16--18px
-   Muted text: gray-600

### Color Palette

  Purpose                Color
  ---------------------- ---------
  Primary                #6366F1
  Hover                  #4F46E5
  Background             #FFFFFF
  Secondary Background   #F8FAFC
  Heading                #111827
  Body                   #4B5563
  Border                 #E5E7EB

------------------------------------------------------------------------

# Page Layout

## 1. Sticky Navigation

-   Height: 80px
-   White background with backdrop blur
-   Logo left ("AS")
-   Center navigation
-   Right aligned CTA button
-   Active menu highlighted with purple underline

Navigation: - Home - About - Projects - Skills - Contact

CTA: - Let's Connect

------------------------------------------------------------------------

## 2. Hero Section

Two-column responsive layout (45% / 55%).

### Left

-   Greeting
-   Abdul Sameeu
-   Title: **Full Stack Software Engineer**
-   Short introduction
-   Primary button: View My Work
-   Secondary button: Download Resume
-   Social icons

### Right

-   Professional portrait
-   Large rounded rectangle
-   Soft purple radial gradient behind image
-   Floating dotted decoration

------------------------------------------------------------------------

## 3. About Section

Split layout.

Left: - About title - Professional summary

Right: Four equal feature cards with outlined icons:

-   Clean Code
-   Distributed Systems
-   Problem Solver
-   Fast Learner

Each contains: - icon - heading - one-line description

------------------------------------------------------------------------

## 4. Skills

Responsive grid.

Frontend - Angular - React - Next.js - TypeScript - Tailwind CSS

Backend - Java - Spring Boot - REST - gRPC - Microservices

Database - MongoDB - MySQL - Redis

Cloud - Docker - Jenkins - Google Cloud

Display each as rounded technology pills.

------------------------------------------------------------------------

## 5. Featured Projects

Three cards per row on desktop.

Card Design - Rounded corners - White background - Light border - Small
technology badges - Arrow icon - Hover lift animation - Image/icon at
top-left

Projects

### Travel Booking Website (Personal)

Tech: Next.js • React • TypeScript • Tailwind CSS

### Curtain & Upholstery Portfolio (TZET)

Tech: React • Vite • Tailwind CSS • Redux

### WellNex Fitness E-Commerce (TZET)

Tech: Next.js • Node • Express • MongoDB

------------------------------------------------------------------------

## 6. Contact

Centered section with: - Email - GitHub - LinkedIn - Phone - CTA button

------------------------------------------------------------------------

## 7. Footer

Minimal footer - AS Logo - Copyright - Quick Links - Theme toggle icon

------------------------------------------------------------------------

# Animations

-   Navbar fade on load
-   Hero text slides from left
-   Image fades & scales
-   Cards translateY(-6px) on hover
-   Buttons scale to 1.03
-   Smooth scrolling
-   Sections fade-up on intersection

------------------------------------------------------------------------

# Tailwind Utility Guidelines

Container: - max-w-7xl mx-auto

Spacing: - py-24 - px-6 lg:px-12

Cards: - rounded-2xl - border - shadow-lg - hover:shadow-xl -
transition-all duration-300

Buttons: - rounded-xl - font-semibold - px-6 py-3

------------------------------------------------------------------------

# Angular Architecture

    app/
     ├── core/
     ├── shared/
     │    ├── navbar/
     │    ├── footer/
     │    ├── buttons/
     │    └── section-title/
     ├── features/
     │    ├── hero/
     │    ├── about/
     │    ├── skills/
     │    ├── projects/
     │    └── contact/
     └── assets/

Use standalone components, Angular Signals, lazy loading and Tailwind
CSS.

------------------------------------------------------------------------

## Resume Content

Use a concise summary highlighting experience in Java, Spring Boot,
Angular, React, microservices and distributed systems. Feature only the
following projects: - Travel Booking Website (Personal) - Curtain &
Upholstery Portfolio (TZET) - WellNex Fitness E-Commerce (TZET)

Avoid including UST project details on the public portfolio.
