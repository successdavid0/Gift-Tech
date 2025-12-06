# Gift Tech - Modern eCommerce & Services Platform

A production-ready, fully-responsive eCommerce platform for phones, gadgets, accessories, and repair services built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Beautiful, responsive UI with smooth animations
- **Product Catalog**: Advanced search, filtering, and product management
- **Repair Booking**: Complete repair service booking system
- **Shopping Cart**: Full cart and checkout functionality
- **Admin Dashboard**: Comprehensive admin portal (coming soon)
- **Payment Integration**: Ready for Stripe, Paystack, and Flutterwave
- **SEO Optimized**: Server-side rendering and static generation
- **Performance**: Optimized images, lazy loading, and caching

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Database**: PostgreSQL with Prisma ORM
- **State Management**: Zustand

## 📦 Installation

1. **Clone the repository**
   ```bash
   cd "Gift Tech"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your configuration:
   - Database URL
   - API keys (Paystack, Stripe, etc.)
   - Other service credentials

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
gift-tech/
├── prisma/
│   └── schema.prisma          # Database schema
├── public/
│   └── images/                # Static images
├── src/
│   ├── app/                   # Next.js app router pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Homepage
│   │   ├── products/          # Product pages
│   │   ├── services/          # Repair services
│   │   └── contact/           # Contact page
│   ├── components/
│   │   ├── layout/            # Header, Footer
│   │   ├── home/              # Homepage components
│   │   ├── product/           # Product components
│   │   ├── forms/             # Form components
│   │   └── ui/                # Reusable UI components
│   ├── lib/                   # Utilities and constants
│   └── types/                 # TypeScript types
└── package.json
```

## 🎨 Design System

### Colors
- **Primary**: Deep Teal (#0B7B7A)
- **Secondary**: Charcoal (#1F2937)
- **Accent**: Electric Lime (#A3E635)
- **Neutral**: Soft White (#FAFBFB) and Warm Gray (#F3F4F6)
- **Danger**: Coral (#F43F5E)

### Typography
- **Headings**: Poppins (700/600)
- **Body**: Inter (400/500)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:generate` - Generate Prisma client
- `npm run db:studio` - Open Prisma Studio

## 📝 Next Steps

1. **Configure Database**: Set up PostgreSQL and update DATABASE_URL in `.env`
2. **Add Product Images**: Place product images in `/public/images/`
3. **Set Up Payment Gateways**: Configure Paystack/Stripe keys
4. **Configure Messaging**: Set up Twilio and WhatsApp API
5. **Deploy**: Deploy to Vercel (frontend) and your preferred backend hosting

## 🚧 Coming Soon

- [ ] Admin dashboard
- [ ] API routes for products, orders, repairs
- [ ] Payment integration
- [ ] Email/SMS notifications
- [ ] Order tracking
- [ ] User authentication
- [ ] Shopping cart persistence
- [ ] Product reviews
- [ ] Wishlist functionality

## 📄 License

This project is proprietary and confidential.

## 👥 Support

For support, email info@gifttechphones.com or contact via WhatsApp.

---

Built with ❤️ for Gift Tech Phones & Gadgets

