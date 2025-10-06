# 🚀 Deployment Guide (100% Free)

This guide will help you deploy your e-commerce store **completely free** using Render (backend) and Vercel (frontend).

## 📋 Prerequisites Checklist

Before deploying, ensure you have:

- [ ] MongoDB Atlas cluster created (free M0 tier)
- [ ] Cloudinary account created (free tier)
- [ ] GitHub account
- [ ] Code pushed to GitHub repository
- [ ] All environment variables ready

---

## 🗄️ Step 1: Setup Free Services

### MongoDB Atlas (Database)

1. **Create Account**:
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up (free)

2. **Create Cluster**:
   - Click "Build a Database"
   - Choose **M0 FREE** tier
   - Select closest region
   - Name: `ecommerce`

3. **Database Access**:
   - Database Access → Add New Database User
   - Username: `ecommerceUser`
   - Password: (auto-generate or create secure one)
   - **Save these credentials!**

4. **Network Access**:
   - Network Access → Add IP Address
   - Click "Allow Access from Anywhere" → `0.0.0.0/0`
   - Confirm

5. **Get Connection String**:
   - Databases → Connect → "Connect your application"
   - Copy string: `mongodb+srv://ecommerceUser:<password>@...`
   - Replace `<password>` with actual password

### Cloudinary (Image CDN)

1. **Sign Up**:
   - Go to [cloudinary.com](https://cloudinary.com)
   - Create free account

2. **Get Credentials**:
   - Dashboard → Account Details
   - Copy:
     - **Cloud name**
     - **API Key**
     - **API Secret**

---

## 🔙 Step 2: Deploy Backend (Render)

### 2.1 Push Code to GitHub

```bash
cd /path/to/ecommerce-website

# Initialize git if not already
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - ecommerce MVP"

# Create repo on GitHub (via website), then:
git remote add origin https://github.com/YOUR-USERNAME/ecommerce-store.git
git branch -M main
git push -u origin main
```

### 2.2 Deploy on Render

1. **Create Account**:
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **New Web Service**:
   - Dashboard → "New +" → "Web Service"
   - Connect GitHub repository
   - Select your `ecommerce-store` repo

3. **Configuration**:
   ```
   Name: ecommerce-api
   Region: Oregon (US West) or closest
   Branch: main
   Root Directory: backend
   Runtime: Node
   Build Command: npm install && npm run build
   Start Command: npm run start:prod
   ```

4. **Environment Variables** (click "Advanced"):

   Add these one by one:

   | Key | Value |
   |-----|-------|
   | `NODE_ENV` | `production` |
   | `PORT` | `4000` |
   | `MONGODB_URI` | `mongodb+srv://user:pass@cluster.mongodb.net/ecommerce` |
   | `JWT_SECRET` | (generate random: `openssl rand -base64 32`) |
   | `JWT_REFRESH_SECRET` | (generate another random string) |
   | `CLOUDINARY_CLOUD_NAME` | (your cloud name) |
   | `CLOUDINARY_API_KEY` | (your API key) |
   | `CLOUDINARY_API_SECRET` | (your API secret) |
   | `FRONTEND_URL` | `https://your-app.vercel.app` (add later) |

5. **Create Service**:
   - Click "Create Web Service"
   - ⏳ Wait 5-10 minutes for deployment

6. **Copy Backend URL**:
   - Once deployed, copy the URL (e.g., `https://ecommerce-api.onrender.com`)
   - **Save this URL!** You'll need it for frontend

---

## 🎨 Step 3: Deploy Frontend (Vercel)

### 3.1 Deploy on Vercel

1. **Create Account**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**:
   - Dashboard → "Add New..." → "Project"
   - Import your GitHub repository

3. **Configuration**:
   ```
   Framework Preset: Next.js (auto-detected)
   Root Directory: frontend
   Build Command: (leave default) npm run build
   Output Directory: (leave default) .next
   Install Command: (leave default) npm install
   ```

4. **Environment Variables**:

   Add this variable:

   | Key | Value |
   |-----|-------|
   | `NEXT_PUBLIC_API_URL` | `https://YOUR-RENDER-URL.onrender.com/api` |

   Replace `YOUR-RENDER-URL` with your actual Render backend URL.

5. **Deploy**:
   - Click "Deploy"
   - ⏳ Wait 2-5 minutes

6. **Copy Frontend URL**:
   - Once deployed, copy the URL (e.g., `https://ecommerce-xyz.vercel.app`)

---

## 🔗 Step 4: Connect Frontend & Backend

### 4.1 Update Backend CORS

1. Go to Render dashboard
2. Select your `ecommerce-api` service
3. Environment → Find `FRONTEND_URL`
4. Click "Edit" and update to: `https://your-vercel-app.vercel.app`
5. Save → Service auto-redeploys

### 4.2 Test Connection

1. Visit your Vercel URL
2. Open browser console (F12)
3. Check for any errors
4. Try browsing to `/products` page

If you see a loading state but no errors = ✅ Working!

---

## 👤 Step 5: Create Admin User

### Option A: Using curl

```bash
curl -X POST https://YOUR-BACKEND.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@yourstore.com",
    "password": "SecurePassword123!",
    "firstName": "Admin",
    "lastName": "User",
    "role": "admin"
  }'
```

### Option B: Using Postman/Insomnia

- **POST** `https://YOUR-BACKEND.onrender.com/api/auth/register`
- **Headers**: `Content-Type: application/json`
- **Body**:
  ```json
  {
    "email": "admin@yourstore.com",
    "password": "SecurePassword123!",
    "firstName": "Admin",
    "lastName": "User",
    "role": "admin"
  }
  ```

**Save your admin credentials!** You'll use these to login.

---

## 🎉 Step 6: Test Your Live Store

### Test Consumer Site

1. Visit: `https://your-app.vercel.app`
2. Should see animated hero page
3. Click "Shop Now"
4. Should see empty products (that's okay!)

### Test Admin Panel

1. Visit: `https://your-app.vercel.app/admin`
2. Login with admin credentials
3. Click "Add Category"
4. Create category: `T-Shirts`
5. Click "Add New Product"
6. Follow wizard to add a product

### Test Product Display

1. After adding product, go to homepage
2. Should see product in "Trending Now"
3. Click product to view details
4. Try adding to cart

---

## ✅ Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Cloudinary account created
- [ ] Code pushed to GitHub
- [ ] Backend deployed on Render
- [ ] Frontend deployed on Vercel
- [ ] CORS updated with Vercel URL
- [ ] Admin user created
- [ ] First category created
- [ ] First product added
- [ ] Product visible on homepage

---

## 🐛 Troubleshooting

### Backend Issues

**Build fails on Render:**
- Check `package.json` has all dependencies
- Ensure `tsconfig.json` exists
- View build logs for specific errors

**Backend starts but crashes:**
- Check MongoDB connection string is correct
- Ensure password has no special characters (or URL encode)
- View logs in Render dashboard

**"Cannot connect to database":**
- Verify MongoDB Network Access allows `0.0.0.0/0`
- Check connection string format
- Ensure database user exists

### Frontend Issues

**Build fails on Vercel:**
- Check `NEXT_PUBLIC_API_URL` is set
- Ensure `package.json` has all dependencies
- View build logs in Vercel

**"Failed to fetch" errors:**
- Verify backend URL is correct
- Check backend CORS allows Vercel domain
- Open Network tab in browser to see exact error

**Images won't upload:**
- Check Cloudinary credentials in Render
- Ensure you're logged in as admin
- File size must be under 10MB (free tier limit)

### CORS Errors

If you see CORS errors:

1. Check Render environment variable `FRONTEND_URL` matches your Vercel URL exactly
2. Ensure no trailing slash in URLs
3. Wait 1-2 minutes after updating for Render to redeploy

---

## 🔄 Updating Your App

### Update Backend

1. Make changes locally
2. Commit and push:
   ```bash
   git add .
   git commit -m "Update backend"
   git push
   ```
3. Render auto-deploys on push ✅

### Update Frontend

1. Make changes locally
2. Commit and push:
   ```bash
   git add .
   git commit -m "Update frontend"
   git push
   ```
3. Vercel auto-deploys on push ✅

---

## 📊 Free Tier Limits

### Render (Backend)
- ✅ 750 hours/month (enough for 1 app 24/7)
- ⚠️ Sleeps after 15 minutes of inactivity
- ⏱️ First request after sleep takes 30-60 seconds
- 💡 Upgrade to $7/month for always-on

### Vercel (Frontend)
- ✅ Unlimited requests
- ✅ 100GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Global CDN
- 💡 Commercial projects allowed on free tier!

### MongoDB Atlas
- ✅ 512MB storage
- ✅ Shared RAM
- ✅ Good for ~10,000 products
- 💡 Upgrade to $9/month for 2GB

### Cloudinary
- ✅ 25GB storage
- ✅ 25GB bandwidth/month
- ✅ Image transformations included
- 💡 Enough for ~5,000 product images

---

## 🚀 Performance Tips

### Keep Render Awake

Free Render apps sleep after 15min. To keep awake:

1. Use cron-job.org (free):
   - Create account
   - Add cron: `*/10 * * * *` (every 10 minutes)
   - URL: `https://your-backend.onrender.com/api/products`

2. Or use Uptime Robot (free):
   - Create account
   - Add monitor for your backend URL
   - Checks every 5 minutes

### Optimize Images

Cloudinary automatically optimizes images. In your products, use:
- JPG for photos
- PNG for graphics/logos
- Keep under 1MB for fast uploads

### Cache Effectively

TanStack Query caches for 1 minute by default. Adjust in `frontend/src/app/providers.tsx`:

```tsx
staleTime: 60 * 1000, // 1 minute (current)
staleTime: 5 * 60 * 1000, // 5 minutes (better for products)
```

---

## 💰 When to Upgrade

Stay on free tier if:
- ✅ Testing/learning
- ✅ < 1000 monthly visitors
- ✅ Can tolerate 30s cold starts

Upgrade when:
- ❗ Regular traffic (upgrade Render to $7/month)
- ❗ Need instant response times
- ❗ > 10,000 products (upgrade MongoDB)
- ❗ > 5,000 images (upgrade Cloudinary)

---

## 🎓 Next Steps After Deployment

1. **Add more products** - Build your catalog
2. **Test checkout flow** - Simulate orders
3. **Custom domain** - Add your own domain (free on Vercel)
4. **Analytics** - Add Vercel Analytics (free)
5. **Monitoring** - Use Render logs and Vercel analytics

---

## 📞 Support

Having issues? Check:

1. **Logs**:
   - Render: Dashboard → Service → Logs
   - Vercel: Dashboard → Project → Deployments → View Function Logs

2. **Common Errors**: See troubleshooting section above

3. **Documentation**:
   - [Render Docs](https://render.com/docs)
   - [Vercel Docs](https://vercel.com/docs)
   - [MongoDB Atlas Docs](https://www.mongodb.com/docs/atlas/)

---

**You're now live with a full-stack e-commerce store - all for $0!** 🎉

Start adding products and building your business! 🚀
