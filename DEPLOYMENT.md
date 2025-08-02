# Deployment Guide

This guide covers different deployment options for ThreadDrop.

## Netlify Deployment (Recommended)

### Automatic Deployment via GitHub

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Set build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

3. **Environment Variables**:
   Add these in Netlify dashboard under Site settings > Environment variables:
   ```
   VITE_SUPABASE_URL=https://jtczzaghynylhdxooawk.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

### Manual Deployment

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**:
   - Drag and drop the `dist` folder to Netlify
   - Or use Netlify CLI:
     ```bash
     npm install -g netlify-cli
     netlify deploy --prod --dir=dist
     ```

## Vercel Deployment

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel --prod
   ```

3. **Environment Variables**:
   Add via Vercel dashboard or CLI:
   ```bash
   vercel env add VITE_SUPABASE_URL
   vercel env add VITE_SUPABASE_ANON_KEY
   vercel env add VITE_GEMINI_API_KEY
   ```

## GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**:
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://yourusername.github.io/threaddrop"
   }
   ```

3. **Deploy**:
   ```bash
   npm run build
   npm run deploy
   ```

## Firebase Hosting

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Firebase**:
   ```bash
   firebase init hosting
   ```

3. **Configure firebase.json**:
   ```json
   {
     "hosting": {
       "public": "dist",
       "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
       "rewrites": [
         {
           "source": "**",
           "destination": "/index.html"
         }
       ]
     }
   }
   ```

4. **Deploy**:
   ```bash
   npm run build
   firebase deploy
   ```

## Environment Variables

Make sure to set these environment variables in your deployment platform:

- `VITE_SUPABASE_URL`: Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key
- `VITE_GEMINI_API_KEY`: Your Gemini API key (optional)

## Custom Domain

### Netlify
1. Go to Site settings > Domain management
2. Add custom domain
3. Configure DNS records as instructed

### Vercel
1. Go to Project settings > Domains
2. Add your domain
3. Configure DNS records

## SSL Certificate

Most platforms (Netlify, Vercel, Firebase) provide automatic SSL certificates. For custom deployments, use Let's Encrypt or your hosting provider's SSL options.

## Performance Optimization

1. **Enable compression** (gzip/brotli)
2. **Set cache headers** for static assets
3. **Use CDN** for global distribution
4. **Monitor performance** with tools like Lighthouse

## Troubleshooting

### Build Failures
- Check Node.js version (18+ required)
- Verify all dependencies are installed
- Check for TypeScript errors

### Runtime Errors
- Verify environment variables are set
- Check browser console for errors
- Ensure Supabase configuration is correct

### PWA Issues
- Verify manifest.json is accessible
- Check service worker registration
- Test offline functionality

For more help, check the project's GitHub issues or create a new one.