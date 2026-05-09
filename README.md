# 🚀 ReconcileFlow
### Industrial-Grade Financial Auditing: Stripe to QuickBooks Standard.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

**ReconcileFlow** คือเครื่องมือจัดการข้อมูลทางการเงินระดับสูงที่ออกแบบมาเพื่อลดความซับซ้อนในการกระทบยอด (Reconciliation) ระหว่าง **Stripe** และ **QuickBooks Online** โดยเน้นความแม่นยำสูงสุด (Zero-Error) และความเป็นส่วนตัวของข้อมูล (Privacy-First)

---

## 📖 Table of Contents
- [Core Value Proposition](#-core-value-proposition)
- [The Precision Engine](#-the-precision-engine)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Architecture Overview](#-architecture-overview)
- [Compliance & Standards](#-compliance--standards)
- [Deployment](#-deployment)

---

## ✨ Core Value Proposition
อ้างอิงจากงานวิจัยตลาดใน `docs/market_research.md` โปรเจกต์นี้ถูกสร้างขึ้นเพื่อแก้ปัญหาที่นักบัญชีต้องเสียเวลา 1-3 ชั่วโมงต่อเดือนในการจัดรูปแบบไฟล์:

- **🔒 Privacy-First**: ไม่มีการเก็บข้อมูลธุรกรรม (Transaction Data) ลงในฐานข้อมูลถาวร ข้อมูลของคุณจะถูกประมวลผลและส่งกลับทันที
- **⚖️ Accuracy Gate**: ระบบ **Hard Block** ที่จะไม่อนุญาตให้ส่งออกข้อมูลหากยอดเงินไม่สมดุล (`Revenue - Fees !== Net`)
- **⚡ 2-Click Conversion**: แปลงไฟล์ Stripe CSV เป็นรูปแบบ QuickBooks Banking Standard ได้ใน 2 คลิก
- **💎 High-Fidelity Preview**: พรีวิวข้อมูลในรูปแบบ Spreadsheet (Excel-Style) ก่อนดาวน์โหลดจริง

---

## ⚙️ The Precision Engine
เราใช้ระบบการตรวจสอบที่เรียกว่า **"Shadow Audit"** ซึ่งทำงานอยู่เบื้องหลังทุกการแปลงไฟล์:

1.  **Checksum Verification**: ตรวจสอบความถูกต้องของทุกแถวว่ายอด Gross หัก Fee แล้วเท่ากับ Net จริงหรือไม่
2.  **3-Column Standardization**: จัดรูปแบบไฟล์ให้อยู่ในมาตรฐานทองคำของ QuickBooks (**Date, Description, Amount**) เพื่อลดโอกาสการเกิด Error ตอนนำเข้า
3.  **Automatic Fee Splitting**: แยกรายการค่าธรรมเนียม Stripe ออกเป็นบรรทัดใหม่ให้อัตโนมัติ เพื่อให้ยอดในบัญชีธนาคารตรงกับรายการขายจริง

---

## 🛠 Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL via Prisma ORM
- **Authentication**: Supabase Auth
- **UI/UX**: Tailwind CSS + Shadcn UI + Lucide Icons
- **Animation**: Framer Motion / CSS Transitions (for Smooth UI)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL (หรือ Supabase instance)
- npm / pnpm / yarn

### 1. Clone the Repository
```bash
git clone https://github.com/MethasMP/ReconcileFlow.git
cd ReconcileFlow
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
สร้างไฟล์ `.env` ที่ Root Directory:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/reconcileflow"
NEXT_PUBLIC_SUPABASE_URL="your-supabase-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
```

### 4. Database Setup
```bash
npx prisma generate
npx prisma db push
```

### 5. Run Development Server
```bash
npm run dev
```
เปิดไปที่ [http://localhost:3000](http://localhost:3000)

---

## 📂 Architecture Overview

```text
├── src/
│   ├── app/                # Next.js App Router (Dashboard, History)
│   ├── components/         # Reusable UI Components (Spreadsheet Preview, etc.)
│   ├── lib/
│   │   ├── services/       # Core Logic (CSV Parser, QBO Converter)
│   │   ├── prisma.ts       # Database Client
│   │   └── supabase/       # Auth Configuration
│   └── utils/              # Helper Functions (Fingerprinting, Formatting)
├── docs/                   # Full Documentation (PRD, Design, Research)
├── scripts/                # Dev & Test Tools
└── prisma/                 # Database Schema & Migrations
```

---

## 📏 Compliance & Standards
เพื่อให้มั่นใจว่าข้อมูลของคุณใช้งานได้จริงในโลกการบัญชี:
- **QuickBooks Compatible**: หัวคอลัมน์ใช้ `Date`, `Description`, `Amount`
- **Date Standard**: ใช้รูปแบบ `MM/DD/YYYY` (US Standard)
- **Audit Ready**: ไฟล์ที่ได้จะมีการระบุ Transaction ID ของ Stripe ไว้ในคำอธิบายเพื่อการตรวจสอบย้อนกลับ (Traceability)

---

## 🚢 Deployment
โปรเจกต์นี้รองรับการ Deploy ทั้งแบบ **Vercel** (แนะนำ) และแบบ **Docker**:

**Docker Build:**
```bash
docker build -t reconcileflow .
docker run -p 3000:3000 reconcileflow
```

---

## 🤝 Contributing
โปรเจกต์นี้เป็นส่วนหนึ่งของการพัฒนาแบบ Agile หากต้องการร่วมพัฒนาหรือแจ้งบั๊ก กรุณาเปิด Issue ได้ที่ GitHub Repository นี้

## 📄 License
MIT License - Copyright (c) 2026 MethasMP
