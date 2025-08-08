# Sole Syndicate - Professional Brand Building Platform

A modern, mobile-ready sales funnel website for Sole Syndicate, helping aspiring models turn their presence into a personal brand. Built with Next.js, React, and Tailwind CSS.

## 🚀 Features

- **Sales Funnel Design**: Seamless step-by-step user journey
- **E-commerce Integration**: Subscription tiers and one-time services
- **Mobile-First Design**: Responsive and optimized for all devices
- **Modern UI/UX**: Clean, professional interface with smooth animations
- **Brand Builder**: Interactive tool selection and customization
- **Subscription Management**: Weekly tier-based pricing
- **Resource Library**: Educational content and tools

## 📋 Pages & Flow

1. **Welcome Page** - Introduction to Sole Syndicate
2. **Brand Builder** - Aesthetic selection, name, profile picture, services
3. **Tools Shopping Cart** - Professional branding tools selection
4. **Subscription Tiers** - Weekly plans (Verified, Gold, Platinum, Diamond)
5. **One-Time Services** - Ad packages and combo options
6. **Resources** - Educational content and upcoming courses
7. **Final Page** - Contact form and completion

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Hooks + Zustand
- **Forms**: React Hook Form

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SoleSyndicate
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
SoleSyndicate/
├── app/
│   ├── globals.css          # Global styles and Tailwind config
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page with funnel logic
├── components/
│   ├── WelcomePage.tsx      # Introduction page
│   ├── BrandBuilderPage.tsx # Brand customization
│   ├── ToolsPage.tsx        # Tools shopping cart
│   ├── SubscriptionPage.tsx # Subscription tiers
│   ├── ServicesPage.tsx     # One-time services
│   ├── ResourcesPage.tsx    # Educational resources
│   └── FinalPage.tsx        # Contact and completion
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
- Primary: Purple gradient (`primary-500` to `primary-600`)
- Secondary: Blue gradient (`secondary-500` to `secondary-600`)
- Dark theme: Dark grays (`dark-800` to `dark-900`)

### Content
All content is easily editable in the respective component files:
- Pricing in `SubscriptionPage.tsx` and `ServicesPage.tsx`
- Services in `BrandBuilderPage.tsx`
- Resources in `ResourcesPage.tsx`

## 📱 Mobile Optimization

The website is fully responsive and optimized for:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1280px+)

## 🔧 Build & Deploy

### Build for Production
```bash
npm run build
# or
yarn build
```

### Start Production Server
```bash
npm start
# or
yarn start
```

### Deploy to Vercel
1. Connect your repository to Vercel
2. Vercel will automatically detect Next.js
3. Deploy with default settings

## 🎯 Key Features

### Sales Funnel
- Progressive disclosure of information
- Clear call-to-actions at each step
- Progress indicators and navigation
- Data persistence throughout the journey

### E-commerce Ready
- Subscription tier selection
- One-time service packages
- Shopping cart functionality
- Contact form integration

### Professional Design
- Glass morphism effects
- Smooth animations and transitions
- Consistent branding throughout
- Accessibility considerations

## 🔮 Future Enhancements

- Payment gateway integration (Stripe, PayPal)
- User authentication and accounts
- Dashboard for managing subscriptions
- Analytics and tracking
- Email marketing integration
- Discord bot integration
- Content management system

## 📄 License

This project is proprietary to Sole Syndicate.

## 🤝 Support

For support or questions, contact the Sole Syndicate team through Discord or email.

---

**Built with ❤️ for Sole Syndicate** 