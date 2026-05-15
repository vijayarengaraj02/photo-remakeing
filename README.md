# 📸 Lens & Light — Photography Portfolio

Full-stack Node.js photography portfolio website.

## Tech Stack
- **Frontend**: HTML, CSS, EJS templates, Vanilla JS
- **Backend**: Node.js + Express
- **Database**: SQLite (no setup needed — auto-created)
- **File uploads**: Multer

## Quick Start

### 1. Install dependencies
```bash
cd photo-portfolio
npm install
```

### 2. Run the server
```bash
npm start
# or for development (auto-restart):
npm run dev
```

### 3. Open in browser
```
http://localhost:3000          ← Public website
http://localhost:3000/admin    ← Admin panel
```

### 4. Admin login (default)
```
Username: admin
Password: admin123
```

## Project Structure
```
photo-portfolio/
├── server.js          ← Entry point
├── database.js        ← SQLite setup & seed data
├── middleware/
│   └── auth.js        ← Login protection
├── routes/
│   ├── photos.js      ← Public pages (home, gallery, contact)
│   ├── auth.js        ← Login / logout
│   └── admin.js       ← Admin panel + file upload
├── views/
│   ├── partials/      ← header, footer, photo placeholder
│   ├── index.ejs      ← Home page
│   ├── gallery.ejs    ← Gallery with filter
│   ├── photo.ejs      ← Single photo view
│   ├── contact.ejs    ← Contact form
│   ├── login.ejs      ← Admin login
│   └── admin/
│       └── dashboard.ejs  ← Admin panel
└── public/
    ├── css/style.css  ← All styles (CSS variables)
    ├── js/main.js     ← Frontend interactions
    └── uploads/       ← Uploaded photos stored here
```

## Features
- 🖼️ Photo gallery with category filter
- ⭐ Featured photos on homepage
- 📤 Admin photo upload (JPG/PNG/WEBP up to 10MB)
- 🗑️ Delete photos from admin panel
- 📬 Contact form with message inbox
- 🔐 Password-protected admin panel
- 📱 Responsive design

## Deploying to Production
1. Set `PORT` environment variable
2. Change session secret in `server.js`
3. Change admin password via database or add a settings page
4. Use a process manager like PM2: `pm2 start server.js`
