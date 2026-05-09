---
name: ReconcileFlow Design System
colors:
  surface: '#FFFFFF'
  surface-dim: '#dcd8e6'
  surface-bright: '#fcf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f2ff'
  surface-container: '#f0ecfa'
  surface-container-high: '#eae6f4'
  surface-container-highest: '#e4e1ee'
  on-surface: '#1b1b24'
  on-surface-variant: '#464555'
  inverse-surface: '#302f39'
  inverse-on-surface: '#f3effd'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4c42e9'
  primary: '#493ee5'
  on-primary: '#ffffff'
  primary-container: '#635bff'
  on-primary-container: '#fefaff'
  inverse-primary: '#c3c0ff'
  secondary: '#4b41e1'
  on-secondary: '#ffffff'
  secondary-container: '#645efb'
  on-secondary-container: '#fffbff'
  tertiary: '#974100'
  on-tertiary: '#ffffff'
  tertiary-container: '#be5400'
  on-tertiary-container: '#fffaf9'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#321ed2'
  secondary-fixed: '#e2dfff'
  secondary-fixed-dim: '#c3c0ff'
  on-secondary-fixed: '#0f0069'
  on-secondary-fixed-variant: '#3323cc'
  tertiary-fixed: '#ffdbca'
  tertiary-fixed-dim: '#ffb68f'
  on-tertiary-fixed: '#331100'
  on-tertiary-fixed-variant: '#773200'
  background: '#F8FAFC'
  on-background: '#1b1b24'
  surface-variant: '#e4e1ee'
  success: '#10B981'
  warning: '#F59E0B'
  danger: '#EF4444'
  text-primary: '#1E293B'
  text-secondary: '#64748B'
  border: '#E2E8F0'
typography:
  display:
    fontFamily: inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h1:
    fontFamily: inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  h2:
    fontFamily: inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body:
    fontFamily: inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label:
    fontFamily: workSans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  container-max: 1200px
  gutter: 20px
---

# ReconcileFlow — PRD (Product Requirements Document)

## Stripe → QuickBooks Converter: One-Click Reconciliation

**Version:** 1.0-MVP
**Date:** May 5, 2026
**Status:** Ready for Development

---

## 1. Project Overview

**Product Name:** ReconcileFlow
**Tagline:** "Stripe to QuickBooks in One Click"
**What it does:** Upload a Stripe CSV export → get a QuickBooks-ready import file in 3 seconds. No formatting, no mapping, no duplicate headaches.

### The Problem We Solve

Every week, 500,000+ small business owners and bookkeepers waste 15-60 minutes manually reformatting Stripe CSV exports to match QuickBooks' import template. The issues are always the same:

- Date formats don't match (MM/DD/YYYY vs DD/MM/YYYY)
- Column names are wrong (`Amount` vs `Total Amount`)
- Stripe fees aren't separated from revenue
- Multi-currency transactions break the import
- Duplicate transactions appear after import
- Refunds and disputes are hard to categorize

**Current solutions fail because:**
- A2X charges $79/month and requires an accountant to set up
- Synder is slow at scale and costs $49/month
- Native QuickBooks integration creates duplicate transactions
- Manual CSV work drives people "insane" (direct quote from Reddit)

### Our Solution

ReconcileFlow is a **web-based CSV converter** that:
1. Accepts any Stripe CSV export (payouts, transactions, balance changes)
2. Intelligently maps, cleans, and transforms the data
3. Outputs a QuickBooks-ready IIF or CSV file
4. Handles fees, refunds, disputes, and foreign currency automatically
5. Takes **less than 10 seconds** from upload to download

**Pricing:** $15/month (Starter) | $29/month (Pro) — both with 14-day free trial

---

## 2. Competitive Advantage: Why We Win

### Competitor Weakness vs Our Strength

| Aspect | A2X ($79/mo) | Synder ($49/mo) | Native Integration (Free) | Manual CSV (Free) | **ReconcileFlow ($15/mo)** |
|---|---|---|---|---|---|
| **Setup Time** | 2-4 hours + accountant | 1-2 hours | 30 min | N/A | **2 minutes** |
| **Stripe Fees Handling** | ✅ Yes | ✅ Yes | ❌ Missing | ❌ Manual | **✅ Auto-separated** |
| **Duplicate Prevention** | ✅ Yes | ✅ Yes | ❌ No | ❌ No | **✅ Smart detection** |
| **Works Offline** | ❌ No | ❌ No | ❌ No | ✅ Yes | **✅ Yes — file-based** |
| **No API Required** | ❌ Needs API | ❌ Needs API | ❌ Needs API | ✅ No API | **✅ No API needed** |
| **One-Time Purchase** | ❌ Subscription only | ❌ Subscription only | ✅ Free | ✅ Free | **✅ Subscription OR one-time** |
| **Free Trial** | ❌ No | ✅ Yes | ✅ Free | ✅ Free | **✅ 14-day free trial** |
| **Pricing** | $79/month | $49/month | Free | Free (time cost) | **$15/month** |
| **Speed** | Real-time sync | Real-time sync | Delayed | 15-60 min/week | **10 seconds/file** |

### Our Unique Value Proposition (UVP)

> **"The only tool that converts Stripe to QuickBooks without API connections, without setup calls, and without breaking your books. Upload. Convert. Import. Done."**

### Key Differentiators

1. **No API Required** — Unlike A2X and Synder, we don't need API access to Stripe or QuickBooks. Users export CSV from Stripe, convert with us, import to QuickBooks. This means:
   - No security concerns about connecting financial accounts
   - No API rate limits
   - No broken connections when APIs change
   - Works for users who don't have admin API access

2. **Zero Setup** — No onboarding call, no accountant needed, no mapping configuration. Our engine auto-detects the Stripe CSV format and applies the correct transformation rules.

3. **Fee Intelligence** — We automatically identify and separate Stripe processing fees, refunds, chargebacks, and disputes into separate QuickBooks categories. Users get clean P&L statements without manual categorization.

4. **Duplicate Guard** — Our fingerprinting system detects transactions that already exist in QuickBooks (based on transaction ID + date + amount), preventing the duplicate revenue problem that plagues native integrations.

5. **Offline-First** — Because we're file-based, users can process data without internet after the page loads. No dependency on third-party API uptime.

---

## 3. Target Users & Personas

### Primary Persona: The Solo Bookkeeper

**Name:** Sarah, 34, Freelance Bookkeeper
**Context:** Manages books for 12 small business clients. 5 of them use Stripe.
**Pain Point:** Every month, she spends 3-4 hours reformatting Stripe CSVs for QuickBooks import.
**Current Workaround:** Excel macros that break every time Stripe changes their CSV format.
**Willingness to Pay:** "If it saves me 3 hours/month, I'd pay $20 easy. My time is worth $60/hour."

### Secondary Persona: The E-commerce Founder

**Name:** Marcus, 29, DTC Brand Owner
**Context:** Runs a $2M/year Shopify store using Stripe for payments.
**Pain Point:** His QuickBooks shows inflated revenue because Stripe fees aren't separated. At tax time, this creates a nightmare.
**Current Workaround:** Pays his accountant $400/month to fix it manually.
**Willingness to Pay:** "I pay more in accountant fees than this tool would cost."

### Tertiary Persona: The Micro-SaaS Founder

**Name:** Priya, 31, Indie Hacker
**Context:** Bootstrapped SaaS doing $30k MRR. Uses Stripe for subscriptions.
**Pain Point:** Stripe's subscription revenue recognition is complex. She needs to separate MRR from one-time payments.
**Current Workaround:** Google Sheets with formulas that are always slightly wrong.
**Willingness to Pay:** "$15/month is nothing compared to the stress of messed up books."

---

## 4. MVP Feature Scope (v1.0)

### Must-Have (Core MVP)

| # | Feature | Description | Priority |
|---|---|---|---|
| 1 | **Stripe CSV Upload** | Drag-and-drop or click-to-upload CSV/Excel files from Stripe Dashboard | P0 |
| 2 | **Auto-Format Detection** | Automatically detect Stripe CSV variant (payouts, transactions, balance) | P0 |
| 3 | **QuickBooks CSV Export** | Generate QBO-ready CSV with correct column headers and date formatting | P0 |
| 4 | **Fee Separation** | Automatically split gross amount, Stripe fees, and net amount into separate line items | P0 |
| 5 | **Date Format Normalization** | Convert any date format to MM/DD/YYYY (QuickBooks US standard) | P0 |
| 6 | **Currency Handling** | Preserve currency codes; flag multi-currency transactions for review | P0 |
| 7 | **Preview Before Download** | Show 5-row preview of converted data before user downloads | P0 |
| 8 | **User Authentication** | Email + password signup/login; magic link option | P0 |
| 9 | **Stripe Checkout Billing** | Subscribe to plan via Stripe Checkout; handle trial periods | P0 |
| 10 | **Usage Dashboard** | Show conversions used this month, plan limits, upgrade prompt | P1 |

### Should-Have (Post-MVP v1.1)

| # | Feature | Description | Priority |
|---|---|---|---|
| 11 | **Refund/Dispute Categorization** | Auto-tag refunds and disputes with proper QuickBooks account codes | P1 |
| 12 | **Duplicate Detection** | Compare against previous conversions to flag potential duplicates | P1 |
| 13 | **IIF Format Export** | Support legacy QuickBooks Desktop IIF format | P1 |
| 14 | **Multiple File Batch** | Upload and convert multiple CSVs in one operation | P1 |
| 15 | **Conversion History** | Store and re-download previous conversions for 30 days | P1 |

### Nice-to-Have (v1.2+)

| # | Feature | Description | Priority |
|---|---|---|---|
| 16 | **Direct QBO API Import** | Optional: connect QuickBooks API to import directly | P2 |
| 17 | **Stripe API Connect** | Optional: pull CSV directly from Stripe without manual export | P2 |
| 18 | **Advanced Reporting** | Monthly summary charts: revenue, fees, refunds by category | P2 |
| 19 | **Team/Client Management** | Bookkeeper plan: manage multiple client accounts | P2 |
| 20 | **White-Label Export** | Add user's company logo to export summary page | P3 |

---

## 5. Tech Stack

### Frontend

| Layer | Technology | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | SSR for SEO, API routes in one codebase, Vercel deployment |
| Language | TypeScript | Type safety reduces bugs in financial data processing |
| Styling | Tailwind CSS + shadcn/ui | Rapid UI development, consistent design system |
| State Management | React Hooks + Zustand | Lightweight, no Redux boilerplate |
| File Upload | react-dropzone | Industry standard drag-and-drop with progress |
| Data Table | TanStack Table | Powerful table for previewing converted data |
| Charts | Recharts | Revenue/fee visualization post-MVP |

### Backend

| Layer | Technology | Reason |
|---|---|---|
| Runtime | Node.js 20 | Native CSV/Excel processing, vast ecosystem |
| Framework | Next.js API Routes | Single codebase, serverless deployment |
| CSV Processing | PapaParse + csv-stringify | Fast client-side parsing, server-side generation |
| Excel Processing | SheetJS (xlsx) | Parse .xlsx exports from Stripe |
| Data Validation | Zod | Schema validation for all inputs |
| File Storage | AWS S3 (temporary) | 24-hour storage for conversion files |
| Database | PostgreSQL (Neon) | User accounts, conversion history, subscription status |
| ORM | Prisma | Type-safe database queries, easy migrations |
| Authentication | NextAuth.js (Auth.js) | Email/password, magic link, session management |
| Payments | Stripe Checkout + Stripe Billing | Subscription management, trial handling, invoices |

### DevOps & Infrastructure

| Layer | Technology | Reason |
|---|---|---|
| Hosting | Vercel Pro | Edge network, zero-config deployment, analytics |
| Database Hosting | Neon (Serverless Postgres) | Scale-to-zero, branching for staging |
| File Storage | AWS S3 + CloudFront | Reliable, cheap, CDN delivery |
| Email | Resend | Transactional emails (magic links, receipts) |
| Monitoring | Vercel Analytics + Sentry | Performance tracking, error monitoring |
| Domain | reconcileflow.com | Primary domain |

---

## 6. System Architecture

### High-Level Flow

```
User Uploads Stripe CSV
       ↓
Frontend validates file (type, size < 10MB)
       ↓
Frontend parses CSV with PapaParse (client-side preview)
       ↓
User reviews 5-row preview, clicks "Convert"
       ↓
Backend receives file + options
       ↓
Backend runs Transformation Engine
       ↓
Backend generates QuickBooks-ready CSV
       ↓
File stored in S3 (24h TTL)
       ↓
User downloads file
       ↓
User imports into QuickBooks
```

### Architecture Diagram (Textual)

```
┌─────────────────────────────────────────────────────────────┐
│                        USER BROWSER                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ React App    │  │ File Upload  │  │ Data Preview     │   │
│  │ (Next.js)    │  │ (Dropzone)   │  │ (TanStack Table) │   │
│  └──────┬───────┘  └──────┬───────┘  └────────┬─────────┘   │
└─────────┼─────────────────┼──────────────────┼──────────────┘
          │                 │                  │
          ↓                 ↓                  ↓
┌─────────────────────────────────────────────────────────────┐
│                    VERCEL EDGE / SERVERLESS                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ API Routes   │  │ Auth         │  │ Stripe Billing   │   │
│  │ (Next.js)    │  │ (NextAuth)   │  │ (Checkout)       │   │
│  └──────┬───────┘  └─────────────┘  └──────────────────┘   │
└─────────┼────────────────────────────────────────────────────┘
          │
          ↓
┌─────────────────────────────────────────────────────────────┐
│              TRANSFORMATION ENGINE (Node.js)               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ Format       │  │ Fee          │  │ Duplicate        │  │
│  │ Detector     │  │ Separator    │  │ Detection        │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
└─────────────────────────────────────────────────────────────┘
          │
          ↓
┌─────────────────────────────────────────────────────────────┐
│                    DATA LAYER                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ Neon Postgres│  │ AWS S3       │  │ Stripe API       │   │
│  │ (Users/Subs) │  │ (Temp Files) │  │ (Payments)       │   │
│  └──────────────┘  └──────────────┘  └──────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 7. Data Flow & File Processing Pipeline

### Step 1: File Upload (Frontend)

```typescript
// File validation rules
const ALLOWED_TYPES = [
  'text/csv',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

// PapaParse configuration for preview
const PARSE_CONFIG = {
  header: true,
  preview: 5, // Show first 5 rows
  skipEmptyLines: true,
  transformHeader: (header: string) => header.trim().toLowerCase(),
};
```

### Step 2: Format Detection (Backend)

The engine detects which Stripe CSV variant was uploaded:

| Stripe Export Type | Detected By | Typical Columns |
|---|---|---|
| **Transactions** | `id` starts with `pi_` or `ch_` | id, amount, currency, created, description |
| **Payouts** | Contains `arrival_date` | id, amount, arrival_date, status |
| **Balance Changes** | Contains `reporting_category` | id, amount, fee, net, reporting_category |
| **Refunds** | `object` = `refund` | id, amount, charge, reason, status |

### Step 3: Column Mapping (The Core Engine)

```typescript
// Stripe → QuickBooks column mapping
const STRIPE_TO_QBO_MAP = {
  // Source: Stripe column → Target: QuickBooks column
  'id': 'Trans ID',
  'created': 'Date',
  'description': 'Memo',
  'amount': 'Amount',
  'currency': 'Currency',
  'status': 'Status',
  'customer_name': 'Name',
  'customer_email': 'Email',
  // Fee handling
  'fee': 'Stripe Fee',
  'net': 'Net Amount',
};

// Date format transformation
function normalizeDate(stripeDate: string): string {
  // Stripe exports can be: Unix timestamp, ISO 8601, or MM/DD/YYYY
  // Output: MM/DD/YYYY for QuickBooks US
  const date = new Date(stripeDate);
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}

// Amount formatting (QuickBooks expects positive/negative conventions)
function normalizeAmount(amount: number, type: string): number {
  // Refunds and disputes should be negative
  if (type === 'refund' || type === 'dispute') {
    return -Math.abs(amount);
  }
  return Math.abs(amount);
}
```

### Step 4: Fee Separation Logic

This is the **most critical feature**. Stripe reports gross amount, but QuickBooks needs fees separated.

```typescript
interface TransactionRow {
  id: string;
  created: string;
  description: string;
  amount: number;      // Gross amount (what customer paid)
  fee: number;         // Stripe fee (negative)
  net: number;         // Net deposited to bank
  currency: string;
  status: string;
}

function separateFees(row: TransactionRow): QuickBooksRow[] {
  const rows: QuickBooksRow[] = [];
  
  // Row 1: The sale (positive amount)
  rows.push({
    'Trans ID': row.id,
    'Date': normalizeDate(row.created),
    'Memo': row.description,
    'Name': row.customer_name || 'Stripe Customer',
    'Account': 'Sales Revenue',
    'Amount': row.amount,
    'Currency': row.currency,
  });
  
  // Row 2: The fee (negative amount, separate account)
  if (row.fee !== 0) {
    rows.push({
      'Trans ID': `${row.id}-fee`,
      'Date': normalizeDate(row.created),
      'Memo': `Stripe fee for ${row.description}`,
      'Name': 'Stripe',
      'Account': 'Stripe Fees Expense',
      'Amount': -Math.abs(row.fee),
      'Currency': row.currency,
    });
  }
  
  return rows;
}
```

### Step 5: Duplicate Detection (v1.1 Enhancement)

```typescript
function generateFingerprint(row: TransactionRow): string {
  // Create unique hash from transaction characteristics
  return crypto.createHash('md5')
    .update(`${row.id}-${row.created}-${row.amount}-${row.currency}`)
    .digest('hex');
}

async function checkDuplicate(fingerprint: string, userId: string): Promise<boolean> {
  const existing = await prisma.conversionRow.findFirst({
    where: { fingerprint, userId },
  });
  return !!existing;
}
```

---

## 8. Database Schema (Prisma)

```prisma
// schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  password      String?   // Hashed (bcrypt)
  emailVerified DateTime?
  image         String?
  
  // Subscription
  stripeCustomerId   String?   @unique
  stripeSubscriptionId String?  @unique
  plan               Plan      @default(FREE)
  status             SubscriptionStatus @default(INACTIVE)
  trialEndsAt        DateTime?
  
  // Usage tracking
  conversionsUsed  Int @default(0)
  conversionsLimit Int @default(20) // Free tier
  
  // Relations
  conversions Conversion[]
  accounts    Account[]
  sessions    Session[]
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?
  
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model Conversion {
  id          String   @id @default(cuid())
  userId      String
  
  // File info
  originalName    String
  fileSize        Int
  fileType        String
  s3Key           String   @unique
  
  // Stripe metadata
  stripeFormat    StripeFormat // TRANSACTIONS | PAYOUTS | BALANCE | REFUNDS
  rowCount        Int
  totalAmount     Decimal  @db.Decimal(12, 2)
  totalFees       Decimal  @db.Decimal(12, 2)
  currency        String?
  
  // Status
  status          ConversionStatus @default(PENDING)
  
  // Output
  outputS3Key     String?
  
  // Duplicate tracking (v1.1)
  fingerprints    String[]
  
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@index([userId, createdAt])
}

enum Plan {
  FREE
  STARTER
  PRO
  AGENCY
}

enum SubscriptionStatus {
  INACTIVE
  TRIAL
  ACTIVE
  PAST_DUE
  CANCELED
}

enum StripeFormat {
  TRANSACTIONS
  PAYOUTS
  BALANCE
  REFUNDS
  UNKNOWN
}

enum ConversionStatus {
  PENDING
  PROCESSING
  COMPLETED
  FAILED
}
```

---

## 9. API Specification

### Authentication Endpoints

```
POST /api/auth/signup
Body: { email, password, name }
Response: { user, message: "Check your email" }

POST /api/auth/login
Body: { email, password }
Response: { user, session }

POST /api/auth/magic-link
Body: { email }
Response: { message: "Magic link sent" }
```

### Conversion Endpoints

```
POST /api/conversions/upload
Headers: Authorization: Bearer <token>
Content-Type: multipart/form-data
Body: { file: File, options: { dateFormat?: "US" | "EU", accountName?: string } }
Response: { 
  conversionId: string, 
  preview: Array<Record>, 
  detectedFormat: StripeFormat,
  rowCount: number 
}

POST /api/conversions/:id/process
Headers: Authorization: Bearer <token>
Body: { confirm: true }
Response: { 
  downloadUrl: string, 
  expiresAt: string, 
  fileName: string,
  summary: { totalRows, totalRevenue, totalFees }
}

GET /api/conversions
Headers: Authorization: Bearer <token>
Query: { page?: number, limit?: number }
Response: { conversions: Array<Conversion>, total: number }

GET /api/conversions/:id/download
Headers: Authorization: Bearer <token>
Response: { downloadUrl: string } // Presigned S3 URL
```

### Billing Endpoints

```
GET /api/billing/plans
Response: { plans: Array<{ id, name, price, features, limits }> }

POST /api/billing/checkout
Headers: Authorization: Bearer <token>
Body: { priceId: string }
Response: { checkoutUrl: string }

GET /api/billing/portal
Headers: Authorization: Bearer <token>
Response: { portalUrl: string }

POST /api/billing/webhook
Headers: Stripe-Signature: <signature>
Body: { Stripe webhook payload }
Response: { received: true }
```

### User/Usage Endpoints

```
GET /api/user/me
Headers: Authorization: Bearer <token>
Response: { user: User, usage: { conversionsUsed, conversionsLimit, percentUsed } }
```

---

## 10. UI/UX Design Guide

### Design Principles

1. **Speed First** — Every action should complete in < 2 seconds (except file upload)
2. **No Jargon** — Use language a non-accountant understands. "Convert" not "Reconcile."
3. **Trust Signals** — Show preview before download, explain what we changed
4. **Error Recovery** — When something fails, tell user exactly what to do
5. **Mobile-Ready** — Bookkeepers check books on tablets too

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| Primary | `#635BFF` | Stripe purple — familiar, trustworthy |
| Primary Dark | `#4F46E5` | Buttons, active states |
| Success | `#10B981` | Success states, converted files |
| Warning | `#F59E0B` | Preview warnings, duplicates |
| Danger | `#EF4444` | Errors, failed conversions |
| Background | `#F8FAFC` | Page background |
| Surface | `#FFFFFF` | Cards, modals |
| Text Primary | `#1E293B` | Headlines |
| Text Secondary | `#64748B` | Descriptions |
| Border | `#E2E8F0` | Dividers, input borders |

### Typography

- **Headings:** Inter, 600-700 weight
- **Body:** Inter, 400 weight
- **Monospace:** JetBrains Mono (for data preview)

### Key Screens

#### Screen 1: Landing Page (Public)

```
┌─────────────────────────────────────────────────────────┐
│  [Logo] ReconcileFlow    How it works  Pricing  Login │
├─────────────────────────────────────────────────────────┤
│                                                         │
│    Convert Stripe CSV to QuickBooks in One Click      │
│                                                         │
│    No API connections. No setup calls. No broken       │
│    books. Just upload, convert, import. Done.           │
│                                                         │
│         [Upload Your Stripe CSV — Free Trial]           │
│                                                         │
│    ✓ Fees auto-separated    ✓ Duplicate detection     │
│    ✓ No API required        ✓ 10-second conversion     │
│                                                         │
│    Used by 1,000+ bookkeepers and small businesses    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### Screen 2: Upload (Authenticated)

```
┌─────────────────────────────────────────────────────────┐
│  ReconcileFlow                                [User ▼] │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Convert Stripe CSV                                     │
│  15 conversions remaining this month (Starter plan)    │
│                                                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │                                                  │   │
│  │     📄 Drop Stripe CSV here or click to upload   │   │
│  │                                                  │   │
│  │     Supports: .csv, .xlsx (Stripe exports)       │   │
│  │     Max file size: 10MB                          │   │
│  │                                                  │   │
│  └──────────────────────────────────────────────────┘   │
│                                                         │
│  Options:                                               │
│  [ ] Separate Stripe fees into expense account          │
│  [ ] Detect and flag duplicate transactions             │
│  [ ] Convert dates to MM/DD/YYYY format                 │
│                                                         │
│  Last conversion: 3 minutes ago → 245 rows processed   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### Screen 3: Preview

```
┌─────────────────────────────────────────────────────────┐
│  ← Back to Upload          Conversion Preview           │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Detected: Stripe Transactions Export (2,450 rows)       │
│                                                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Date      │ Name       │ Memo        │ Amount  │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ 05/01/26  │ John Doe   │ Invoice 123 │ $150.00 │ ✅ │
│  │ 05/01/26  │ Stripe     │ Fee for...  │ -$4.65  │ 💰 │
│  │ 05/02/26  │ Jane Smith │ Subscription│ $29.00  │ ✅ │
│  │ 05/02/26  │ Stripe     │ Fee for...  │ -$0.89  │ 💰 │
│  │ 05/03/26  │ ⚠️ REFUND  │ Invoice 120 │ -$75.00 │ ⚠️ │
│  └──────────────────────────────────────────────────┘   │
│                                                         │
│  Summary: 2,450 rows → 4,900 QuickBooks rows          │
│  Revenue: $45,230.00  |  Fees: -$1,456.00  |  Net: $43,774.00 │
│                                                         │
│  [ Download QuickBooks CSV ]  [ Adjust Options ]      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### Screen 4: Conversion History

```
┌─────────────────────────────────────────────────────────┐
│  ReconcileFlow                                [User ▼] │
├─────────────────────────────────────────────────────────┤
│  Conversion History                                     │
│                                                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Date     │ File           │ Rows  │ Status │ Action│   │
│  ├──────────────────────────────────────────────────┤   │
│  │ May 5    │ stripe_may.csv │ 2,450 │ ✅ Done │ ↓    │   │
│  │ May 1    │ stripe_apr.csv │ 1,890 │ ✅ Done │ ↓    │   │
│  │ Apr 15   │ payouts.csv    │   45  │ ✅ Done │ ↓    │   │
│  └──────────────────────────────────────────────────┘   │
│                                                         │
│  Need more? Upgrade to Pro for unlimited conversions →  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 11. File Processing Engine (Deep Dive)

### The Conversion Pipeline

```
Input: Stripe CSV (any format variant)
  │
  ├─→ [Parser] Detect format, validate headers
  │
  ├─→ [Cleaner] Remove empty rows, trim whitespace, standardize dates
  │
  ├─→ [Classifier] Categorize each row: Sale | Fee | Refund | Dispute | Payout
  │
  ├─→ [Transformer] Map to QuickBooks schema, split fees, handle signs
  │
  ├─→ [Validator] Ensure all required fields present, amounts are valid numbers
  │
  ├─→ [Formatter] Generate output CSV with correct encoding (UTF-8 BOM for Excel)
  │
  └─→ [Output] QuickBooks-ready CSV file
```

### Format Detection Logic

```typescript
function detectStripeFormat(headers: string[], sampleRow: Record<string, string>): StripeFormat {
  const headerSet = new Set(headers.map(h => h.toLowerCase()));
  
  // Transactions export
  if (headerSet.has('id') && (headerSet.has('amount') || headerSet.has('amount_captured'))) {
    if (sampleRow.id?.startsWith('pi_') || sampleRow.id?.startsWith('ch_')) {
      return StripeFormat.TRANSACTIONS;
    }
  }
  
  // Payouts export
  if (headerSet.has('arrival_date') || headerSet.has('payout_id')) {
    return StripeFormat.PAYOUTS;
  }
  
  // Balance changes
  if (headerSet.has('reporting_category') || headerSet.has('balance_transaction_id')) {
    return StripeFormat.BALANCE;
  }
  
  // Refunds
  if (sampleRow.object === 'refund' || headerSet.has('charge_id')) {
    return StripeFormat.REFUNDS;
  }
  
  return StripeFormat.UNKNOWN;
}
```

### QuickBooks Output Format

We generate **two CSV variants** based on user preference:

#### Option A: Standard Import (Recommended)

```csv
Trans ID,Date,Memo,Name,Account,Amount,Currency
pi_123,05/01/2026,Invoice 123,John Doe,Sales Revenue,150.00,USD
pi_123-fee,05/01/2026,Stripe fee,Stripe,Stripe Fees Expense,-4.65,USD
pi_124,05/02/2026,Subscription,Jane Smith,Sales Revenue,29.00,USD
```

#### Option B: Journal Entry Format (For Accountants)

```csv
Journal No,Date,Account,Debit,Credit,Memo
JE-001,05/01/2026,Sales Revenue,0.00,150.00,Invoice 123
JE-001,05/01/2026,Stripe Fees Expense,4.65,0.00,Stripe fee
JE-001,05/01/2026,Bank Account,145.35,0.00,Net deposit
```

---

## 12. Authentication & Billing

### Authentication Flow

**Option 1: Email + Password (Default)**

```
User enters email + password
  → Backend validates with Zod schema
  → Password hashed with bcrypt (10 rounds)
  → User record created in Postgres
  → JWT session cookie set (httpOnly, secure, sameSite)
  → Redirect to dashboard
```

**Option 2: Magic Link (Low-friction)**

```
User enters email
  → Backend generates signed token (expires in 1 hour)
  → Email sent via Resend with magic link
  → User clicks link → token validated → session created
  → Redirect to dashboard
```

### Billing Flow (Stripe)

```
User clicks "Upgrade to Starter"
  → Backend creates Stripe Checkout Session
  → User redirected to Stripe-hosted checkout page
  → User completes payment
  → Stripe sends webhook to /api/billing/webhook
  → Backend updates User.plan = STARTER, status = ACTIVE
  → User redirected to success page
```

### Subscription Plans

| Plan | Price | Conversions/Month | Features |
|---|---|---|---|
| **Free** | $0 | 20 conversions | Basic CSV → QBO, 24h file storage |
| **Starter** | $15/mo | 100 conversions | All formats, fee separation, 30-day history |
| **Pro** | $29/mo | Unlimited | Batch uploads, IIF export, duplicate detection, priority support |
| **Agency** | $79/mo | Unlimited | 5 team members, client management, white-label exports |

### Trial Handling

- All paid plans start with **14-day free trial**
- No credit card required to start trial
- During trial: full access to all plan features
- 3 days before trial ends: email reminder
- After trial: prompt to add payment method or downgrade to Free

---

## 13. Deployment Plan

### Phase 1: Development Environment (Day 1-3)

```bash
# Setup
npx create-next-app@latest reconcileflow --typescript --tailwind --app
npm install @prisma/client prisma next-auth zod stripe papaparse csv-stringify
npm install -D @types/papaparse

# Database
npx prisma init
# Configure DATABASE_URL in .env
npx prisma db push
npx prisma generate
```

### Phase 2: Local Development (Day 4-14)

```bash
# Run dev server
npm run dev

# Local URLs:
# - App: http://localhost:3000
# - API: http://localhost:3000/api/*
```

### Phase 3: Staging Deployment (Day 15-17)

```bash
# Vercel CLI
npm i -g vercel
vercel --target=preview

# Staging URL: https://staging.reconcileflow.com
# Test with: Stripe test CSVs, QuickBooks test company file
```

### Phase 4: Production Deployment (Day 18-21)

```bash
# Production deploy
vercel --target=production --prod

# Domain: https://reconcileflow.com
# DNS: Point A record to Vercel
# SSL: Auto-provisioned by Vercel
```

### Environment Variables

```
# Database
DATABASE_URL="postgresql://user:pass@neon.host/db?sslmode=require"

# Auth
NEXTAUTH_URL="https://reconcileflow.com"
NEXTAUTH_SECRET="random-32-char-string"

# Stripe
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_..."
STRIPE_PRICE_STARTER="price_..."
STRIPE_PRICE_PRO="price_..."
STRIPE_PRICE_AGENCY="price_..."

# AWS S3
AWS_ACCESS_KEY_ID="AKIAXXXXX"
AWS_SECRET_ACCESS_KEY="XXXXX"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="reconcileflow-uploads"

# Email
RESEND_API_KEY="re_..."
FROM_EMAIL="hello@reconcileflow.com"
```

---

## 14. Testing Strategy

### Unit Tests (Jest)

```typescript
// __tests__/engine/transformer.test.ts

describe('Stripe to QuickBooks Transformer', () => {
  it('should separate fees correctly', () => {
    const input = { id: 'pi_123', amount: 100, fee: 3.20, net: 96.80 };
    const result = separateFees(input);
    expect(result).toHaveLength(2);
    expect(result[0].Amount).toBe(100);
    expect(result[1].Amount).toBe(-3.20);
  });
  
  it('should handle refunds as negative', () => {
    const input = { id: 're_123', amount: 50, type: 'refund' };
    const result = transformRow(input);
    expect(result.Amount).toBe(-50);
  });
  
  it('should normalize US dates', () => {
    expect(normalizeDate('2026-05-01')).toBe('05/01/2026');
    expect(normalizeDate('01/05/2026')).toBe('01/05/2026');
  });
});
```

### Integration Tests (Playwright)

```typescript
// e2e/conversion.spec.ts

test('full conversion flow', async ({ page }) => {
  // Login
  await page.goto('/login');
  await page.fill('[name="email"]', 'test@example.com');
  await page.fill('[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  
  // Upload
  await page.goto('/dashboard');
  const fileInput = await page.locator('input[type="file"]');
  await fileInput.setInputFiles('test/fixtures/stripe_transactions.csv');
  
  // Preview appears
  await expect(page.locator('text=Conversion Preview')).toBeVisible();
  
  // Convert
  await page.click('text=Convert to QuickBooks');
  
  // Download ready
  await expect(page.locator('text=Download Ready')).toBeVisible();
});
```

### Test Fixtures

We maintain a library of **real Stripe CSV exports** (anonymized) for testing:

| Fixture | Rows | Description |
|---|---|---|
| `stripe_transactions_100.csv` | 100 | Standard transactions |
| `stripe_payouts_50.csv` | 50 | Payout records |
| `stripe_refunds_20.csv` | 20 | Refund records |
| `stripe_mixed_1000.csv` | 1000 | Mixed transactions + refunds |
| `stripe_multicurrency.csv` | 75 | EUR, GBP, JPY transactions |

---

## 15. Security & Compliance

### Data Security

1. **No Financial Data Storage** — We don't store credit card numbers, bank accounts, or sensitive financial data. We only store:
   - User email and name
   - Conversion metadata (row counts, amounts, file names)
   - Temporary files in S3 (deleted after 24-72 hours)

2. **Encryption at Rest** — S3 files encrypted with AES-256
3. **Encryption in Transit** — HTTPS/TLS 1.3 everywhere
4. **Session Security** — HttpOnly cookies, CSRF protection

### Privacy

1. **No Third-Party Tracking** — No Google Analytics, no Facebook Pixel. We use Vercel Analytics (privacy-first, no cookies).
2. **GDPR Compliance** — Users can export or delete all their data from settings.
3. **No Data Sharing** — We don't sell, share, or train AI models on user data.

### Compliance Notes

- We are **not** a payment processor. Stripe handles all payments.
- We are **not** a bank or financial institution. We're a data transformation tool.
- Users are responsible for verifying data accuracy before importing to QuickBooks.
- We display a disclaimer: "Always verify your converted data before importing to QuickBooks."

---

## 16. MVP Development Timeline (21 Days)

### Week 1: Foundation (Days 1-7)

| Day | Task | Deliverable |
|---|---|---|
| 1 | Setup project, database, auth | Repo with Next.js + Prisma + NextAuth |
| 2 | Build signup/login pages | Auth flow working |
| 3 | Stripe integration (Checkout + Webhooks) | Billing system ready |
| 4 | File upload component | Drag-and-drop UI |
| 5 | CSV parser (client-side preview) | Preview table showing first 5 rows |
| 6 | Backend conversion engine v1 | Basic Stripe → QBO transformation |
| 7 | Download + file storage | S3 upload + presigned download URL |

### Week 2: Core Features (Days 8-14)

| Day | Task | Deliverable |
|---|---|---|
| 8 | Fee separation logic | Fees split into separate rows |
| 9 | Format detection (all Stripe variants) | Auto-detect transactions/payouts/refunds |
| 10 | Dashboard + conversion history | History table with re-download |
| 11 | Preview improvements | Color-coded rows (green=sale, red=fee, orange=refund) |
| 12 | Landing page + marketing copy | reconcileflow.com homepage |
| 13 | Testing + bug fixes | All tests passing |
| 14 | Stripe fee handling edge cases | Disputes, chargebacks, partial refunds |

### Week 3: Polish & Launch (Days 15-21)

| Day | Task | Deliverable |
|---|---|---|
| 15 | Usage tracking + limits | Counter showing conversions used |
| 16 | Email system (Resend) | Welcome email, trial reminder |
| 17 | Duplicate detection (basic) | Flag potential duplicates |
| 18 | Performance optimization | Conversion completes in < 5 seconds |
| 19 | Security audit | Check auth, file access, rate limiting |
| 20 | Staging deployment + QA | staging.reconcileflow.com tested |
| 21 | Production launch 🚀 | reconcileflow.com live |

---

## 17. Post-MVP Roadmap

### v1.1 (Month 2) — The Accountant Release

- [ ] IIF format export (QuickBooks Desktop support)
- [ ] Batch upload (multiple files at once)
- [ ] Duplicate detection with fingerprinting
- [ ] Conversion history extended to 90 days
- [ ] Team invites (2 members on Pro)

### v1.2 (Month 3) — The Integration Release

- [ ] Optional Stripe API connection (auto-pull CSV)
- [ ] Optional QuickBooks API import (push directly)
- [ ] Monthly summary report (revenue, fees, refunds)
- [ ] Xero export format
- [ ] Multi-currency auto-conversion

### v1.3 (Month 4) — The Agency Release

- [ ] White-label exports
- [ ] Client management dashboard
- [ ] 5 team members on Agency plan
- [ ] API for developers
- [ ] Zapier integration

### v2.0 (Month 6) — The Platform Release

- [ ] Support for Square, PayPal, Adyen exports
- [ ] AI-powered categorization
- [ ] Advanced reporting dashboard
- [ ] Mobile app (iOS/Android)
- [ ] Partnership with accounting firms

---

## 18. Success Metrics & KPIs

### North Star Metric
**Monthly Active Converters (MAC)** — Users who complete at least 1 conversion in a month

### Primary Metrics

| Metric | Target (Month 1) | Target (Month 3) | Target (Month 6) |
|---|---|---|---|
| Signups | 200 | 1,000 | 5,000 |
| Trial-to-Paid Rate | 15% | 20% | 25% |
| Monthly Churn | < 10% | < 8% | < 5% |
| MRR | $500 | $5,000 | $25,000 |
| Conversions/Month | 1,000 | 10,000 | 50,000 |
| Support Tickets | < 5% of users | < 3% | < 2% |
| NPS Score | > 30 | > 40 | > 50 |

### Secondary Metrics

- **Time-to-Convert:** Median time from upload to download (target: < 10 seconds)
- **Conversion Success Rate:** % of files that convert without errors (target: > 98%)
- **Feature Usage:** Which options are toggled most (fees, duplicates, date format)
- **Traffic Sources:** Where signups come from (Reddit, SEO, Product Hunt, referral)

---

## 19. Appendix: QuickBooks Import Guide (For Users)

We provide a built-in help modal that teaches users how to import the converted file:

### QuickBooks Online

1. Go to **Transactions** → **Bank Transactions**
2. Click **Upload from file**
3. Select your downloaded CSV from ReconcileFlow
4. Map the columns if prompted (usually auto-mapped)
5. Click **Import**

### QuickBooks Desktop

1. Go to **File** → **Utilities** → **Import** → **Excel Files**
2. Select **Transactions** → **Journal Entries**
3. Browse to your converted CSV
4. Map the fields and click **Import**

---

## 20. Decision Log

| Date | Decision | Reason |
|---|---|---|
| May 5, 2026 | File-based (not API) approach | Faster to build, no security concerns, works immediately |
| May 5, 2026 | CSV-first (not IIF-first) | 80% of target users use QuickBooks Online |
| May 5, 2026 | $15/month Starter pricing | 1/5 of A2X price, clear ROI for users |
| May 5, 2026 | 14-day free trial | Industry standard, reduces friction |
| May 5, 2026 | Next.js + Vercel stack | Fastest path to production, team familiarity |
| May 5, 2026 | No AI in MVP | Solves clear problem without complexity; add later |

---

**Document Owner:** Product Lead
**Review Cycle:** Every 2 weeks during MVP development
**Distribution:** Engineering, Design, Marketing

---

*Ready to build. Let's make reconciliation flow.*
