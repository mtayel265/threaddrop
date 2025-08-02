# ThreadDrop - AI-Powered T-Shirt Design PWA

ThreadDrop is a modern Progressive Web App (PWA) that allows users to create custom T-shirt designs using AI or by uploading their own images. Built with React, Vite, and Supabase.

## Features

### 🎨 Design Creation
- **AI-Generated Designs**: Input a mood, quote, or idea and let AI create unique designs
- **Upload Custom Designs**: Upload your own images (PNG/JPEG) for printing
- **Real-time Preview**: See your design on T-shirt mockups before ordering

### 👕 Customization Options
- Multiple T-shirt sizes (S, M, L, XL, XXL)
- Various T-shirt colors (White, Black, Navy, Red, Purple)
- Print location selection (Front/Back)
- Live preview with customizations

### 🛒 Shopping Experience
- Add designs to cart with full customization
- Complete checkout flow with multiple payment options
- Order tracking and history
- User profile management

### 📱 PWA Features
- Installable on mobile devices
- Offline support
- Responsive design for all screen sizes
- Native app-like experience

### 🔐 Authentication & Security
- Secure user registration with email confirmation
- Protected routes for authenticated users
- User profile management
- Order history tracking

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Backend**: Supabase (Auth + Database + Storage)
- **AI Integration**: Gemini API (ready for integration)
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **PWA**: Service Worker, Web Manifest

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd threaddrop
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   The project includes a `.env` file with Supabase credentials. For Gemini AI integration, add your API key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Database Setup**
   The app connects to the provided Supabase instance. You may need to set up the database schema:

   ```sql
   -- Users table (extends Supabase auth.users)
   CREATE TABLE users (
     id UUID PRIMARY KEY REFERENCES auth.users(id),
     email TEXT NOT NULL,
     first_name TEXT NOT NULL,
     last_name TEXT NOT NULL,
     phone TEXT,
     country TEXT NOT NULL,
     city TEXT NOT NULL,
     address TEXT NOT NULL,
     created_at TIMESTAMPTZ DEFAULT NOW(),
     updated_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Orders table
   CREATE TABLE orders (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES users(id),
     items JSONB NOT NULL,
     total DECIMAL(10,2) NOT NULL,
     status TEXT DEFAULT 'processing',
     created_at TIMESTAMPTZ DEFAULT NOW(),
     updated_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Featured designs table
   CREATE TABLE designs (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     title TEXT NOT NULL,
     image_url TEXT NOT NULL,
     prompt TEXT,
     is_featured BOOLEAN DEFAULT false,
     created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;
   ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
   ALTER TABLE designs ENABLE ROW LEVEL SECURITY;

   -- Create policies
   CREATE POLICY "Users can read own data" ON users FOR SELECT USING (auth.uid() = id);
   CREATE POLICY "Users can update own data" ON users FOR UPDATE USING (auth.uid() = id);
   CREATE POLICY "Users can read own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
   CREATE POLICY "Users can create orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);
   CREATE POLICY "Anyone can read featured designs" ON designs FOR SELECT USING (is_featured = true);
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main app layout with navigation
│   └── ProtectedRoute.tsx # Route protection wrapper
├── contexts/           # React context providers
│   ├── AuthContext.tsx # Authentication state management
│   └── CartContext.tsx # Shopping cart state management
├── lib/               # External service configurations
│   └── supabase.ts    # Supabase client and types
├── pages/             # Page components
│   ├── Landing.tsx    # Landing/splash page
│   ├── SignUp.tsx     # Multi-step user registration
│   ├── SignIn.tsx     # User authentication
│   ├── Home.tsx       # Authenticated user home
│   ├── Design.tsx     # Design creation interface
│   ├── Showcase.tsx   # Featured designs gallery
│   ├── Profile.tsx    # User profile management
│   ├── Cart.tsx       # Shopping cart
│   ├── Checkout.tsx   # Payment flow
│   └── OrderConfirmation.tsx # Order success page
├── utils/             # Utility functions
│   └── gemini.ts      # AI integration utilities
├── App.tsx            # Main app component with routing
└── main.tsx           # App entry point
```

## Key Features Implementation

### Multi-Step Registration
- Step 1: Personal info, email, password, address
- Step 2: Phone number
- Email confirmation required before login

### AI Design Generation
- Integrated with Gemini API (ready for API key)
- Fallback to curated placeholder designs
- Real-time design preview

### Shopping Cart & Checkout
- Persistent cart state using React Context
- Multiple payment methods (Card, Vodafone Cash, Fawry)
- Order management and tracking

### PWA Features
- Service worker for offline functionality
- Web manifest for installability
- Responsive design for mobile-first experience

## Deployment

### Build the project
```bash
npm run build
```

### Deploy to Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

## Environment Variables

```env
# Supabase Configuration (provided)
VITE_SUPABASE_URL=https://jtczzaghynylhdxooawk.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0Y3p6YWdoeW55bGhkeG9vYXdrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE0MDM1NDcsImV4cCI6MjA2Njk3OTU0N30.v_uqYfd5CvZMOo1aWaTduazxEcZbnjw9U6i66Ip7JcE

# Gemini AI (add your key)
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@threaddrop.com or open an issue on GitHub.