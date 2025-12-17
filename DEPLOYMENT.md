# Deployment Guide - AI Resume Analyzer

## 🎯 What You Have Built
- **Backend**: n8n workflow with Groq AI integration
- **Database**: MongoDB for storing analyses
- **Frontend**: React + Vite production-ready UI

---

## 📦 Current Status
✅ Production build created in `resume-analyzer-ui/dist/` folder

---

## 🚀 Deployment Options

### Option 1: Local Deployment (Recommended for Testing)

**What's Already Running:**
- Docker containers (n8n + MongoDB) at http://localhost:5678
- Production build ready in `dist/` folder

**To Serve the Frontend:**

```powershell
# Option A: Using Python (if installed)
cd "resume-analyzer-ui\dist"
python -m http.server 8080
# Access at: http://localhost:8080

# Option B: Using Node.js serve package
npm install -g serve
cd "resume-analyzer-ui\dist"
serve -s . -p 8080
# Access at: http://localhost:8080
```

---

### Option 2: Cloud Deployment

#### **Backend (n8n + MongoDB)**

**Option A: Railway.app (Free Tier)**
1. Sign up at https://railway.app
2. Create new project from GitHub
3. Add services: MongoDB and n8n
4. Set environment variables from `docker-compose.yml`
5. Note the public URL for n8n webhook

**Option B: Render.com (Free Tier)**
1. Sign up at https://render.com
2. Create Docker deployment
3. Upload your `docker-compose.yml`
4. Deploy both services

**Option C: DigitalOcean/AWS/Azure**
1. Create a VPS/EC2 instance
2. Install Docker and Docker Compose
3. Upload your project folder
4. Run: `docker-compose up -d`
5. Configure firewall to allow port 5678

#### **Frontend (React App)**

**Option A: Vercel (Recommended - Free)**
```powershell
# Install Vercel CLI
npm install -g vercel

# Deploy
cd "resume-analyzer-ui"
vercel
```

**Option B: Netlify (Free)**
1. Sign up at https://netlify.com
2. Drag & drop the `dist/` folder
3. Site is live instantly!

**Option C: GitHub Pages**
```powershell
# Install gh-pages
cd "resume-analyzer-ui"
npm install --save-dev gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

---

## ⚙️ Important: Update API URL

When deploying to cloud, you'll need to update the backend URL in the React app:

**File**: `resume-analyzer-ui/src/App.jsx`

Change this line (around line 34):
```javascript
const response = await fetch('http://localhost:5678/webhook/resume-analyze', {
```

To your deployed n8n URL:
```javascript
const response = await fetch('https://your-n8n-url.com/webhook/resume-analyze', {
```

Then rebuild:
```powershell
npm run build
```

---

## 🔐 Security Considerations

Before deploying publicly:

1. **Add CORS to n8n**:
   - In n8n workflow settings, enable CORS
   - Or add allowed origins in n8n environment variables

2. **Secure MongoDB**:
   - Change default password
   - Enable authentication
   - Use strong credentials

3. **Add Rate Limiting**:
   - Protect your API from abuse
   - Consider using Cloudflare

4. **Environment Variables**:
   - Don't commit API keys (Groq API key)
   - Use .env files for secrets

---

## 📊 Quick Local Test

1. Make sure Docker is running:
   ```powershell
   docker ps
   ```
   You should see n8n and MongoDB containers

2. Serve the production build:
   ```powershell
   cd "resume-analyzer-ui\dist"
   python -m http.server 8080
   ```

3. Open: http://localhost:8080
4. Upload a resume and test!

---

## 🎨 What's Included in Production Build

- Minified JavaScript (~63KB gzipped)
- Optimized CSS (~2.35KB gzipped)
- All assets and images
- Fully responsive design
- Fast loading times

---

## 📝 Next Steps

1. **For Personal Use**: Just run locally with Docker + serve the dist folder
2. **For Public Demo**: Deploy frontend to Vercel/Netlify (free)
3. **For Production**: Deploy everything to cloud (Railway/Render/AWS)

---

## 🆘 Need Help?

- Frontend not loading? Check if backend URL is correct
- CORS errors? Enable CORS in n8n workflow settings
- MongoDB errors? Check connection string in docker-compose.yml
- Build errors? Run `npm install` and try again

Your app is ready to deploy! 🚀
