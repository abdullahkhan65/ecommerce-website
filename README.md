# 🛍️ E-Commerce Clothing Store (MVP)

A modern, full-stack e-commerce platform with a **Gen Z consumer experience** and an **elder-friendly admin panel**. Built to run **100% FREE** on cloud platforms.

## ✨ Features

### Consumer Site (Gen Z Experience)
- 🎨 Animated hero landing page
- 🔍 Product browsing with filters (price, size, color, category)
- 🖼️ Image galleries with zoom
- 🛒 Shopping cart with real-time updates
- ⭐ Product reviews and ratings
- 📱 Mobile-first responsive design
- ⚡ Smooth animations and micro-interactions
- 🔐 User authentication (JWT)

### Admin Panel (Elder-Friendly)
- 📊 **Large text** (24px-60px fonts)
- 🎯 **Step-by-step wizard** for adding products
- 🔲 **Big buttons** and high contrast
- 📝 **Clear instructions** at every step
- ✅ **Simple dashboard** with large stats
- 🖱️ **Easy product management** (view, edit, delete)

## 🏗️ Tech Stack

### Backend
- **NestJS** (TypeScript)
- **MongoDB** (Mongoose)
- **JWT Authentication** (Passport.js)
- **Cloudinary** (Image CDN)
- **Rate Limiting** & Input Validation

### Frontend
- **Next.js 14** (App Router, SSR)
- **React 18** + TypeScript
- **TailwindCSS** (Utility-first styling)
- **Framer Motion** (Animations)
- **TanStack Query** (Data fetching)
- **Zustand** (State management)

## 💰 Cost: **$0/month**

All services used are **100% free**:

| Service | Free Tier | Usage |
|---------|-----------|-------|
| **Render** | Free | Backend API (sleeps after 15min inactivity) |
| **Vercel** | Free | Frontend hosting (unlimited bandwidth) |
| **MongoDB Atlas** | 512MB | Database |
| **Cloudinary** | 25GB/month | Image storage & CDN |
| **GitHub** | Free | Code repository |

**Total: $0/month** 🎉

## 🚀 Quick Start (Step by Step)

### Prerequisites
- Node.js 18+ installed
- Git installed
- GitHub account
- Text editor (VS Code recommended)

---

## 📦 Part 1: Setup Free Services

### 1. MongoDB Atlas (Database)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free"
3. Create account (Google sign-in works)
4. Create a **FREE M0 cluster**:
   - Cloud Provider: AWS
   - Region: Choose closest to you
   - Cluster Name: `ecommerce`
5. **Security Setup**:
   - Create database user (save username & password!)
   - Network Access → Add IP: `0.0.0.0/0` (allow from anywhere)
6. **Get Connection String**:
   - Click "Connect" → "Connect your application"
   - Copy the connection string (looks like `mongodb+srv://...`)
   - Replace `<password>` with your password

### 2. Cloudinary (Image Storage)

1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up for free
3. Go to Dashboard
4. Copy these values:
   - **Cloud Name**
   - **API Key**
   - **API Secret**

---

## 🔧 Part 2: Backend Setup

### 1. Configure Environment

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your values:

```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your-random-secret-key-change-this-to-something-secure
JWT_REFRESH_SECRET=your-random-refresh-secret-different-from-above
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
PORT=4000
FRONTEND_URL=http://localhost:3000
```

### 2. Install & Run

```bash
npm install
npm run start:dev
```

Backend runs at: `http://localhost:4000/api` ✅

### 3. Test Backend

Visit: `http://localhost:4000/api/products`

You should see `[]` (empty array) - this is good!

---

## 🎨 Part 3: Frontend Setup

### 1. Configure Environment

```bash
cd ../frontend
cp .env.local.example .env.local
```

Edit `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

### 2. Install & Run

```bash
npm install
npm run dev
```

Frontend runs at: `http://localhost:3000` ✅

---

## 👤 Part 4: Create Admin User

Open a new terminal and run:

```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "securepassword123",
    "firstName": "Admin",
    "lastName": "User",
    "role": "admin"
  }'
```

Or use Postman/Insomnia:
- **POST** `http://localhost:4000/api/auth/register`
- **Body (JSON)**:
  ```json
  {
    "email": "admin@example.com",
    "password": "securepassword123",
    "firstName": "Admin",
    "lastName": "User",
    "role": "admin"
  }
  ```

---

## 🌐 Part 5: Deploy (100% Free)

### Backend Deployment (Render)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/ecommerce.git
   git push -u origin main
   ```

2. Go to [render.com](https://render.com)
3. Sign up with GitHub
4. Click "New +" → "Web Service"
5. Connect your repository
6. Configure:
   - **Name**: `ecommerce-api`
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
7. Add **Environment Variables**:
   - `MONGODB_URI` = (your MongoDB connection string)
   - `JWT_SECRET` = (your secret)
   - `JWT_REFRESH_SECRET` = (your refresh secret)
   - `CLOUDINARY_CLOUD_NAME` = (your cloudinary name)
   - `CLOUDINARY_API_KEY` = (your key)
   - `CLOUDINARY_API_SECRET` = (your secret)
   - `NODE_ENV` = `production`
   - `FRONTEND_URL` = (will add after Vercel deployment)
8. Click "Create Web Service"
9. **Copy your backend URL** (e.g., `https://ecommerce-api.onrender.com`)

⏳ Wait 5-10 minutes for build to complete.

### Frontend Deployment (Vercel)

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "Add New..." → "Project"
4. Import your repository
5. Configure:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Next.js (auto-detected)
6. Add **Environment Variable**:
   - `NEXT_PUBLIC_API_URL` = `https://YOUR-BACKEND.onrender.com/api`
7. Click "Deploy"
8. **Copy your frontend URL** (e.g., `https://ecommerce.vercel.app`)

⏳ Wait 2-5 minutes for deployment.

### Final Step: Update Backend CORS

1. Go back to Render dashboard
2. Open your backend service
3. Environment → Edit `FRONTEND_URL`
4. Set to your Vercel URL: `https://your-app.vercel.app`
5. Save (service will redeploy automatically)

---

## ✅ You're Live!

Visit your Vercel URL and:

1. **Create categories**:
   - Go to `https://your-app.vercel.app/admin`
   - Login with admin credentials
   - Click "Add Category"
   - Create: T-Shirts, Hoodies, Jeans, etc.

2. **Add products**:
   - Click "Add New Product"
   - Follow the 4-step wizard:
     - Step 1: Name, description, price
     - Step 2: Upload images
     - Step 3: Select sizes & colors
     - Step 4: Set stock & category

3. **Test shopping**:
   - Visit homepage
   - Browse products
   - Add to cart
   - Create customer account

---

## 📁 Project Structure

```
ecommerce-website/
├── backend/                    # NestJS API
│   ├── src/
│   │   ├── auth/              # JWT authentication
│   │   ├── users/             # User management
│   │   ├── products/          # Product CRUD
│   │   ├── categories/        # Category management
│   │   ├── orders/            # Order processing
│   │   ├── reviews/           # Reviews & ratings
│   │   └── upload/            # Cloudinary uploads
│   ├── .env.example
│   └── README.md
│
├── frontend/                   # Next.js App
│   ├── src/
│   │   ├── app/
│   │   │   ├── (consumer)/    # Customer pages
│   │   │   ├── admin/         # Admin panel
│   │   │   └── auth/          # Login/Register
│   │   ├── components/        # React components
│   │   └── lib/               # Utils (API, store, types)
│   ├── .env.local.example
│   └── README.md
│
└── README.md                   # This file
```

## 🔧 Common Issues

### Backend won't start
- ✅ Check MongoDB connection string is correct
- ✅ Ensure password in connection string has no special characters (or URL encode them)
- ✅ Verify Cloudinary credentials

### Frontend can't connect to backend
- ✅ Check `NEXT_PUBLIC_API_URL` is correct
- ✅ Ensure backend is running
- ✅ Check browser console for CORS errors

### Images won't upload
- ✅ Verify Cloudinary credentials in backend `.env`
- ✅ Check file size (free tier: max 10MB per image)
- ✅ Must be logged in as admin

### Admin panel shows "Access Denied"
- ✅ Create admin user with `role: "admin"`
- ✅ Make sure you're logged in
- ✅ Check browser localStorage has `accessToken`

---

## 📈 Next Steps (Beyond MVP)

1. **Checkout & Payments**:
   - Integrate Stripe (free test mode)
   - Add order confirmation emails

2. **Search**:
   - Add autocomplete search
   - Implement full-text search (MongoDB Atlas Search - free)

3. **Performance**:
   - Add Redis caching (Upstash free tier)
   - Implement infinite scroll on products

4. **Features**:
   - Wishlist/favorites
   - Product variants (combine size + color as SKUs)
   - Order tracking
   - Email notifications (SendGrid free tier)

5. **SEO**:
   - Add `generateMetadata` for products
   - Create sitemap
   - Add JSON-LD structured data

---

## 🎓 Learning Resources

- [NestJS Docs](https://docs.nestjs.com/)
- [Next.js Docs](https://nextjs.org/docs)
- [MongoDB Atlas](https://www.mongodb.com/docs/atlas/)
- [TailwindCSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

---

## 📄 License

MIT

---

## 🙏 Credits

Built as an MVP e-commerce platform with:
- Gen Z-focused consumer experience
- Elder-friendly admin interface
- 100% free deployment

---

## ⚡ Quick Reference

### Local Development

```bash
# Backend
cd backend
npm run start:dev         # http://localhost:4000

# Frontend
cd frontend
npm run dev              # http://localhost:3000
```

### Admin Login
- URL: `http://localhost:3000/admin`
- Email: `admin@example.com`
- Password: `securepassword123`

### API Endpoints

**Public:**
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product
- `GET /api/categories` - List categories

**Admin (requires auth):**
- `POST /api/products` - Create product
- `POST /api/categories` - Create category
- `POST /api/upload/images` - Upload images

---

**Built with ❤️ for small business owners and entrepreneurs**
