# E-commerce Frontend

Modern Next.js frontend for the clothing e-commerce store.

## Features

### Consumer Site (Gen Z Design)
- ✅ Animated hero landing page
- ✅ Product listing with filters (price, size, color)
- ✅ Product detail with image gallery
- ✅ Shopping cart with Zustand state management
- ✅ User authentication (login/register)
- ✅ Reviews and ratings
- ✅ Responsive mobile-first design
- ✅ Smooth animations with Framer Motion

### Admin Panel (Elder-Friendly)
- ✅ Large fonts and buttons (text-2xl to text-6xl)
- ✅ Step-by-step product wizard (4 clear steps)
- ✅ High contrast colors
- ✅ Clear labels and instructions
- ✅ Simple dashboard with big stats
- ✅ Easy product management

## Tech Stack

- **Next.js 14** (App Router, SSR)
- **React 18** with TypeScript
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **TanStack Query** for data fetching
- **Zustand** for state management
- **Axios** for API calls

## Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Variables

Create `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

For production:
```bash
NEXT_PUBLIC_API_URL=https://your-api.onrender.com/api
```

### 3. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── (consumer)/          # Customer-facing pages
│   │   ├── page.tsx         # Landing page
│   │   ├── products/        # Product listing & detail
│   │   ├── cart/            # Shopping cart
│   │   └── checkout/        # Checkout flow
│   ├── admin/               # Admin panel
│   │   ├── page.tsx         # Dashboard
│   │   ├── products/        # Product management
│   │   │   ├── new/         # Wizard for new product
│   │   │   └── page.tsx     # Products list
│   │   └── orders/          # Order management
│   └── auth/                # Login & Register
├── components/
│   ├── consumer/            # Customer components
│   │   ├── Navbar.tsx
│   │   └── ProductCard.tsx
│   └── admin/               # Admin components (large UI)
├── lib/
│   ├── api.ts               # Axios instance
│   ├── store.ts             # Zustand stores (cart, auth)
│   └── types.ts             # TypeScript interfaces
└── app/
    ├── layout.tsx           # Root layout
    ├── globals.css          # Global styles
    └── providers.tsx        # React Query provider
```

## Key Pages

### Consumer
- `/` - Landing page with hero
- `/products` - Product listing with filters
- `/products/[id]` - Product detail page
- `/cart` - Shopping cart
- `/checkout` - Checkout (coming soon)
- `/auth/login` - Login
- `/auth/register` - Register

### Admin
- `/admin` - Dashboard with stats
- `/admin/products` - Product list
- `/admin/products/new` - Add product wizard (4 steps)
- `/admin/orders` - Order management (coming soon)

## Deployment (Free on Vercel)

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Connect your GitHub repo
4. Set root directory to `frontend`
5. Add environment variable:
   - `NEXT_PUBLIC_API_URL` = your backend URL (e.g., `https://your-api.onrender.com/api`)
6. Click "Deploy"

### 3. Custom Domain (Optional)

- Free `.vercel.app` subdomain included
- Add custom domain in Vercel settings (requires DNS configuration)

## Customization

### Colors (tailwind.config.ts)

```ts
colors: {
  primary: '#000000',    // Black
  secondary: '#6366f1',  // Indigo
  accent: '#ec4899',     // Pink
}
```

### Admin Font Sizes

The admin panel uses large sizes for accessibility:
- Headings: `text-4xl` to `text-6xl` (36px - 60px)
- Body text: `text-2xl` to `text-3xl` (24px - 30px)
- Buttons: `py-4` to `py-6` + `px-8` to `px-12`

To adjust, modify the className values in admin components.

## Image Optimization

Next.js automatically optimizes images:
- Uses WebP/AVIF formats
- Lazy loading
- Responsive srcsets
- Configured in `next.config.js`

Images from Cloudinary are automatically optimized and cached.

## Performance Tips

1. **SSR for SEO**: Product pages use `generateMetadata` (add later)
2. **Code Splitting**: Automatic with Next.js App Router
3. **Caching**: TanStack Query caches for 1 minute
4. **Lazy Loading**: Images and routes load on demand

## Cost: $0/month

- **Vercel**: Free tier includes unlimited bandwidth
- **No build limits** on hobby plan
- **Auto SSL** certificate included
- **Global CDN** for fast delivery

## Troubleshooting

### Images not loading
- Check Cloudinary URLs in backend
- Verify `next.config.js` has cloudinary domain

### API errors
- Confirm `NEXT_PUBLIC_API_URL` is correct
- Check CORS in backend allows your Vercel domain

### Admin access denied
- Create admin user via backend API:
  ```bash
  POST /api/auth/register
  {
    "email": "admin@example.com",
    "password": "password",
    "role": "admin"
  }
  ```

## Next Steps

1. Add checkout flow with Stripe
2. Add order history page
3. Add search with autocomplete
4. Add 3D product previews (optional)
5. Add email notifications

## Support

For issues, check:
- Backend is running and accessible
- Environment variables are set
- MongoDB Atlas is connected
- Cloudinary credentials are correct
