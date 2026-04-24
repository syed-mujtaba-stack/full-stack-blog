# 💻 Mujtaba OS - Terminal_v2.0.44

> Engineering high-performance digital experiences and documenting the journey of software architecture and design excellence.

A premium, technical, and cyberpunk-inspired personal blog built with modern web technologies. This project serves as a digital portfolio and a technical journal, wrapped in a high-performance "Boys Theme" aesthetic featuring glassmorphism, neon accents, and fluid animations.

## 🚀 Tech Stack

- **Framework:** [Next.js 16.2.4 (Turbopack)](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Content Management:** [Sanity.io](https://www.sanity.io/)
- **Components:** [shadcn/ui](https://ui.shadcn.com/) & Radix UI
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/) & Custom SVGs

## ✨ Key Features

- **Cyber/Terminal Aesthetic:** Deep black backgrounds, neon primary colors, glassmorphic cards, and 3D tilt hover effects.
- **Dynamic CMD+K Search:** An animated command palette to instantly search and navigate through blog modules.
- **Headless CMS Integration:** Powered by Sanity for seamless content creation, category management, and author profiles.
- **Interactive Custom Cursor:** A trailing glowing cursor that enhances the sci-fi user experience.
- **Responsive Layout:** Beautifully scaled typography and grid layouts that work perfectly on mobile and desktop.

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- A Sanity.io account and project setup

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/syed-mujtaba-stack/full-stack-blog.git
   cd full-stack-blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory and add your Sanity configuration:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   Open [http://localhost:3000](http://localhost:3000) in your browser. To access the Sanity Studio content manager, go to [http://localhost:3000/studio](http://localhost:3000/studio).

## 📂 Project Structure

- `/app`: Next.js 14+ App Router configuration, pages, and global styles.
- `/components`: Reusable UI components including the Navbar, Footer, BlogCards, and shadcn/ui elements.
- `/sanity`: Headless CMS schema definitions, plugins, and client configurations.
- `/lib`: Helper functions and TypeScript type definitions.

## 📡 System Status

- **Node:** US-EAST-01
- **Latency:** Optimized
- **Network:** Live

---
*© 2026 Syed Mujtaba Abbas // Powered by Advanced Intelligence*
