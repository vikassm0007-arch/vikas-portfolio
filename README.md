# Vikas S Mirji — Premium Developer Portfolio

A modern, high-performance developer portfolio engineered with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **React Three Fiber (Three.js)**.

Live at: [https://vikassmirji.dev](https://vikassmirji.dev)  
GitHub Profile: [https://github.com/vikassm0007-arch](https://github.com/vikassm0007-arch)

---

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom dark palette (`#08090D` background, `#14151B` surface, `#477BFF` blue, `#8B5CF6` violet)
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animations**: Framer Motion
- **Smooth Scrolling**: Lenis
- **Icons**: Lucide React + custom inline SVGs
- **Typography**: Google Fonts via `next/font` (`Space Grotesk` headings, `Inter` body)

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js `18.18+` or `20+` / `24+`
- npm or pnpm / yarn

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/vikassm0007-arch/portfolio.git
cd portfolio
npm install
```

### 3. Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Configure your Resend API Key for the contact form:
```env
RESEND_API_KEY=re_your_api_key_here
```
> **Note**: If `RESEND_API_KEY` is omitted, the contact form automatically and gracefully falls back to opening the sender's default mail client (`mailto:`) with pre-filled subject and body, ensuring no message is ever lost.

### 4. Running Locally
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build
Verify the production build and type checking:
```bash
npm run build
npm run start
```

---

## 🌐 Deploying to Vercel

The portfolio is optimized for zero-configuration deployment on **Vercel**:

1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Select your repository and import it.
4. In the **Environment Variables** section, add:
   - `RESEND_API_KEY`: *(Optional)* Your Resend API key for direct email delivery.
5. Click **Deploy**. Vercel will build and serve your portfolio globally on the Edge Network.

---

## 📝 User Customization Checklist

All content is managed through the single source of truth at `src/data/content.ts`. When new links or credentials become available, update them in that file:

- [ ] **Certificate Verification URLs**:
  - Open `src/data/content.ts` &rarr; `certificationsList`
  - Update `verifyUrl: null` to your actual credential URLs (e.g., `https://verify.onwingspan.com/...` or Cisco verification links). The "Verify" button will automatically render as soon as a URL is populated.
- [ ] **Project GitHub Repository URLs**:
  - Open `src/data/content.ts` &rarr; `projectsList`
  - Update `github: null` to your repository links for AccessAI, Digital Subsidy Platform, Scheme Check App, ETH Risk Engine, and Sudoku Solver as you make them public.
- [ ] **Contact Form Resend Domain**:
  - If you configure a custom domain in Resend, update the `from:` address in `src/app/api/contact/route.ts` from `onboarding@resend.dev` to your verified domain (e.g. `contact@vikassmirji.dev`).

---

## 📄 License
MIT &copy; Vikas S Mirji. All rights reserved.
