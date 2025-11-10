# Remy's Gift List

A simple, beautiful gift list website for tracking birthday, Hanukkah, and other special occasion gift ideas.

## Features

- Clean, modern UI with animated gradients
- Easy navigation between different gift categories
- Responsive design
- Client-side routing

## Setup for GitHub Pages

1. **Create a new repository on GitHub**
   - Go to github.com and create a new repository
   - Name it something like `gift-list` or `remys-gift-list`

2. **Push your files to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click on **Settings**
   - Scroll down to **Pages** in the left sidebar
   - Under **Source**, select **Deploy from a branch**
   - Choose **main** branch and **/ (root)** folder
   - Click **Save**

4. **Your site will be live at:**
   `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## Files

- `Index.html` - Main HTML file
- `Gift-List.css` - Stylesheet
- `Gift-List.js` - JavaScript for navigation and content

## Note

GitHub Pages serves static files directly, so you don't need `server.js`, `package.json`, or `app.toml` for deployment. These files can be removed if you want, but they won't cause any issues.

