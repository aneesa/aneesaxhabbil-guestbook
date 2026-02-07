# Guestbook Slideshow - Aneesa & Habbil

A beautiful, elegant wedding-themed slideshow for displaying guestbook messages (Ucapan) on GitHub Pages. Designed to match the aesthetic of your wedding website.

## Features

- 💐 Elegant wedding-themed design with romantic colors
- 🎯 Auto-play functionality with progress bar
- ⌨️ Keyboard navigation (Arrow keys)
- 📱 Fully responsive design
- 🎨 Beautiful typography with Playfair Display & Poppins fonts
- ⏸️ Pause on hover
- 🌸 Subtle floral background decorations

## Setup for GitHub Pages

1. **Add your guestbook messages (Ucapan)** to `data.js`:
   ```javascript
   const guestbookMessages = [
       {
           name: "Nama Tetamu",
           message: "Ucapan anda di sini"
       },
       // Tambah lebih banyak ucapan...
   ];
   ```

2. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Add guestbook slideshow"
   git push
   ```

3. **Enable GitHub Pages**:
   - Go to your repository settings
   - Navigate to "Pages" section
   - Select source branch (usually `main` or `master`)
   - Select `/ (root)` as the folder
   - Save

4. **Access your slideshow**:
   - Your slideshow will be available at: `https://[username].github.io/[repository-name]/`

## Customization

### Change auto-play interval

Edit `slideshow.js` initialization:
```javascript
new GuestbookSlideshow(guestbookMessages, {
    autoPlay: true,
    autoPlayInterval: 5000 // Change to desired milliseconds
});
```

### Disable auto-play

```javascript
new GuestbookSlideshow(guestbookMessages, {
    autoPlay: false
});
```

### Customize colors

Edit `styles.css` to change the color scheme. The main colors are:
- Primary wedding color: `#8b4513` (brown/sepia)
- Accent color: `#d4a574` (golden brown)
- Background: Soft beige/pink gradient
- You can modify these in various classes throughout the CSS file

## Usage

- **Next/Previous**: Click the arrow buttons or use keyboard arrow keys
- **Jump to slide**: Click on the indicator dots
- **Pause**: Hover over the slideshow
- **Resume**: Move mouse away from the slideshow

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge).
