# 🔲 QR Code Generator

A powerful, client-side QR code generator that creates **static, never-expiring QR codes** instantly. All processing happens in your browser - no backend required, no data is sent to any server.

![Version](https://img.shields.io/badge/version-2025.11.24-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)

## ✨ Features

### 📱 QR Code Types
- **URL / Website Link** - Optimized for fastest scanning
- **Plain Text / Company Name** - Simple text encoding
- **V-Card (Contact)** - Save contact information directly
- **Google Maps Location** - Encode addresses with clickable maps
- **Business Card** - Complete business information

### 🎨 Customization Options
- **Logo Upload** - Add your brand logo to QR codes
- **Color Customization** - Choose QR color and background
- **Size Control** - 200px to 1000px
- **Smart Color Locking** - Auto-optimizes for best scanning

### ⚡ Performance Optimizations
- **URL QR Codes (without logo)**: Black & white, Error Level L - fastest scanning
- **URL QR Codes (with logo)**: Customizable colors, Error Level H - reliable with branding
- **V-Card QR Codes**: Beautiful formatted display with icons
- **Location QR Codes**: Multi-line format with address + clickable URL

### 📥 Export Options
- **PNG Download** - High-quality raster image
- **SVG Download** - Scalable vector format
- **Configuration Save** - Export settings as JSON

## 🚀 Quick Start

### 1. Clone or Download
```bash
git clone https://github.com/yourusername/qr-code-generator.git
cd qr-code-generator
```

### 2. Run Local Server
```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx http-server -p 8080
```

### 3. Open in Browser
Navigate to `http://localhost:8080`

## 📖 Usage Guide

### Creating a Simple URL QR Code
1. Select "URL / Website Link" from dropdown
2. Enter your URL (e.g., `https://example.com`)
3. Click "Generate QR Code"
4. Download as PNG or SVG

**Note:** URL QR codes are automatically optimized with black & white colors for fastest scanning!

### Creating a QR Code with Logo
1. Select any QR type
2. Fill in the required information
3. Click "Upload Logo (Optional)" and select your logo
4. **Color pickers will automatically unlock** for customization
5. Generate and download

### Creating a V-Card (Contact) QR Code
1. Select "V-Card (Contact)"
2. Fill in contact details:
   - First Name & Last Name (required)
   - Company, Phone, Email (optional)
   - Address, Website (optional)
3. Generate QR code
4. When scanned, automatically saves to phone contacts!

### Creating a Location QR Code
1. Select "Google Maps Location"
2. Enter location name (optional)
3. Paste Google Maps URL
4. QR code will contain:
   - Address as plain text
   - Google Maps link (clickable)

## 🎯 Smart Features

### Dynamic Color Optimization
- **URL QR (no logo)**: Colors locked to black & white for fastest scan
- **URL QR (with logo)**: Colors unlock for customization
- **Location QR**: Background locked to white for reliability
- **Other types**: Full color customization

### Error Correction Levels
- **Low (L)**: 7% recovery - Used for URL QR without logo (fastest)
- **Medium (M)**: 15% recovery - Default for most types
- **High (H)**: 30% recovery - Used when logo is present

### Logo Sizing
- **URL QR + Logo**: 18% of QR code size (optimized)
- **Other types + Logo**: 20% of QR code size (standard)
- **Padding**: Automatically calculated for best scanning

## 📁 Project Structure

```
qr-code-generator/
│
├── index.html          # Main HTML structure
├── style.css           # Complete styling
├── app.js              # QR generation logic
├── README.md           # This file
│
└── Libraries (CDN):
    └── qrcode-generator v1.4.4
```

## 🔧 Technical Details

### Dependencies
- **qrcode-generator** (v1.4.4) - Core QR code generation library
- No build process required
- Pure vanilla JavaScript

### Browser Compatibility
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)

### Features
- **Client-Side Processing** - All QR generation happens in browser
- **No Server Required** - Static HTML/CSS/JS only
- **Privacy-Focused** - No data sent to external servers
- **Offline Capable** - Works without internet (after initial load)

## 🎨 Customization

### Changing Default Colors
Edit in `index.html`:
```html
<input type="color" id="qrColor" value="#000000">
<input type="color" id="bgColor" value="#ffffff">
```

### Changing Default Size
Edit in `index.html`:
```html
<input type="number" id="qrSize" value="300" min="200" max="1000">
```

### Adding Custom QR Types
1. Add option to `<select id="qrType">` in `index.html`
2. Add case in `renderDynamicForm()` in `app.js`
3. Add case in `generateQRData()` in `app.js`

## 📊 Error Handling

### Common Issues

**QR Code Won't Scan:**
- ✅ Ensure high contrast (black on white is best)
- ✅ Avoid adding very large logos
- ✅ Test with multiple QR scanner apps
- ✅ Check data length (shorter is better)

**Download Not Working:**
- ✅ Check browser console for errors
- ✅ Ensure QR code is generated first
- ✅ Try different browser

**Logo Not Showing:**
- ✅ Upload image files only (PNG, JPG, etc.)
- ✅ Check file size (keep under 1MB)
- ✅ Logo appears in preview section

## 🔍 Version History

### v2025.11.24 - Current
- ✅ Dynamic color unlock when logo is added
- ✅ Smart error correction levels
- ✅ URL QR optimization for fast scanning
- ✅ V-Card formatted display
- ✅ Location QR with multi-line format
- ✅ Download functionality fixed
- ✅ Business card simplified

### Previous Features
- URL, Text, V-Card, Location, Business QR types
- Logo upload and embedding
- Color customization
- Size control
- PNG/SVG export

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **qrcode-generator** library by Kazuhiko Arase
- Inspired by the need for simple, privacy-focused QR generation

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: [nirjhorakash07@gmail.com]

## 🌟 Star History

If you find this project useful, please consider giving it a star! ⭐

---

**Made with ❤️ for the open-source community**

*Last Updated: November 24, 2025*
