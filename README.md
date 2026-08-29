# 💼 InternTrack — Internship & Job Application Portal

**InternTrack** is a full-stack Internship & Job Application Management dashboard built with **React**, **Tailwind CSS**, and **Supabase (PostgreSQL)**. It allows students and job seekers to record, track, filter, and organize internship applications through every stage of the hiring pipeline.

---

## 🚀 Live Demo & Deployment

- **Frontend Hosting**: Netlify / Vercel
- **Database & Auth**: Supabase PostgreSQL Cloud

---

## ✨ Features

- 📊 **Analytics Dashboard**: Real-time KPI summary cards (Total Applications, Applied, Shortlisted, Interview, Selected, Rejected) with pipeline progress visualization.
- 📝 **Application Tracking**: Create, view, edit, and delete job applications with details like Company, Role, Date, Location, Application Link, and Notes.
- ⚡ **Inline Status Updater**: Easily promote application statuses (`Applied` $\rightarrow$ `Shortlisted` $\rightarrow$ `Interview` $\rightarrow$ `Selected`) directly from tables or card grids.
- 🔍 **Search, Filter & Sort**: Search across company, job role, or location with real-time status filtering and date/company/role sorting.
- 🔀 **Table / Card View Switcher**: Toggle between structured data tables and modern card grids.
- 👤 **Student Profile & Academics**: Complete student profile management featuring academic records (Class 10th, 12th, CGPA, Backlogs), professional links (LinkedIn, GitHub, Portfolio, LeetCode, CodeForces), and interactive skill tag management.
- 📄 **Resume & Experience Management**: Upload resume files (`.pdf`, `.doc`, `.docx`), set primary resumes, and record past internship experiences and certifications.
- 🔒 **Supabase Authentication**: Secure user registration and sign-in with row-level security (RLS) guaranteeing user-scoped data privacy.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, JavaScript (ES6+), Vite 8
- **Styling**: Tailwind CSS v4, Lucide React Icons
- **Backend & Database**: Supabase (PostgreSQL, Row Level Security, Auth, Storage)
- **Deployment Configs**: Netlify (`netlify.toml`, `_redirects`), Render (`render.yaml`)

---

## 📂 Project Structure

```text
portal/
├── public/
│   ├── favicon.svg
│   └── _redirects                  # Netlify SPA routing fallback
├── src/
│   ├── components/
│   │   ├── ApplicationCard.jsx     # Card view item
│   │   ├── ApplicationDetailModal.jsx # Full application detail & notes modal
│   │   ├── ApplicationForm.jsx     # Add/Edit application form
│   │   ├── ApplicationTable.jsx    # Tabular data grid with inline actions
│   │   ├── DeleteConfirmModal.jsx  # Deletion confirmation modal
│   │   ├── FilterBar.jsx           # Search, status filter, sort & view toggle
│   │   ├── Navbar.jsx              # Header navigation bar
│   │   ├── StatusBadge.jsx         # Status badge & dropdown selector
│   │   └── SummaryCards.jsx        # Analytics KPI cards
│   ├── pages/
│   │   ├── AddApplicationPage.jsx  # Dedicated Add/Edit page
│   │   ├── ApplicationsPage.jsx    # Applications listing page
│   │   ├── AuthPage.jsx            # Sign In / Sign Up page
│   │   ├── DashboardPage.jsx       # Overview dashboard page
│   │   └── ProfilePage.jsx         # Student profile & academic details page
│   ├── services/
│   │   ├── api.js                  # Supabase CRUD API service
│   │   └── supabaseClient.js       # Supabase client initialization
│   ├── App.css
│   ├── App.jsx                     # Root router & global state
│   ├── index.css                   # Global styles & Tailwind CSS imports
│   └── main.jsx
├── .env.example                    # Environment variables template
├── netlify.toml                    # Netlify deployment configuration
├── render.yaml                     # Render deployment configuration (Blueprint)
├── vite.config.js
└── package.json
```

---

## ⚡ Quick Start Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- A free [Supabase](https://supabase.com/) account

### 2. Environment Setup
Clone the repository, navigate into the project directory, and create a `.env` file based on `.env.example`:

```bash
cd portal
cp .env.example .env
```

Add your Supabase project credentials to `.env`:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Database & SQL Setup
Run the following SQL script in your Supabase **SQL Editor** to create all tables, Row-Level Security (RLS) policies, and triggers:

```sql
-- 1. Create Profiles Table
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text not null default '',
  university_email text default '',
  personal_email text default '',
  phone text default '',
  roll_number text default '',
  course text default 'B.E./B.Tech',
  current_year text default 'Year 3 (Semester 5)',
  batch text default '2028 Batch',
  branch text default 'Computer Engineering',
  cgpa text default '0.00',
  gender text default 'Male',
  category text default 'General (GEN)',
  home_city text default '',
  state text default '',
  active_backlogs integer default 0,
  history_backlogs integer default 0,
  open_to_placement boolean default true,
  open_to_internship boolean default true,
  linkedin text default '',
  github text default '',
  portfolio text default '',
  leetcode text default '',
  codechef text default '',
  codeforces text default '',
  skills text[] default array['C++', 'Python', 'JavaScript', 'React', 'Tailwind CSS'],
  class10_percentage text default '90%',
  class10_board text default 'CBSE',
  class10_year text default '2022',
  class12_percentage text default '90%',
  class12_board text default 'CBSE',
  class12_year text default '2024',
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Create Applications Table
create table if not exists public.applications (
  id bigint generated by default as identity primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  company text not null,
  role text not null,
  date date default current_date,
  location text default 'N/A',
  link text default '',
  status text default 'Applied',
  notes text default '',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Create Resumes, Internships, Certifications Tables
create table if not exists public.resumes (
  id bigint generated by default as identity primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  file_url text default '',
  is_primary boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.internships (
  id bigint generated by default as identity primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  company text not null,
  duration text default '',
  description text default '',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.certifications (
  id bigint generated by default as identity primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  issuer text not null,
  year text default '',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.applications enable row level security;
alter table public.resumes enable row level security;
alter table public.internships enable row level security;
alter table public.certifications enable row level security;

-- 5. RLS Policies
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

create policy "Users can manage own applications" on public.applications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users can manage own resumes" on public.resumes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users can manage own internships" on public.internships for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users can manage own certifications" on public.certifications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 6. Trigger for Auto Profile Creation
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, university_email, personal_email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', 'Student User'), new.email, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

### 4. Install & Run Locally

```bash
# Install dependencies
npm install

# Run Vite Development Server
npm run dev

# Build for Production
npm run build
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
