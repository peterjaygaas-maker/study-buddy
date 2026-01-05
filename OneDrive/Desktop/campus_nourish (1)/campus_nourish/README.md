
# Study Buddy

A modern, collaborative platform for students to find, join, and create study groups. Built with Vue.js, Vuetify, and Supabase, Study Buddy makes academic collaboration easy and fun.

---

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup & Installation](#setup--installation)
- [Running the App](#running-the-app)
- [Project Structure](#project-structure)
- [Functionality Overview](#functionality-overview)
	- [Landing Page](#landing-page)
	- [Authentication (Login & Register)](#authentication-login--register)
	- [Home Page (Browse Groups)](#home-page-browse-groups)
	- [Profile Page](#profile-page)
	- [Share Page (Create Group)](#share-page-create-group)
	- [About Page](#about-page)
- [Supabase Setup](#supabase-setup)
- [Customization](#customization)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## Features
- **Landing Page**: Modern hero, features, testimonials, and call-to-action.
- **Authentication**: Secure login and registration using Supabase Auth.
- **Browse Study Groups**: Filter, search, and join study groups by topic, time, and location.
- **Create Study Groups**: Host your own group, set agenda, topics, and meeting details.
- **Profile Management**: View and edit your profile, see your groups, and manage your account.
- **Reviews & Comments**: Add and view comments on study groups.
- **Responsive Design**: Fully mobile-friendly with a clean, academic theme.

## Tech Stack
- **Vue.js 3** (SPA, component-based)
- **Vuetify 3** (Material Design UI)
- **Vue Router 4** (Routing)
- **Supabase** (Auth, Database)
- **Material Design Icons**

## Setup & Installation
1. **Clone the repository:**
	 ```bash
	 git clone https://github.com/peterjaygaas-maker/study-buddy.git
	 cd study-buddy
	 ```
2. **Install dependencies:**
	 ```bash
	 npm install
	 ```
3. **Configure Supabase:**
	 - Edit `src/supabase.js` with your Supabase project URL and anon key.
	 - Default values are provided for demo purposes.
4. **Run the development server:**
	 ```bash
	 npm run serve
	 ```
	 - The app will be available at [http://localhost:8080](http://localhost:8080) (or as shown in your terminal).

## Running the App
- **Development:** `npm run serve`
- **Production Build:** `npm run build`
- **Linting:** `npm run lint`

## Project Structure
```
├── public/
│   └── index.html
├── src/
│   ├── assets/           # Images, logos, etc.
│   ├── components/       # Vue components (pages)
│   │   ├── AboutPage.vue
│   │   ├── HomePage.vue
│   │   ├── LandingPage.vue
│   │   ├── LoginPage.vue
│   │   ├── ProfilePage.vue
│   │   ├── RegisterPage.vue
│   │   └── SharePage.vue
│   ├── plugins/          # Vuetify, webfontloader
│   ├── App.vue           # Root component
│   ├── main.js           # App entry point
│   ├── router.js         # Vue Router config
│   └── supabase.js       # Supabase client config
├── package.json
├── README.md
└── ...
```

## Functionality Overview

### Landing Page
- **Path:** `/`
- **Features:**
	- Hero section with CTA
	- Features overview
	- Student testimonials
	- Navigation to login/register/about

### Authentication (Login & Register)
- **Login:** `/login`
	- Email/password login via Supabase
	- Redirects to Home on success
- **Register:** `/register`
	- Email, full name, phone, password
	- Registers user in Supabase Auth and users_info
	- Redirects to login on success

### Home Page (Browse Groups)
- **Path:** `/home`
- **Features:**
	- List all study groups (not just user's)
	- Filter by search, meeting time, location, topics count
	- View group details, topics, agenda
	- View/add/delete reviews/comments
	- Responsive card layout

### Profile Page
- **Path:** `/profile`
- **Features:**
	- View and edit your profile (name, phone, etc.)
	- See your created and joined study groups
	- Logout functionality

### Share Page (Create Group)
- **Path:** `/share`
- **Features:**
	- Create a new study group (title, description, topics, agenda, meeting time, location)
	- Add topics and agenda items dynamically
	- Cooldown to prevent spam (1 group/minute)
	- Data saved to Supabase `study_groups` table

### About Page
- **Path:** `/about`
- **Features:**
	- Overview of Study Buddy's mission and features
	- Contact and legal links

## Supabase Setup
- **Auth:** Handles user login, registration, and session management.
- **Database Tables:**
	- `users_info`: Stores user profile info (linked to auth.users)
	- `study_groups`: Stores group details (title, description, topics, agenda, meeting_time, location, users_info_id)
	- `ratings`: Stores review details (type, comment_text, tag_name)
	- `user_ratings`: Links ratings to study groups and users
- **Configuration:**
	- Update `src/supabase.js` with your Supabase project credentials.
	- Ensure your Supabase tables and policies match the above structure.

## Customization
- **Theme:**
	- Colors and icons can be changed in Vuetify and component styles.
- **Features:**
	- Add more filters, notifications, or integrations as needed.

## Troubleshooting
- **Port Issues:** If `8080` is in use, Vue CLI will suggest another port.
- **Supabase Errors:** Check your keys and table structure.
- **UI Issues:** Ensure all dependencies are installed and up to date.

## License
MIT
