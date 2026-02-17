# Bhandardara Tours Tourism - PRD

## Original Problem Statement
Build a fully responsive single-page tourism website for "Bhandardara Tours Tourism" - a Camping Tent & Room Stay business. Pure HTML/CSS/JS, no frameworks.

## Architecture
- Static HTML/CSS/JS served via React's `public/` folder (CRA dev server on port 3000)
- No backend API usage - frontend-only website
- 50 images downloaded from Google Drive to `public/images/`

## User Personas
- **Tourists**: Looking to book camping/room stays in Bhandardara
- **Local visitors**: Marathi-speaking families seeking nature getaways
- **Groups**: Corporate/friend groups looking for group bookings

## Core Requirements (Static)
- Single page website with 6 sections + footer
- Sticky navbar with smooth scroll
- Hero, About, Services, Gallery, Booking, Contact sections
- Gallery lightbox with keyboard navigation
- Booking form with validation + success modal
- WhatsApp & Call floating buttons
- Mobile responsive design
- SEO meta tags
- Colors: #1b5e20 (Forest Green), #ff7043 (Orange), #fff8e1 (Light BG)
- Font: Poppins (Google Fonts)
- Primary Marathi with English subtitles

## What's Been Implemented (Feb 2026)
- [x] Complete single-page website with all 6 sections
- [x] 50 images from Google Drive downloaded and integrated
- [x] Sticky navbar with smooth scroll and active state
- [x] Hero section with camping background + Marathi heading
- [x] About section with 2 images side by side
- [x] Services section with 3 cards (Camping, Room, Food)
- [x] Gallery grid with 45 images + lightbox (prev/next/keyboard)
- [x] Booking form with validation + success modal
- [x] Contact section with phones, WhatsApp, Google Maps
- [x] WhatsApp + Call floating buttons
- [x] Mobile responsive design
- [x] SEO meta tags
- [x] Scroll reveal animations
- [x] Testing: 95% pass rate

## Prioritized Backlog
### P0 (Critical) - None
### P1 (Important)
- Backend booking storage (MongoDB)
- WhatsApp API integration for booking notifications
### P2 (Nice to Have)
- Testimonials section
- Photo categorization (rooms/camping/nature)
- Multilingual toggle (Marathi/English/Hindi)
- Performance optimization (image compression, WebP)

## Next Tasks
1. Add database-backed booking form
2. WhatsApp notification on new booking
3. Image optimization for faster loading
4. Testimonials/reviews section
