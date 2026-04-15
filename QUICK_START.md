# 🚀 SmartForm - Quick Start

Get your Typeform clone running in **5 minutes**!

## Option 1: Docker (Easiest - 5 min)

```bash
# Navigate to project
cd d:\Vision_Astra_Project\Rajath\smartform-project

# Start the app
docker-compose up --build

# Open browser
# http://localhost:3000
```

**Done!** ✅ Your form builder is live!

---

## Option 2: Local Node.js (10 min)

```bash
# Navigate to frontend
cd d:\Vision_Astra_Project\Rajath\smartform-project\frontend

# Install packages
npm install

# Start dev server
npm start

# Browser opens automatically at http://localhost:3000
```

---

## 🎯 Now What?

### Create a Form
1. Click **"Create New Form"**
2. Enter a name (e.g., "Customer Survey")
3. Drag fields from left panel to builder
4. Configure each field

### Add Smart Logic
1. Edit a field → Click **"Add Conditional Logic"**
2. Example: "If answer is YES → skip to page 3"
3. Save and test!

### View Analytics
1. Click **"Preview"** to test your form
2. Submit a test response
3. Click **"Analytics"** to see funnel data

---

## 📚 Key Features

✅ **Drag-and-Drop Builder** - Easy form creation  
✅ **10+ Field Types** - Text, email, phone, date, checkboxes, dropdowns  
✅ **Conditional Logic** - Skip pages, show/hide fields  
✅ **Analytics Dashboard** - Track completion rates, funnel drop-off  
✅ **Instant Preview** - Test before sharing  
✅ **Data Persistence** - LocalStorage + Docker support  

---

## 🛠️ Troubleshooting

### Docker won't start?
```bash
docker-compose down
docker-compose up --build --no-cache
```

### Port 3000 in use?
Edit `docker-compose.yml`:
```yaml
ports:
  - "3001:3000"  # Use 3001 instead
```

### npm not found?
Download Node.js: https://nodejs.org/

---

## 📖 Full Documentation

- **[README.md](README.md)** - Complete feature overview
- **[SETUP.md](SETUP.md)** - Detailed setup & deployment
- **[Repository Structure](#project-structure)** - Project layout

---

## 💡 Tips

- **Forms save automatically** to browser storage
- **Test with Preview** before sharing
- **Export responses** by checking browser DevTools → Application → LocalStorage
- **Share form link** via `/form/{formId}` route

---

## 🎉 That's it!

You now have a fully functional form builder with analytics.

**Next Steps:**
1. Create a test form
2. Add some fields
3. Try conditional logic
4. Submit a test response
5. Check analytics

---

**Happy forming!** 📋✨

---

## 🆘 Need Help?

### Check browser console
Press F12 → Console tab → Look for errors

### View Docker logs
```bash
docker-compose logs -f frontend
```

### Restart everything
```bash
docker-compose down
docker-compose up --build
```

---

**Version:** 1.0.0  
**Last Updated:** January 2024
