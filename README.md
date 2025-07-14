# StockView - Intelligent Inventory Management

A modern inventory management application built with Next.js, React, TypeScript, and Tailwind CSS. Features AI-powered insights, dead stock analysis, and real-time financial tracking.

## Features

- 📊 **Dashboard Overview** - Real-time metrics and insights
- ⚠️ **Dead Stock Risk Analysis** - AI-powered predictions with real-time API integration
- 💰 **Financial Insights** - Track amounts wasted and saved
- 📦 **Inventory Management** - Comprehensive inventory tracking
- 📈 **Advanced Analytics** - Interactive charts and visualizations
- 🔄 **Proxy API Backend** - Seamless integration with Waste Reduction System API
- 🌓 **Dark Mode Support** - Built-in theme switching
- 🎨 **Modern UI** - Fluid animations and responsive design

## Tech Stack

- **Framework:** Next.js 14
- **UI:** React 18
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui
- **Charts:** Recharts
- **State Management:** TanStack Query
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Type Safety:** TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm
- Waste Reduction System API (backend service)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fluent-stock-view
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Configure environment variables:
```bash
# Create a .env.local file
cp env.example .env.local

# Edit .env.local and set your API URL
NEXT_PUBLIC_API_URL=http://localhost:8000
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
fluent-stock-view/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   ├── providers.tsx        # Client-side providers
│   ├── globals.css          # Global styles
│   ├── app/                 # Dashboard routes
│   │   ├── layout.tsx       # Dashboard layout
│   │   ├── dashboard/       # Dashboard page
│   │   ├── dead-stock/      # Dead stock analysis
│   │   ├── insights/        # Financial insights
│   │   ├── inventory/       # Inventory management
│   │   └── analytics/       # Analytics page
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui components
│   │   └── ...             # Custom components
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Utility functions
├── public/                  # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## API Integration

The application includes a proxy backend that forwards requests to the Waste Reduction System API. Available endpoints:

- `GET /api/health` - Check API health status
- `GET /api/users` - Get all users with dietary preferences
- `GET /api/categories` - Get product categories
- `GET /api/recommendations/[userId]` - Get personalized recommendations
- `GET /api/dead-stock-risk` - Get products at risk of becoming dead stock
- `GET /api/products` - Get all products with optional filters:
  - `?category=Meat` - Filter by category
  - `?diet_type=vegan` - Filter by diet type
  - `?min_discount=30` - Filter by minimum discount percentage
  - `?max_days_until_expiry=7` - Filter products expiring soon

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Waste Reduction System API URL
NEXT_PUBLIC_API_URL=http://localhost:8000  # Development
# NEXT_PUBLIC_API_URL=https://api.wasterestoration.com  # Production
```

## Deployment

The easiest way to deploy this Next.js app is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<repository-url>)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
