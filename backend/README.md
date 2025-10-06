# E-commerce Backend API

NestJS backend for the e-commerce clothing store.

## Features

- ✅ Authentication (JWT + Refresh Tokens)
- ✅ User Management (Customer & Admin roles)
- ✅ Product Management (CRUD with filtering, search)
- ✅ Category Management
- ✅ Order Management
- ✅ Reviews & Ratings
- ✅ Image Upload (Cloudinary)
- ✅ Rate Limiting
- ✅ Input Validation

## Tech Stack

- NestJS (TypeScript)
- MongoDB (Mongoose)
- JWT Authentication
- Cloudinary (Image CDN)
- Passport.js

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
PORT=4000
FRONTEND_URL=http://localhost:3000
```

### 3. Get Free MongoDB Atlas

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free M0 cluster (512MB)
3. Add your IP to Network Access (or allow 0.0.0.0/0 for all)
4. Get connection string

### 4. Get Free Cloudinary

1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up for free account
3. Get cloud_name, api_key, api_secret from dashboard

### 5. Run Development Server

```bash
npm run start:dev
```

API will be running at `http://localhost:4000/api`

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout (requires auth)
- `POST /api/auth/refresh` - Refresh token (requires auth)

### Users
- `GET /api/users/me` - Get profile (requires auth)
- `PUT /api/users/me` - Update profile (requires auth)
- `POST /api/users/me/addresses` - Add address (requires auth)
- `DELETE /api/users/me/addresses/:index` - Remove address (requires auth)

### Products
- `GET /api/products` - Get all products (supports filters)
- `GET /api/products/search?q=term` - Search products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PATCH /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `GET /api/categories/slug/:slug` - Get category by slug
- `POST /api/categories` - Create category (admin only)
- `PATCH /api/categories/:id` - Update category (admin only)
- `DELETE /api/categories/:id` - Delete category (admin only)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders (admin only)
- `GET /api/orders/my-orders` - Get user's orders (requires auth)
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status (admin only)
- `PATCH /api/orders/:id/tracking` - Update tracking (admin only)

### Reviews
- `POST /api/reviews` - Create review (requires auth)
- `GET /api/reviews/product/:productId` - Get product reviews
- `GET /api/reviews/my-reviews` - Get user's reviews (requires auth)
- `DELETE /api/reviews/:id` - Delete review (requires auth)

### Upload
- `POST /api/upload/image` - Upload single image (admin only)
- `POST /api/upload/images` - Upload multiple images (admin only)

## Deployment

### Free Deployment on Render

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Create new Web Service
4. Connect your GitHub repository
5. Use these settings:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
6. Add environment variables from your `.env` file
7. Deploy!

### Alternative: Railway

1. Push code to GitHub
2. Go to [railway.app](https://railway.app)
3. Create new project from GitHub repo
4. Add environment variables
5. Deploy automatically

## Create Admin User

After deploying, create an admin user:

```bash
POST /api/auth/register
{
  "email": "admin@example.com",
  "password": "securepassword",
  "firstName": "Admin",
  "lastName": "User",
  "role": "admin"
}
```

## Production Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Cloudinary account created
- [ ] All environment variables set
- [ ] Admin user created
- [ ] Backend deployed
- [ ] Test all endpoints
- [ ] CORS configured with frontend URL

## Cost: $0/month

All services used are on free tiers:
- Render: Free (with sleep after 15min inactivity)
- MongoDB Atlas: Free 512MB
- Cloudinary: Free 25GB/month
