# ⚡ Quick Start Guide

Get your e-commerce store running in **30 minutes**!

---

## 🎯 What You'll Build

A complete e-commerce clothing store with:
- 🛍️ Shopping cart & product browsing
- 👤 User authentication
- 📦 Order management
- ⭐ Product reviews
- 🖼️ Image uploads
- 📱 Mobile-responsive design

**Cost: $0/month** (100% free!)

---

## 📋 Before You Start

Make sure you have:
- [ ] Node.js 18+ installed ([nodejs.org](https://nodejs.org))
- [ ] A code editor (VS Code recommended)
- [ ] A terminal/command line
- [ ] 30 minutes of time

---

## 🚀 Part 1: Local Setup (10 minutes)

### Step 1: Check Node.js Version

Open terminal and run:

```bash
node --version
```

Should show `v18.0.0` or higher. If not, download from [nodejs.org](https://nodejs.org).

### Step 2: Navigate to Project

```bash
cd /Users/abdullah/Documents/ecommerce-website
```

### Step 3: Setup Backend

```bash
# Go to backend folder
cd backend

# Install dependencies (this will take 2-3 minutes)
npm install
```

While that installs, create your free accounts...

---

## 🌐 Part 2: Free Accounts (10 minutes)

### MongoDB Atlas (Database) - 3 minutes

1. Open [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free" → Sign up
3. "Create Deployment" → Choose **FREE M0**
4. Click "Create"
5. **Create Database User:**
   - Username: `adminuser`
   - Password: Click "Autogenerate" → **COPY PASSWORD**
6. **Network Access:**
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere"
   - Confirm
7. **Get Connection String:**
   - Click "Connect" → "Drivers"
   - Copy the string (looks like `mongodb+srv://...`)
   - **Save this!**

### Cloudinary (Images) - 2 minutes

1. Open [cloudinary.com](https://cloudinary.com)
2. Click "Sign Up Free"
3. Verify email
4. Go to Dashboard
5. Copy these 3 values:
   - **Cloud name**
   - **API Key**
   - **API Secret**
6. **Save these!**

---

## 🔧 Part 3: Configure Backend (3 minutes)

### Create .env file

In terminal (in `backend/` folder):

```bash
# Copy example file
cp .env.example .env

# Open in editor (or use VS Code)
nano .env
```

Paste this, replacing with YOUR values:

```bash
MONGODB_URI=mongodb+srv://adminuser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=my-super-secret-key-12345
JWT_REFRESH_SECRET=my-refresh-secret-key-67890
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

Save: `Ctrl+X`, then `Y`, then `Enter`

### Start Backend

```bash
npm run start:dev
```

Should see:
```
🚀 Server running on http://localhost:4000/api
```

✅ **Backend is running!** Keep this terminal open.

---

## 🎨 Part 4: Setup Frontend (5 minutes)

### Open NEW Terminal Tab

```bash
# Navigate to frontend
cd /Users/abdullah/Documents/ecommerce-website/frontend

# Install dependencies (2-3 minutes)
npm install
```

### Create .env.local file

```bash
# Copy example
cp .env.local.example .env.local

# Open in editor
nano .env.local
```

Add:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

Save: `Ctrl+X`, `Y`, `Enter`

### Start Frontend

```bash
npm run dev
```

Should see:
```
- Local:   http://localhost:3000
```

✅ **Frontend is running!**

---

## 👤 Part 5: Create Admin Account (2 minutes)

### Open NEW Terminal Tab

```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@store.com",
    "password": "Admin123!",
    "firstName": "Admin",
    "role": "admin"
  }'
```

Should see response with user data.

**Your admin credentials:**
- Email: `admin@store.com`
- Password: `Admin123!`

---

## 🎉 Part 6: Test Everything (5 minutes)

### Test 1: View Site

1. Open browser: http://localhost:3000
2. Should see animated hero page
3. ✅ Frontend works!

### Test 2: Login to Admin

1. Go to: http://localhost:3000/admin
2. Login with:
   - Email: `admin@store.com`
   - Password: `Admin123!`
3. Should see admin dashboard
4. ✅ Admin access works!

### Test 3: Create Category

1. In admin panel, click "Add Category"
2. Fill in:
   - Name: `T-Shirts`
   - Slug: `t-shirts`
   - Description: `Comfortable cotton t-shirts`
3. Click "Create"
4. ✅ Category created!

### Test 4: Add Product

1. Click "Add New Product" button
2. **Step 1 - Basic Info:**
   - Name: `Classic White Tee`
   - Description: `100% cotton, comfortable fit`
   - Price: `29.99`
   - Click "Next"

3. **Step 2 - Images:**
   - Download a sample image from [unsplash.com](https://unsplash.com/s/photos/white-t-shirt)
   - Click upload area
   - Select image
   - Wait for upload
   - Click "Next"

4. **Step 3 - Variants:**
   - Select sizes: S, M, L, XL
   - Select colors: White, Black
   - Click "Next"

5. **Step 4 - Stock:**
   - Total Stock: `100`
   - Category: Select "T-Shirts"
   - Click "Create Product"

6. ✅ Product created!

### Test 5: View Product on Site

1. Go to homepage: http://localhost:3000
2. Should see your product in "Trending Now"
3. Click the product
4. See product detail page with image
5. Select size (M) and color (White)
6. Click "Add to Cart"
7. Cart icon shows "1"
8. ✅ Shopping works!

---

## ✅ Success!

You now have a fully functional e-commerce store running locally!

**What's Running:**
- ✅ Backend API (NestJS) on port 4000
- ✅ Frontend (Next.js) on port 3000
- ✅ MongoDB Atlas (cloud database)
- ✅ Cloudinary (cloud images)

**What You Can Do:**
- ✅ Add/edit/delete products
- ✅ Browse products as customer
- ✅ Add items to cart
- ✅ Leave reviews
- ✅ Create categories

---

## 🌐 Next: Deploy for Free (Optional - 30 minutes)

Your site is only on your computer. To make it live on the internet:

**Read:** [DEPLOYMENT.md](./DEPLOYMENT.md)

This guide shows how to deploy to:
- **Render** (backend) - Free
- **Vercel** (frontend) - Free

After deployment, anyone can access your store online! 🌍

---

## 🐛 Troubleshooting

### "ECONNREFUSED" error

Backend isn't running. Check:
```bash
# In backend terminal, should see:
🚀 Server running on http://localhost:4000/api
```

If not, restart:
```bash
cd backend
npm run start:dev
```

### "MongoServerError" or can't connect to database

MongoDB connection is wrong. Check:
1. `.env` file has correct `MONGODB_URI`
2. Password in URI has no special characters (or is URL-encoded)
3. MongoDB Network Access allows `0.0.0.0/0`

### Images won't upload

Cloudinary credentials are wrong. Check:
1. `.env` has all 3 Cloudinary values
2. Values are correct (no typos)
3. Backend restarted after adding credentials

### Port already in use

Another app is using the port.

For backend (port 4000):
```bash
# Find process
lsof -ti:4000

# Kill it
kill -9 $(lsof -ti:4000)

# Restart backend
npm run start:dev
```

For frontend (port 3000):
```bash
# Find and kill
kill -9 $(lsof -ti:3000)

# Restart frontend
npm run dev
```

### "Module not found" errors

Dependencies not installed. Run:
```bash
# In backend folder
npm install

# In frontend folder
npm install
```

---

## 📚 Learn More

**Guides:**
- 📖 [README.md](./README.md) - Complete documentation
- 🚀 [DEPLOYMENT.md](./DEPLOYMENT.md) - Deploy to production
- ✅ [SETUP-CHECKLIST.md](./SETUP-CHECKLIST.md) - Step-by-step checklist
- 📊 [PROJECT-SUMMARY.md](./PROJECT-SUMMARY.md) - Technical details

**Technologies:**
- [NestJS Docs](https://docs.nestjs.com/) - Backend framework
- [Next.js Docs](https://nextjs.org/docs) - Frontend framework
- [MongoDB Docs](https://www.mongodb.com/docs/) - Database
- [TailwindCSS](https://tailwindcss.com/docs) - Styling

---

## 💡 Tips for Success

1. **Keep terminals open** - Don't close backend/frontend terminals while working

2. **Check browser console** - Press F12 to see errors

3. **Read error messages** - They usually tell you what's wrong

4. **Save your credentials** - Keep MongoDB and Cloudinary info safe

5. **Commit changes** - Use git to save your work:
   ```bash
   git add .
   git commit -m "Added my first product"
   ```

6. **Test often** - After each change, refresh browser to test

7. **Start simple** - Add one product first, then more later

8. **Use the checklist** - [SETUP-CHECKLIST.md](./SETUP-CHECKLIST.md) has everything

---

## 🎯 What to Do Next

### Today:
1. ✅ Add 3-5 products
2. ✅ Create 2-3 categories
3. ✅ Test the shopping cart
4. ✅ Leave a product review

### This Week:
1. Customize colors (edit `tailwind.config.ts`)
2. Change hero text (edit `frontend/src/app/(consumer)/page.tsx`)
3. Add your logo
4. Deploy to production (see DEPLOYMENT.md)

### This Month:
1. Add 20+ products
2. Get feedback from friends
3. Add checkout flow
4. Integrate Stripe payments (test mode)

---

## 🎓 Learning Path

**Beginner:**
- ✅ You just completed this!
- Next: Learn React basics
- Then: Learn TypeScript basics

**Intermediate:**
- Learn NestJS modules
- Learn Next.js routing
- Learn MongoDB queries

**Advanced:**
- Add Stripe payments
- Add email notifications
- Add search functionality
- Add analytics

---

## 🏆 You Did It!

Congratulations! You now have:

✅ A working e-commerce store
✅ Admin panel for managing products
✅ Shopping cart functionality
✅ User authentication
✅ Image uploads
✅ Product reviews

**All running for FREE!** 🎉

Now go add some amazing products and build your business! 🚀

---

**Questions?** Check the other documentation files in this folder.

**Stuck?** Re-read the error message carefully - it usually says exactly what's wrong!

**Excited?** Share your store with friends and get feedback!

**Ready to go live?** Read [DEPLOYMENT.md](./DEPLOYMENT.md) next.

---

*Built with ❤️ for entrepreneurs and developers*

*Total setup time: ~30 minutes*
*Total cost: $0/month*
*Total possibilities: Unlimited!* ✨
