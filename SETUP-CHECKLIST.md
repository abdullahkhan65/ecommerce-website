# ✅ Setup Checklist

Use this checklist to ensure everything is configured correctly before deployment.

## 🔧 Local Development Setup

### Backend Setup

- [ ] Node.js 18+ installed (`node --version`)
- [ ] Navigate to `backend/` directory
- [ ] Created `.env` file from `.env.example`
- [ ] Added MongoDB Atlas connection string to `.env`
- [ ] Added Cloudinary credentials to `.env`
- [ ] Added JWT secrets to `.env`
- [ ] Run `npm install` successfully
- [ ] Run `npm run start:dev` - server starts on port 4000
- [ ] Visit `http://localhost:4000/api/products` - see `[]`

**Backend Environment Variables:**
```bash
✅ MONGODB_URI=mongodb+srv://...
✅ JWT_SECRET=random-secret-key
✅ JWT_REFRESH_SECRET=another-random-key
✅ CLOUDINARY_CLOUD_NAME=your-cloud-name
✅ CLOUDINARY_API_KEY=your-key
✅ CLOUDINARY_API_SECRET=your-secret
✅ PORT=4000
✅ FRONTEND_URL=http://localhost:3000
```

### Frontend Setup

- [ ] Navigate to `frontend/` directory
- [ ] Created `.env.local` file from `.env.local.example`
- [ ] Added API URL to `.env.local`
- [ ] Run `npm install` successfully
- [ ] Run `npm run dev` - server starts on port 3000
- [ ] Visit `http://localhost:3000` - see landing page

**Frontend Environment Variables:**
```bash
✅ NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

### Create Admin User

- [ ] Backend is running
- [ ] Run this command:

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

- [ ] Response shows user created successfully
- [ ] Save admin credentials

### Test Admin Panel

- [ ] Visit `http://localhost:3000/admin`
- [ ] Login with admin credentials
- [ ] See admin dashboard with stats
- [ ] Click "Add Category"
- [ ] Create category: "T-Shirts"
- [ ] Click "Add New Product"
- [ ] Complete wizard (all 4 steps)
- [ ] Upload at least one image
- [ ] Submit product
- [ ] See product in products list

### Test Consumer Site

- [ ] Visit `http://localhost:3000`
- [ ] See animated hero page
- [ ] See product in "Trending Now"
- [ ] Click product
- [ ] See product detail page
- [ ] Select size and color
- [ ] Click "Add to Cart"
- [ ] See cart with product
- [ ] Cart shows correct total

---

## 🌐 Deployment Checklist

### Pre-Deployment

- [ ] All code committed to git
- [ ] `.env` and `.env.local` are in `.gitignore`
- [ ] Code pushed to GitHub
- [ ] GitHub repository is accessible

### MongoDB Atlas

- [ ] Account created at mongodb.com
- [ ] M0 FREE cluster created
- [ ] Database user created
- [ ] User password saved
- [ ] Network access set to `0.0.0.0/0`
- [ ] Connection string copied
- [ ] Connection string tested locally

### Cloudinary

- [ ] Account created at cloudinary.com
- [ ] Dashboard accessed
- [ ] Cloud name copied
- [ ] API key copied
- [ ] API secret copied
- [ ] Credentials tested locally (upload works)

### Render (Backend)

- [ ] Account created at render.com
- [ ] GitHub connected
- [ ] New Web Service created
- [ ] Repository connected
- [ ] Root directory set to `backend`
- [ ] Build command: `npm install && npm run build`
- [ ] Start command: `npm run start:prod`
- [ ] All environment variables added:
  - [ ] `NODE_ENV=production`
  - [ ] `PORT=4000`
  - [ ] `MONGODB_URI`
  - [ ] `JWT_SECRET`
  - [ ] `JWT_REFRESH_SECRET`
  - [ ] `CLOUDINARY_CLOUD_NAME`
  - [ ] `CLOUDINARY_API_KEY`
  - [ ] `CLOUDINARY_API_SECRET`
  - [ ] `FRONTEND_URL` (add after Vercel deploy)
- [ ] Service deployed successfully
- [ ] Backend URL copied
- [ ] Visit `https://your-api.onrender.com/api/products` - see `[]`

### Vercel (Frontend)

- [ ] Account created at vercel.com
- [ ] GitHub connected
- [ ] Project imported
- [ ] Root directory set to `frontend`
- [ ] Framework: Next.js (auto-detected)
- [ ] Environment variable added:
  - [ ] `NEXT_PUBLIC_API_URL=https://your-api.onrender.com/api`
- [ ] Deployed successfully
- [ ] Frontend URL copied
- [ ] Visit frontend URL - see landing page

### Connect Services

- [ ] Go back to Render
- [ ] Update `FRONTEND_URL` to Vercel URL
- [ ] Wait for Render to redeploy
- [ ] Visit frontend - check console for errors
- [ ] No CORS errors

### Post-Deployment

- [ ] Create admin user on production (same curl command, use production URL)
- [ ] Login to admin panel
- [ ] Create first category
- [ ] Create first product with images
- [ ] Upload works (images appear)
- [ ] Visit homepage - product shows
- [ ] Click product - detail page loads
- [ ] Add to cart - cart updates
- [ ] Create test customer account
- [ ] Logout and login as customer

---

## 🧪 Final Testing

### Functionality Tests

**Admin Features:**
- [ ] Can login as admin
- [ ] Can create categories
- [ ] Can create products
- [ ] Can upload images (multiple)
- [ ] Can edit products
- [ ] Can delete products
- [ ] Dashboard shows correct stats

**Consumer Features:**
- [ ] Landing page loads
- [ ] Products display on homepage
- [ ] Can browse products page
- [ ] Filters work (price, size, color)
- [ ] Product detail shows images
- [ ] Can switch product images
- [ ] Can select size/color
- [ ] Can add to cart
- [ ] Cart shows correct items
- [ ] Can update quantity in cart
- [ ] Can remove from cart
- [ ] Can register as customer
- [ ] Can login as customer
- [ ] Can logout

**Performance:**
- [ ] Images load quickly
- [ ] Page transitions are smooth
- [ ] No console errors
- [ ] Mobile view works
- [ ] Animations play smoothly

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"

**Solution:**
- [ ] Check connection string format
- [ ] Ensure password has no unencoded special chars
- [ ] Verify network access is `0.0.0.0/0`
- [ ] Check user exists in Database Access

### Issue: "CORS Error"

**Solution:**
- [ ] Check `FRONTEND_URL` in Render matches Vercel URL exactly
- [ ] No trailing slash in URLs
- [ ] Wait 2 minutes for Render to redeploy
- [ ] Clear browser cache

### Issue: "Images won't upload"

**Solution:**
- [ ] Check Cloudinary credentials in Render env vars
- [ ] Verify logged in as admin
- [ ] Check file size < 10MB
- [ ] Try different image format (JPG)

### Issue: "Build fails on Render"

**Solution:**
- [ ] Check `package.json` has all dependencies
- [ ] Ensure `typescript` in devDependencies
- [ ] Review build logs for specific error
- [ ] Try deploying from a clean commit

### Issue: "Build fails on Vercel"

**Solution:**
- [ ] Check `NEXT_PUBLIC_API_URL` is set
- [ ] Ensure environment variable has no typos
- [ ] Check build logs
- [ ] Verify all dependencies in `package.json`

### Issue: "Admin shows Access Denied"

**Solution:**
- [ ] Ensure user was created with `role: "admin"`
- [ ] Check you're logged in (check localStorage)
- [ ] Try logging out and back in
- [ ] Create new admin user if needed

---

## 📞 Getting Help

If you're stuck:

1. **Check Logs:**
   - Render: Service → Logs tab
   - Vercel: Deployment → Function Logs
   - Browser: F12 → Console & Network tabs

2. **Verify Environment Variables:**
   - Print to ensure they're loaded
   - Check for typos
   - Ensure no extra spaces

3. **Test Each Service:**
   - MongoDB: Use MongoDB Compass to connect
   - Cloudinary: Test upload via their dashboard
   - Backend: Test endpoints with Postman
   - Frontend: Check browser console

4. **Common Fixes:**
   - Restart services
   - Clear browser cache
   - Redeploy on Render/Vercel
   - Wait 2-5 minutes after changes

---

## 🎉 Success Criteria

Your app is ready when:

- ✅ Both services deployed (Render + Vercel)
- ✅ Admin can login
- ✅ Admin can add products with images
- ✅ Products show on homepage
- ✅ Customers can browse and add to cart
- ✅ No errors in browser console
- ✅ Mobile view works properly

---

## 📈 Next Steps

Once everything works:

1. **Add More Products:**
   - Create 10-20 products for testing
   - Use real product photos
   - Add detailed descriptions

2. **Customize Design:**
   - Update colors in `tailwind.config.ts`
   - Change hero text
   - Add your branding

3. **Invite Beta Users:**
   - Share with friends/family
   - Get feedback
   - Fix any issues

4. **Plan Features:**
   - Checkout flow
   - Payment integration
   - Email notifications
   - Order tracking

---

**Print this checklist and check off items as you complete them!** ✅

**Good luck with your e-commerce store!** 🚀
