# SmartForm Setup Guide

Complete setup and deployment instructions for SmartForm - Typeform Clone

## Prerequisites

### Option 1: Docker (Recommended)
- Docker Desktop installed ([Download](https://www.docker.com/products/docker-desktop))
- Docker Compose (included with Docker Desktop)
- 2GB+ disk space

### Option 2: Local Development
- Node.js 18+ ([Download](https://nodejs.org/))
- npm 8+ (comes with Node.js)
- 1GB+ disk space

---

## 🐳 Quick Start with Docker (5 minutes)

### Step 1: Navigate to Project Directory
```bash
cd d:\Vision_Astra_Project\Rajath\smartform-project
```

### Step 2: Start the Application
```bash
docker-compose up --build
```

This command will:
- Build the frontend Docker image
- Start the application container
- Map port 3000 to your machine

### Step 3: Access the Application
- Open browser and go to: **http://localhost:3000**

### Step 4: Stop the Application
```bash
docker-compose down
```

---

## 💻 Local Development Setup (10 minutes)

### Step 1: Navigate to Frontend Directory
```bash
cd d:\Vision_Astra_Project\Rajath\smartform-project\frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages (may take 5-10 minutes on first run)

### Step 3: Create Environment File
```bash
# Copy the example env file
cp .env.example .env
```

Or on Windows:
```bash
copy .env.example .env
```

### Step 4: Start Development Server
```bash
npm start
```

The application will automatically open in your default browser at **http://localhost:3000**

### Step 5: Build for Production
```bash
npm run build
```

This creates an optimized production build in the `build/` directory

---

## 📋 Project Structure

```
smartform-project/
├── frontend/                          # React frontend application
│   ├── public/
│   │   └── index.html                # HTML entry point
│   ├── src/
│   │   ├── components/               # Reusable React components
│   │   │   ├── Analytics/
│   │   │   │   └── Analytics.js      # Analytics dashboard
│   │   │   ├── Builder/
│   │   │   │   ├── FormBuilder.js    # Drag-drop form builder
│   │   │   │   └── ConditionalLogicEditor.js  # Logic editor
│   │   │   ├── Renderer/
│   │   │   │   └── FormRenderer.js   # Form display/submission
│   │   │   └── Navigation.js         # Top navigation
│   │   ├── pages/                    # Page components
│   │   │   ├── BuilderPage.js        # Form list & builder
│   │   │   ├── FormPage.js           # Form filling
│   │   │   └── AnalyticsPage.js      # Analytics view
│   │   ├── App.js                    # Main app component
│   │   └── index.js                  # React root
│   ├── package.json                  # Dependencies
│   ├── Dockerfile                    # Docker image definition
│   └── .dockerignore                 # Docker build exclusions
├── docker-compose.yml                # Docker multi-container setup
├── .gitignore                        # Git exclusions
├── README.md                         # Project documentation
└── SETUP.md                          # This file

```

---

## 🎯 First-Time Usage

### Create Your First Form

1. **Click "Create New Form"** button
2. **Enter form name**: e.g., "Customer Feedback"
3. **Click "Create"**
4. **Add fields** by dragging from left panel:
   - Drag "Short Text" field → Name field
   - Drag "Email" field → Email field
   - Drag "Dropdown" field → Rating
5. **Configure each field**:
   - Click edit icon
   - Set label, placeholder, requirements
   - Add options for dropdowns
6. **Add conditional logic**:
   - Click "Add Conditional Logic"
   - Set conditions and actions
7. **Preview form**: Click "Preview" button
8. **Share & collect responses**: Share the link
9. **View analytics**: Click "Analytics" tab

---

## 🔧 Configuration

### Environment Variables

Create `.env` file in `frontend/` directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000

# Environment
NODE_ENV=development
```

### Docker Compose Configuration

Edit `docker-compose.yml` to customize:

```yaml
services:
  frontend:
    ports:
      - "3000:3000"    # Change first port to use different local port
    environment:
      - REACT_APP_API_URL=http://localhost:5000
```

---

## 📦 Dependencies

### Core Dependencies
- **react**: UI framework
- **react-router-dom**: Navigation
- **react-beautiful-dnd**: Drag and drop
- **@chakra-ui/react**: UI components
- **formik**: Form handling
- **yup**: Validation
- **recharts**: Charts
- **axios**: HTTP client

### Dev Dependencies
- **react-scripts**: Build tools

### Install Additional Packages

```bash
cd frontend
npm install <package-name>
```

---

## 🚀 Deployment Options

### Option 1: Docker Production Build

```bash
# Build optimized image
docker build -f frontend/Dockerfile -t smartform:latest frontend/

# Run container
docker run -p 3000:3000 smartform:latest
```

### Option 2: Traditional Node.js Server

```bash
cd frontend
npm run build
npm install -g serve
serve -s build -l 3000
```

### Option 3: Cloud Platforms

#### Heroku
```bash
heroku create smartform-app
git push heroku main
```

#### Vercel
1. Push code to GitHub
2. Import in Vercel
3. Deploy with one click

#### AWS/GCP/Azure
- Use Docker image for containerized deployment
- Configure environment variables
- Set up databases (future backend)

---

## 🐛 Troubleshooting

### Docker Issues

**Container won't start**
```bash
# Check logs
docker-compose logs frontend

# Rebuild everything
docker-compose down
docker-compose up --build --no-cache
```

**Port 3000 already in use**
```bash
# Change port in docker-compose.yml
ports:
  - "3001:3000"  # Maps 3001 → 3000
```

### Node/npm Issues

**Module not found error**
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

**npm command not found**
- Install Node.js from https://nodejs.org/
- Restart terminal after installation

**Slow npm install**
```bash
# Use npm cache clean
npm cache clean --force
npm install
```

### Application Issues

**Blank screen after loading**
- Open browser DevTools (F12)
- Check Console tab for errors
- Check Network tab for failed requests

**Data not persisting**
- Ensure localStorage is enabled
- Check browser's private/incognito mode (disables storage)
- Clear browser cache

**Conditional logic not working**
- Open form in edit mode
- Click field with logic to verify
- Check all referenced fields exist

---

## 📊 Data Management

### Local Storage Keys

- **smartforms**: Array of all forms
- **submissions**: Array of all form submissions

### Exporting Data

```javascript
// In browser console
localStorage.getItem('smartforms')    // JSON for all forms
localStorage.getItem('submissions')   // JSON for all submissions
```

### Clearing Data

```javascript
// In browser console (WARNING: This deletes all data!)
localStorage.clear()
```

---

## 🎨 Customization

### Change UI Colors

Edit Chakra UI theme in future theme configuration:
```javascript
// Example: src/theme.js (when created)
const theme = {
  colors: {
    primary: '#8B5CF6',
  }
}
```

### Add Custom Field Types

Edit `frontend/src/components/Builder/FormBuilder.js`:
```javascript
const FIELD_TYPES = [
  // Add new field type
  { id: 'rating', label: 'Star Rating', icon: '⭐' },
]
```

---

## 📚 Learning Resources

- [React Documentation](https://react.dev/)
- [Chakra UI Guide](https://chakra-ui.com/docs/getting-started)
- [React Router](https://reactrouter.com/)
- [Docker Guide](https://docs.docker.com/get-started/)
- [Formik Docs](https://formik.org/docs/overview)

---

## 🆘 Getting Help

### Check These First
1. Read the main [README.md](README.md)
2. Check browser console (F12) for errors
3. Try clearing browser cache
4. Restart the application

### Debug Mode
```bash
# Start with verbose logging
DEBUG=* npm start
```

### View Logs
```bash
# Docker logs
docker-compose logs -f frontend

# Follow in real-time
docker-compose logs -f
```

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Application loads at http://localhost:3000
- [ ] Can create a new form
- [ ] Can add fields via drag-and-drop
- [ ] Can edit field configuration
- [ ] Can add conditional logic
- [ ] Form preview works
- [ ] Can submit test form
- [ ] Analytics dashboard displays
- [ ] Data persists after refresh

---

## 🎉 You're Ready!

Your SmartForm installation is complete. Start creating powerful forms with:
- ✅ Drag-and-drop builder
- ✅ Advanced conditional logic
- ✅ Detailed analytics
- ✅ Modern responsive design

**Happy form building!** 🚀

---

**Last Updated**: January 2024
**Version**: 1.0.0
