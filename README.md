# 🌟 Nexis - Premium Thai E-Commerce Platform

Nexis is a modern, high-performance, fully bilingual e-commerce platform custom-tailored for the Thai market. Architected using **Next.js 15**, **Prisma 6**, and **SQLite**, it delivers a premium user experience combining localized translation, custom JWT authentication, lightweight routing middleware, and server-side relational database management.

---

## 🚀 Key Features

### 🇹🇭 Bilingual & Dynamic Localization (EN / TH)
* **Zero-Dependency Core**: Crafted without heavy i18n packages, relying on a lightweight server cookie lookup and client-side context hooks.
* **Smart Variable Interpolation**: Built-in template compiler to replace dynamic tokens inside static dictionaries (e.g. `{stock} left in stock` or `Search results for: "{query}"`).
* **Instant Switching**: Fully reactive language toggle component with instantaneous server-side cache refresh (`router.refresh()`).

### 🔒 Custom JWT Session Architecture
* **Lightweight Security**: Encrypted and signed tokens utilizing the high-performance **`jose`** library (avoiding heavy external authentication suites).
* **HttpOnly Session Cookies**: Session tokens are encrypted and written directly into secure, server-only cookies with a 7-day TTL.
* **Unified Middleware Route Shielding**: Automatic, seamless route-level guarding protecting:
  * `/admin` – Restricted strictly to verified administrative accounts.
  * `/cart`, `/checkout`, `/orders` – Restricted to logged-in users.
  * Guest paths (`/login`, `/register`) – Redirects authenticated users back to the storefront.

### ⚡ React Server Actions Mutations
* **Form-Validation Safety**: Secure schemas validated on the server using **Zod** before processing any database modifications.
* **Instant UI Synced Cache**: Automatic screen updates by invalidating Next.js layouts at the path level via `revalidatePath()`.

### 🛒 Complete Shopping & Order Flow
* **Interactive Storefront**: Rich product details page, keyword search, dynamic sorting (price, rating, date), and instant category filtering.
* **Session Cart Engine**: State-managed cart updates, quantity increments, and item removals saved continuously inside the relational schema.
* **Flexible Checkout & Delivery**: Form validating shipping parameters, calculating delivery fees (free delivery above ฿500.00 THB, otherwise ฿50.00 THB), and converting cart states into immutable orders.

### 📊 Comprehensive Administrator Dashboard
* **Growth Analytics**: Quick metrics showing total catalog items, total orders processed, active users registered, and overall revenue calculations (excluding canceled orders).
* **Inventory Control**: Live management tables to create new products, modify existing values, update category slugs, and adjust stock counts.
* **Order Fullfilment**: Interactive logs allowing admins to toggle order statuses between `PENDING`, `PAID`, `SHIPPED`, `DELIVERED`, and `CANCELLED`.

---

## 🛠️ Tech Stack & Dependencies

| Dependency | Purpose | Version |
| :--- | :--- | :--- |
| **Next.js** | Core React SSR framework & Router | `^15.3.0` |
| **React** | Front-end UI Rendering | `^19.1.0` |
| **Prisma** | Database ORM (Object-Relational Mapping) | `^6.5.0` |
| **SQLite** | Zero-config SQL relational database | *Local DB* |
| **Zod** | Input Schema Validation | `^3.24.0` |
| **Jose** | JWT Token Encryption & Cryptographic Signatures | `^6.0.0` |
| **BcryptJS** | Secure password hashing & verification | `^3.0.0` |
| **Tailwind CSS** | Premium utility-first responsive styling | `^3.4.0` |
| **TypeScript** | Type-safe script compiler | `^5.8.0` |

---

## 📂 Project Architecture

The directory structure follows Next.js App Router best practices, strictly separating database schemas, server mutations, UI rendering layers, and core helper utilities.

```text
Nexis/
├── prisma/
│   ├── dev.db               # SQLite database file
│   ├── schema.prisma        # Relational models & DB settings
│   └── seed.ts              # DB seeding script containing rich Thai demo datasets
├── public/
│   └── images/              # Dynamic asset placeholders (products/categories)
├── src/
│   ├── actions/             # React Server Actions (database mutations)
│   │   ├── admin.actions.ts # Product creation/updates, category additions, order statuses
│   │   ├── auth.actions.ts  # Customer registration, credentials authentication
│   │   ├── cart.actions.ts  # Add to cart, quantity changes, item deletions
│   │   └── order.actions.ts # Checkout validation, pricing engines, order creations
│   ├── app/                 # Next.js App Router (RSC & Client endpoints)
│   │   ├── (auth)/          # Authentication Route Group (Login/Register views)
│   │   ├── (shop)/          # E-Commerce Front Store Group (Catalog, Cart, Checkout, Orders)
│   │   ├── admin/           # Administrative Dashboard & tables
│   │   ├── api/             # API Router endpoints (Auth logout, locale controller)
│   │   ├── globals.css      # Core Tailwind styling & custom Thai fonts configuration
│   │   └── layout.tsx       # Root layout injecting localized HTML and Contexts
│   ├── components/          # Reusable Interface Modules
│   │   ├── layout/          # Core layouts (Responsive Navbar, Footer)
│   │   ├── product/         # Product grids and card components
│   │   └── ui/              # Atom buttons, badges, switcher, and input elements
│   ├── contexts/            # Client-side React State Contexts
│   │   └── language-context.tsx # Bilingual locale state, switching, and router sync
│   ├── lib/                 # Core Helper Libraries
│   │   ├── auth.ts          # JWT crypt signing, cookie management, session extraction
│   │   ├── i18n.ts          # Localization dictionaries, templating variables helper
│   │   ├── locale.ts        # Server-side cookie lookup
│   │   ├── prisma.ts        # Database client singleton pattern
│   │   ├── utils.ts         # Formatting currencies (THB) and localized Thai dates
│   │   └── validations.ts   # Unified Zod input validation schemas
│   ├── locales/             # Static translations (Dictionary files)
│   │   ├── en.ts            # English translations
│   │   └── th.ts            # Thai translations (Default language)
│   ├── middleware.ts        # Custom JWT-based route guard middleware
│   └── types/               # Common TypeScript interface definitions
```

---

## 🗄️ Database Schema Design

Nexis relies on a clean, relational structure modeled inside `prisma/schema.prisma`. 

```mermaid
erDiagram
    User ||--o| Cart : "owns"
    User ||--o{ Order : "places"
    Category ||--o{ Product : "contains"
    Product ||--o{ CartItem : "appears in"
    Product ||--o{ OrderItem : "appears in"
    Cart ||--o{ CartItem : "contains"
    Order ||--o{ OrderItem : "contains"

    User {
        string id PK
        string name "User's full name"
        string email UK "Unique credential email"
        string password "Hashed password"
        string role "USER or ADMIN"
        string phone "Default phone number"
        string address "Default shipping address"
        datetime createdAt
        datetime updatedAt
    }

    Category {
        string id PK
        string name "Category name"
        string slug UK "URL-friendly identifier"
        string image "Static cover URL"
        datetime createdAt
        datetime updatedAt
    }

    Product {
        string id PK
        string name "Product title"
        string description "Detailed copy text"
        float price "Unit cost in THB"
        string images "JSON array of image paths"
        string categoryId FK "Links to Category"
        int stock "Inventory quantity"
        float rating "Average score (0.0 to 5.0)"
        datetime createdAt
        datetime updatedAt
    }

    Cart {
        string id PK
        string userId FK UK "One-to-one mapping to User"
        datetime createdAt
        datetime updatedAt
    }

    CartItem {
        string id PK
        string cartId FK "Links to parent Cart"
        string productId FK "Links to associated Product"
        int quantity "Number of items in cart"
    }

    Order {
        string id PK
        string userId FK "Links to placing User"
        string status "PENDING, PAID, SHIPPED, DELIVERED, CANCELLED"
        float subtotal "Total of items"
        float shippingFee "Delivery fee (฿0.00 or ฿50.00)"
        float total "Final cost in THB"
        string address "Specific shipping address"
        string phone "Contact phone number"
        string note "Customer delivery instructions"
        datetime createdAt
        datetime updatedAt
    }

    OrderItem {
        string id PK
        string orderId FK "Links to parent Order"
        string productId FK "Links to Product"
        int quantity "Number of items ordered"
        float price "Price at time of purchase"
    }
```

---

## 🌐 Deeper Architectural Insights

### 1. Zero-Bloat Internationalization System
Instead of importing large third-party runtime bundles, Nexis implements standard, zero-dependency server/client i18n:
* **Storage**: The selected language code (`"th"` or `"en"`) is saved in a standard client-readable cookie named `nexis-locale` expiring in 1 year.
* **Server Resolution**: In server components, `getLocale()` retrieves this cookie, reads the exact static dictionary file, and resolves layouts securely:
  ```typescript
  // src/lib/locale.ts
  export async function getLocale(): Promise<Locale> {
    const cookieStore = await cookies();
    const value = cookieStore.get(LOCALE_COOKIE)?.value;
    return LOCALES.includes(value as Locale) ? (value as Locale) : DEFAULT_LOCALE;
  }
  ```
* **Client Translation Context**: The root layout wraps the DOM in `LanguageProvider`, which handles passing the loaded dictionary down to reactive client components, exposing a custom hook:
  ```typescript
  const { dict, setLocale } = useLanguage();
  console.log(dict.common.loading); // Returns the translated string
  ```

### 2. Custom Middleware Security Guard
Authentications are intercepted at the Edge level in `src/middleware.ts` using native, lightweight cookies.
* If a path begins with `/admin`, the middleware retrieves the `session` token, decodes it via the Web Crypto APIs in `jose`, checks `role === "ADMIN"`, and instantly redirects unauthorized users.
* Guest route blocking avoids flashing unauthenticated screens:
  ```typescript
  if ((pathname === "/login" || pathname === "/register") && isAuthenticated) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  ```

### 3. Server-Client State Synchronization
Every time a user alters items inside their shopping cart, checks out an order, or an admin changes catalog settings:
1. **Server Actions** process the mutation directly inside the SQLite database.
2. The action triggers `revalidatePath("/cart")` or `revalidatePath("/products")`.
3. Next.js marks the path's visual cache as stale.
4. The storefront components fetch fresh server HTML, and the browser DOM updates in-place seamlessly without ever forcing a full page reload!

---

## ⚙️ Local Setup & Installation

Follow these steps to configure your local SQLite database, seed mock products, and launch the development server.

### 1. Prerequisites
Ensure you have the following installed on your machine:
* **Node.js** (Version 18.0.0 or higher)
* **npm** or **yarn**

### 2. Clone and Install Dependencies
Navigate into your directory and install required npm packages:
```bash
npm install
```

### 3. Setup Environment Variables
Create a file named `.env` in the root directory (or review the default `.env` already present):
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="nexis-super-secret-key-change-in-production-2026"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### 4. Initialize and Seed the Relational Database
Run the helper setup script which pushes the schema, generates the local Prisma Client, and populates the database with default products, categories, and test accounts:
```bash
npm run setup
```

*Note: This command runs under-the-hood migrations:*
* `prisma db push` (Constructs tables inside `prisma/dev.db`)
* `prisma generate` (Generates type-safe database query types)
* `tsx prisma/seed.ts` (Seeds default product models)

### 5. Launch the Development Server
Start the Next.js local server:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** inside your browser to view the storefront!

---

## 🔑 Default Accounts (Seed Data)

Use these preset credentials to log in and test different storefront perspectives.

### 👤 Standard Customer Account
* **Role**: Standard Buyer (Access to custom carts, orders, and checkouts)
* **Email**: `user@nexis.com`
* **Password**: `user123`

### 🔑 Store Owner / Administrator Account
* **Role**: Admin (Full access to product catalogs, category managers, revenue metrics, and orders fullfilment)
* **Email**: `admin@nexis.com`
* **Password**: `admin123`
#   N e x i s  
 