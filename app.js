/**
 * QR Code Generator Application
 * Generates static, never-expiring QR codes client-side
 * All processing happens in the browser - no backend required
 */

// Global variables
let logoDataURL = null;
let currentQRData = null;
let currentLocationName = null; // Store location name separately
let qrCodeInstance = null;

// DOM Elements
let qrTypeSelect, dynamicForm, generateBtn, qrPreview;
let downloadSection, dataPreview, encodedData;
let logoUpload, logoPreview;

/**
 * Initialize the application
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...');
    console.log('🔄 APP.JS VERSION: 2025-11-24 - URL QR WITH LOGO FIX');
    
    // Initialize DOM elements
    qrTypeSelect = document.getElementById('qrType');
    dynamicForm = document.getElementById('dynamicForm');
    generateBtn = document.getElementById('generateBtn');
    qrPreview = document.getElementById('qrPreview');
    downloadSection = document.getElementById('downloadSection');
    dataPreview = document.getElementById('dataPreview');
    encodedData = document.getElementById('encodedData');
    logoUpload = document.getElementById('logoUpload');
    logoPreview = document.getElementById('logoPreview');
    
    // Set up event listeners
    qrTypeSelect.addEventListener('change', function() {
        renderDynamicForm();
        updateBackgroundColorState(); // Update bg color field state when type changes
    });
    generateBtn.addEventListener('click', generateQRCode);
    logoUpload.addEventListener('change', handleLogoUpload);
    document.getElementById('downloadPNG').addEventListener('click', downloadPNG);
    document.getElementById('downloadSVG').addEventListener('click', downloadSVG);
    document.getElementById('saveConfig').addEventListener('click', saveConfiguration);
    
    // Initial state for background color
    updateBackgroundColorState();
    
    // Auto-regenerate when customization options change (if QR already exists)
    const qrColorInput = document.getElementById('qrColor');
    const bgColorInput = document.getElementById('bgColor');
    const qrSizeInput = document.getElementById('qrSize');
    
    // Use both 'input' and 'change' events for better browser compatibility
    qrColorInput.addEventListener('change', function() {
        console.log('QR Color changed to:', this.value);
        if (currentQRData) {
            generateQRCode(true); // Regenerate with existing data
        }
    });
    
    qrColorInput.addEventListener('input', function() {
        if (currentQRData) {
            generateQRCode(true); // Regenerate with existing data
        }
    });
    
    bgColorInput.addEventListener('change', function() {
        console.log('BG Color changed to:', this.value);
        if (currentQRData) {
            generateQRCode(true); // Regenerate with existing data
        }
    });
    
    bgColorInput.addEventListener('input', function() {
        if (currentQRData) {
            generateQRCode(true); // Regenerate with existing data
        }
    });
    
    qrSizeInput.addEventListener('change', function() {
        console.log('Size changed to:', this.value);
        if (currentQRData) {
            generateQRCode(true); // Regenerate with existing data
        }
    });
    
    qrSizeInput.addEventListener('input', function() {
        if (currentQRData) {
            generateQRCode(true); // Regenerate with existing data
        }
    });
    
    // Render initial form
    renderDynamicForm();
    
    console.log('Initialization complete');
});

/**
 * Update background color field state based on QR type
 * Background is ALWAYS WHITE for optimal scanning
 * QR color is customizable but validated for contrast
 */
function updateBackgroundColorState() {
    const qrType = document.getElementById('qrType').value;
    const bgColorInput = document.getElementById('bgColor');
    const qrColorInput = document.getElementById('qrColor');
    const bgColorLabel = document.querySelector('label[for="bgColor"]');
    const qrColorLabel = document.querySelector('label[for="qrColor"]');
    
    // ALWAYS lock background to white for 100% scanning accuracy
    bgColorInput.disabled = true;
    bgColorInput.value = '#ffffff';
    bgColorInput.style.opacity = '0.5';
    bgColorInput.style.cursor = 'not-allowed';
    
    // QR color is ALWAYS editable
    qrColorInput.disabled = false;
    qrColorInput.style.opacity = '1';
    qrColorInput.style.cursor = 'pointer';
    
    // Update labels
    if (bgColorLabel) {
        bgColorLabel.innerHTML = 'Background Color <small style="color: #999;">(Fixed White for 100% Scan)</small>';
    }
    if (qrColorLabel) {
        qrColorLabel.innerHTML = 'QR Color <small style="color: #48bb78;">(Dark colors scan best)</small>';
    }
    
    console.log('✅ Background LOCKED to white | QR color customizable');
}

/**
 * Render dynamic form based on selected QR type
 */
function renderDynamicForm() {
    const qrType = qrTypeSelect.value;
    let formHTML = '';
    
    // Clear stored QR data when changing form type
    currentQRData = null;
    currentLocationName = null; // Clear location name too
    console.log('Form type changed to:', qrType, '- cleared stored QR data');
    
    switch(qrType) {
        case 'url':
            formHTML = `
                <div class="form-group">
                    <label for="url">Website URL</label>
                    <input type="url" id="url" class="form-control" placeholder="https://example.com" required>
                </div>
            `;
            break;
            
        case 'text':
            formHTML = `
                <div class="form-group">
                    <label for="text">Text / Company Name</label>
                    <textarea id="text" class="form-control" placeholder="Enter your text or company name" required></textarea>
                </div>
            `;
            break;
            
        case 'vcard':
            formHTML = `
                <div class="input-grid">
                    <div class="form-group">
                        <label for="firstName">First Name</label>
                        <input type="text" id="firstName" class="form-control" placeholder="John" required>
                    </div>
                    <div class="form-group">
                        <label for="lastName">Last Name</label>
                        <input type="text" id="lastName" class="form-control" placeholder="Doe" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="company">Company</label>
                    <input type="text" id="company" class="form-control" placeholder="Company Name">
                </div>
                <div class="input-grid">
                    <div class="form-group">
                        <label for="phone">Phone</label>
                        <input type="tel" id="phone" class="form-control" placeholder="+1234567890">
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" class="form-control" placeholder="john@example.com">
                    </div>
                </div>
                <div class="form-group">
                    <label for="address">Address</label>
                    <input type="text" id="address" class="form-control" placeholder="123 Main St, City, State, ZIP">
                </div>
                <div class="form-group">
                    <label for="website">Website</label>
                    <input type="url" id="website" class="form-control" placeholder="https://example.com">
                </div>
            `;
            break;
            
        case 'location':
            formHTML = `
                <div class="form-group">
                    <label for="locationName">Location Name (Optional)</label>
                    <input type="text" id="locationName" class="form-control" placeholder="e.g., My Business, Home, Office">
                </div>
                <div class="form-group">
                    <label for="mapsUrl">Paste Google Maps Link</label>
                    <input type="url" id="mapsUrl" class="form-control" placeholder="https://maps.google.com/..." required>
                    <small style="display: block; margin-top: 8px; color: #666;">
                        💡 Paste any Google Maps link - coordinates will be extracted automatically
                    </small>
                </div>
            `;
            break;
            
        case 'business':
            formHTML = `
                <div class="form-group">
                    <label for="businessName">Business Name</label>
                    <input type="text" id="businessName" class="form-control" placeholder="My Business" required>
                </div>
                <div class="form-group">
                    <label for="businessCategory">Business Category</label>
                    <input type="text" id="businessCategory" class="form-control" placeholder="e.g., Restaurant, Retail, Tech">
                </div>
                <div class="form-group">
                    <label for="businessDescription">Business Description</label>
                    <textarea id="businessDescription" class="form-control" placeholder="Describe your business..."></textarea>
                </div>
                <div class="input-grid">
                    <div class="form-group">
                        <label for="businessPhone">Phone</label>
                        <input type="tel" id="businessPhone" class="form-control" placeholder="+1234567890">
                    </div>
                    <div class="form-group">
                        <label for="businessEmail">Email</label>
                        <input type="email" id="businessEmail" class="form-control" placeholder="info@business.com">
                    </div>
                </div>
                <div class="form-group">
                    <label for="businessWebsite">Website</label>
                    <input type="url" id="businessWebsite" class="form-control" placeholder="https://mybusiness.com">
                </div>
                <div class="form-group">
                    <label for="businessAddress">Address</label>
                    <input type="text" id="businessAddress" class="form-control" placeholder="123 Business Ave, City">
                </div>
            `;
            break;
    }
    
    dynamicForm.innerHTML = formHTML;
    
    // Clear stored QR data when location URL changes
    if (qrType === 'location') {
        setTimeout(function() {
            const mapsUrlInput = document.getElementById('mapsUrl');
            if (mapsUrlInput) {
                mapsUrlInput.addEventListener('input', function() {
                    currentQRData = null;
                    currentLocationName = null;
                    console.log('🔄 Location URL changed - cleared stored QR data');
                });
            }
        }, 100);
    }
}

/**
 * Extract coordinates from Google Maps URL
 */
function extractCoordinatesFromMapsUrl() {
    const mapsUrl = document.getElementById('mapsUrl').value.trim();
    
    if (!mapsUrl) {
        alert('Please paste a Google Maps link first');
        return;
    }
    
    try {
        // Try to extract coordinates from various Google Maps URL formats
        let lat = null, lng = null;
        
        // Format 1: @37.7749,-122.4194
        let match = mapsUrl.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
        if (match) {
            lat = match[1];
            lng = match[2];
        }
        
        // Format 2: q=37.7749,-122.4194
        if (!lat) {
            match = mapsUrl.match(/[?&]q=(-?\d+\.\d+),(-?\d+\.\d+)/);
            if (match) {
                lat = match[1];
                lng = match[2];
            }
        }
        
        // Format 3: ll=37.7749,-122.4194
        if (!lat) {
            match = mapsUrl.match(/[?&]ll=(-?\d+\.\d+),(-?\d+\.\d+)/);
            if (match) {
                lat = match[1];
                lng = match[2];
            }
        }
        
        // Format 4: /place/.../@lat,lng
        if (!lat) {
            match = mapsUrl.match(/\/place\/[^/]+\/@(-?\d+\.\d+),(-?\d+\.\d+)/);
            if (match) {
                lat = match[1];
                lng = match[2];
            }
        }
        
        if (lat && lng) {
            // Store coordinates in a hidden data attribute on the maps URL input
            const mapsUrlInput = document.getElementById('mapsUrl');
            mapsUrlInput.setAttribute('data-lat', lat);
            mapsUrlInput.setAttribute('data-lng', lng);
            
            // Try to extract location name from URL
            const nameMatch = mapsUrl.match(/\/place\/([^/@]+)/);
            if (nameMatch) {
                const placeName = decodeURIComponent(nameMatch[1].replace(/\+/g, ' '));
                document.getElementById('locationName').value = placeName;
            }
            
            // Generate the full URL to show user
            const fullUrl = `https://www.google.com/maps?q=${lat},${lng}`;
            alert('✅ Coordinates extracted successfully!\n\nFull Google Maps URL:\n' + fullUrl);
            console.log('Extracted coordinates:', { lat, lng });
            console.log('Full URL:', fullUrl);
        } else {
            alert('❌ Could not extract coordinates from this URL.\n\nMake sure you\'re using a valid Google Maps link with location coordinates.');
        }
    } catch (error) {
        console.error('Error extracting coordinates:', error);
        alert('Error extracting coordinates. Please enter them manually.');
    }
}

/**
 * Handle logo file upload
 */
function handleLogoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            logoDataURL = e.target.result;
            logoPreview.innerHTML = `<img src="${logoDataURL}" alt="Logo Preview">`;
            console.log('Logo uploaded');
            // Update color picker state when logo is uploaded
            updateBackgroundColorState();
            // Regenerate QR if one exists to apply logo
            if (currentQRData) {
                generateQRCode(true);
            }
        };
        reader.readAsDataURL(file);
    } else {
        // Logo was removed/cleared
        logoDataURL = null;
        logoPreview.innerHTML = '';
        console.log('Logo removed');
        // Update color picker state when logo is removed
        updateBackgroundColorState();
        // Regenerate QR if one exists to remove logo
        if (currentQRData) {
            generateQRCode(true);
        }
    }
}

/**
 * Generate QR data based on selected type
 */
function generateQRData() {
    const qrType = qrTypeSelect.value;
    let data = '';
    
    switch(qrType) {
        case 'url':
            const url = document.getElementById('url').value;
            if (!url) {
                alert('Please enter a URL');
                return null;
            }
            data = url;
            break;
            
        case 'text':
            const text = document.getElementById('text').value;
            if (!text) {
                alert('Please enter text');
                return null;
            }
            data = text;
            break;
            
        case 'vcard':
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const company = document.getElementById('company').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            const address = document.getElementById('address').value;
            const website = document.getElementById('website').value;
            
            console.log('📇 V-CARD GENERATION:');
            console.log('First Name:', firstName);
            console.log('Last Name:', lastName);
            console.log('Company:', company);
            console.log('Phone:', phone);
            console.log('Email:', email);
            console.log('Address:', address);
            console.log('Website:', website);
            
            if (!firstName || !lastName) {
                alert('Please enter at least first and last name');
                return null;
            }
            
            data = `BEGIN:VCARD
VERSION:3.0
N:${lastName};${firstName};;;
FN:${firstName} ${lastName}`;
            
            if (company) data += `\nORG:${company}`;
            if (phone) data += `\nTEL:${phone}`;
            if (email) data += `\nEMAIL:${email}`;
            if (address) data += `\nADR:;;${address};;;;`;
            if (website) data += `\nURL:${website}`;
            
            data += '\nEND:VCARD';
            
            console.log('========================================');
            console.log('📦 V-CARD QR CODE DATA:');
            console.log(data);
            console.log('📊 Total Length:', data.length, 'characters');
            console.log('========================================');
            
            break;
            
        case 'location':
            const mapsUrlInput = document.getElementById('mapsUrl');
            const mapsUrl = mapsUrlInput.value.trim();
            const locationName = document.getElementById('locationName').value.trim();
            
            console.log('🔍 READING LOCATION FORM DATA:');
            console.log('Maps URL:', mapsUrl);
            console.log('Location Name:', locationName);
            console.log('Location Name Length:', locationName.length);
            
            if (!mapsUrl) {
                alert('Please paste a Google Maps link');
                return null;
            }
            
            // Verify it's a valid Google Maps URL
            if (!mapsUrl.includes('google.com/maps')) {
                alert('❌ Please enter a valid Google Maps URL');
                return null;
            }
            
            // Use the EXACT URL the user provided - don't modify it
            data = mapsUrl;
            
            // Store location name separately in global variable
            currentLocationName = locationName;
            
            console.log('========================================');
            console.log('📍 LOCATION QR CODE GENERATION:');
            console.log('📝 Location Name from form:', locationName);
            console.log('📏 Location Name Length:', locationName.length);
            console.log('💾 Stored in currentLocationName global:', currentLocationName);
            console.log('🔗 Using EXACT URL provided:', data);
            console.log('📊 URL Length:', data.length);
            console.log('========================================');
            
            break;
            
        case 'business':
            const businessName = document.getElementById('businessName').value;
            const businessCategory = document.getElementById('businessCategory').value;
            const businessDescription = document.getElementById('businessDescription').value;
            const businessPhone = document.getElementById('businessPhone').value;
            const businessEmail = document.getElementById('businessEmail').value;
            const businessWebsite = document.getElementById('businessWebsite').value;
            const businessAddress = document.getElementById('businessAddress').value;
            
            if (!businessName) {
                alert('Please enter business name');
                return null;
            }
            
            data = `${businessName}\n`;
            if (businessCategory) data += `Category: ${businessCategory}\n`;
            if (businessDescription) data += `\n${businessDescription}\n`;
            if (businessPhone) data += `\nPhone: ${businessPhone}`;
            if (businessEmail) data += `\nEmail: ${businessEmail}`;
            if (businessWebsite) data += `\nWebsite: ${businessWebsite}`;
            if (businessAddress) data += `\nAddress: ${businessAddress}`;
            break;
    }
    
    return data;
}

/**
 * Calculate contrast ratio between two colors
 */
function getContrast(color1, color2) {
    const lum1 = getLuminance(color1);
    const lum2 = getLuminance(color2);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return (brightest + 0.05) / (darkest + 0.05);
}

/**
 * Calculate relative luminance of a color
 */
function getLuminance(color) {
    // Convert hex to RGB
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16) / 255;
    const g = parseInt(hex.substr(2, 2), 16) / 255;
    const b = parseInt(hex.substr(4, 2), 16) / 255;
    
    // Apply gamma correction
    const rLinear = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
    const gLinear = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
    const bLinear = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);
    
    // Calculate luminance
    return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
}

/**
 * Generate QR Code with custom styling
 * @param {boolean} regenerateOnly - If true, only regenerate with current data (don't read form again)
 */
function generateQRCode(regenerateOnly = false) {
    console.log('=== GENERATE START ===', regenerateOnly ? '(Regenerate Only)' : '(New Data)');
    
    // Get QR data - if regenerating, use stored data; otherwise get fresh from form
    let data;
    if (regenerateOnly && currentQRData) {
        data = currentQRData;
        console.log('Using stored QR data for regeneration');
    } else {
        data = generateQRData();
        if (!data) {
            console.log('No data - aborting');
            return;
        }
        currentQRData = data;
    }
    
    console.log('Generating QR for data:', data);
    console.log('Data length:', data.length, 'characters');
    
    // Get QR type
    const qrType = document.getElementById('qrType').value;
    
    // Get settings - use let so we can update them
    let qrColor = document.getElementById('qrColor').value;
    let bgColor = document.getElementById('bgColor').value;
    const qrSize = parseInt(document.getElementById('qrSize').value);
    
    console.log('QR Settings:', { qrColor, bgColor, qrSize });
    console.log('Has Logo:', logoDataURL !== null);
    
    // ALWAYS force white background for 100% scanning accuracy
    bgColor = '#ffffff';
    document.getElementById('bgColor').value = bgColor;
    console.log('✅ Background forced to WHITE for optimal scanning');
    
    // Validate QR color has good contrast with white background
    const contrast = getContrast(qrColor, bgColor);
    console.log('Color contrast ratio:', contrast.toFixed(2), '(White background + User QR color)');
    
    // Require minimum contrast for reliable scanning
    const minContrast = logoDataURL ? 2.5 : 3.5; // More lenient with logo (high error correction)
    
    if (contrast < minContrast) {
        console.warn('⚠️ LOW CONTRAST - QR color too light!');
        
        // Calculate luminance to determine if color is too light
        const qrLuminance = getLuminance(qrColor);
        
        if (qrLuminance > 0.5) {
            // Color is too light - force to dark for scanning
            const oldColor = qrColor;
            qrColor = '#000000'; // Force black
            document.getElementById('qrColor').value = qrColor;
            
            alert('⚠️ QR Color Too Light!\n\nYour selected color (' + oldColor + ') is too light and won\'t scan reliably.\n\n✅ Changed to BLACK for 100% scanning accuracy.\n\nTip: Use dark colors (black, navy, dark green, etc.) for best results!');
            console.log('Forced QR color from', oldColor, 'to BLACK for scanning');
        } else {
            // Color is dark enough but still warn
            alert('⚠️ Low Contrast Warning\n\nContrast: ' + contrast.toFixed(2) + ':1 (minimum: ' + minContrast.toFixed(1) + ':1)\n\nYour QR code may be harder to scan. Consider using a darker color for 100% reliability.');
        }
    } else {
        console.log('✅ Good contrast - QR will scan reliably');
    }
    
    // Remove old color forcing logic - no longer needed
    
    // CRITICAL: Completely clear the preview area FIRST
    qrPreview.innerHTML = '';
    qrCodeInstance = null;
    
    // Check library
    if (typeof qrcode === 'undefined') {
        alert('QR Code library not loaded. Please refresh the page.');
        return;
    }
    
    try {
        // Create QR code
        const typeNumber = 0; // Auto-detect
        
        // Smart error correction based on logo and QR type
        let errorCorrectionLevel;
        if (logoDataURL) {
            // High error correction when logo is present (can recover 30% data loss)
            errorCorrectionLevel = 'H'; // 30% recovery
            console.log('🛡️ Logo detected - Using HIGH error correction (H) for 30% recovery');
        } else {
            // Medium error correction for all types = good balance
            errorCorrectionLevel = 'M'; // 15% recovery
            console.log('📊 Using MEDIUM error correction (M) for 15% recovery + fast scanning');
        }
        
        const qr = qrcode(typeNumber, errorCorrectionLevel);
        
        console.log('Adding data to QR:', data);
        console.log('Data length:',data.length, 'characters');
        console.log('Error correction level:', errorCorrectionLevel, '- Optimized for', qrType);
        console.log('***** QR CODE WILL ENCODE THIS EXACT STRING *****');
        console.log(data);
        console.log('**************************************************');
        console.log('DATA TYPE:', typeof data);
        console.log('DATA IS EMPTY?', data === '');
        console.log('DATA IS NULL?', data === null);
        console.log('DATA IS UNDEFINED?', data === undefined);
        
        // CRITICAL: Verify data is valid before encoding
        if (!data || data.trim() === '') {
            console.error('❌ ERROR: Data is empty or invalid!');
            alert('ERROR: No data to encode in QR code!');
            return;
        }
        
        qr.addData(data);
        qr.make();
        
        console.log('QR make() completed successfully');
        
        const moduleCount = qr.getModuleCount();
        const cellSize = Math.floor(qrSize / moduleCount);
        const margin = Math.max(cellSize * 4, 20);
        
        // Create canvas - ensure fresh instance each time
        const canvas = document.createElement('canvas');
        const canvasSize = (moduleCount * cellSize) + (margin * 2);
        canvas.width = canvasSize;
        canvas.height = canvasSize;
        
        // CRITICAL: Force canvas to be treated as new
        canvas.setAttribute('data-qr-timestamp', Date.now());
        
        const ctx = canvas.getContext('2d', { 
            willReadFrequently: false,
            alpha: false // Opaque canvas for better performance
        });
        
        // Save canvas state
        ctx.save();
        
        // CRITICAL: Clear and reset canvas completely
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#ffffff'; // Force white first
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw background
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        console.log('Drawing with colors:', { qrColor, bgColor });
        console.log('Canvas bg applied:', ctx.fillStyle);
        
        // Draw QR modules
        ctx.fillStyle = qrColor;
        console.log('QR color set to:', ctx.fillStyle);
        
        for (let row = 0; row < moduleCount; row++) {
            for (let col = 0; col < moduleCount; col++) {
                if (qr.isDark(row, col)) {
                    ctx.fillRect(
                        margin + (col * cellSize),
                        margin + (row * cellSize),
                        cellSize,
                        cellSize
                    );
                }
            }
        }
        
        // Restore canvas state
        ctx.restore();
        
        console.log('QR drawn - Modules:', moduleCount, 'Size:', canvasSize);
        
        // Display function
        const displayQR = function() {
            // Append canvas to preview (already cleared at start of generateQRCode)
            qrPreview.appendChild(canvas);
            qrCodeInstance = { canvas, qr, data };
            downloadSection.style.display = 'block';
            dataPreview.style.display = 'block';
            
            // Clear previous content in dataPreview
            while (dataPreview.childNodes.length > 1) {
                dataPreview.removeChild(dataPreview.lastChild);
            }
            
            // Make URLs clickable in the preview
            let displayData = data;
            
            // Special handling for location QR codes
            const qrType = document.getElementById('qrType').value;
            if (qrType === 'location') {
                console.log('📍 LOCATION DISPLAY:');
                console.log('currentLocationName:', currentLocationName);
                console.log('currentLocationName type:', typeof currentLocationName);
                console.log('currentLocationName is empty?:', currentLocationName === '');
                console.log('URL data:', data);
                
                // Use the stored location name from global variable (check for non-empty string)
                if (currentLocationName && currentLocationName.trim() !== '') {
                    // Show location name as plain text
                    console.log('✅ Showing location name:', currentLocationName);
                    encodedData.innerHTML = `<strong style="color: #333; font-size: 1.1em;">${currentLocationName}</strong><br><a href="${data}" target="_blank" style="color: #667eea; text-decoration: underline; word-break: break-all; font-size: 0.85em; margin-top: 5px; display: inline-block;">📍 ${data}</a>`;
                } else {
                    // No location name - just show URL as clickable link
                    console.log('⚠️ No location name - showing URL only');
                    encodedData.innerHTML = `<a href="${data}" target="_blank" style="color: #667eea; text-decoration: underline; word-break: break-all;">${data}</a>`;
                }
                
                // Add test button
                const testBtn = document.createElement('button');
                testBtn.textContent = '🔗 Click to Test URL';
                testBtn.className = 'btn btn-primary';
                testBtn.style.marginTop = '10px';
                testBtn.style.width = '100%';
                testBtn.onclick = function() {
                    window.open(data, '_blank');
                };
                dataPreview.appendChild(testBtn);
            }
            // If data is a URL (starts with http:// or https://), make it clickable
            else if (data.startsWith('http://') || data.startsWith('https://')) {
                displayData = `<a href="${data}" target="_blank" style="color: #667eea; text-decoration: underline; word-break: break-all;">${data}</a>`;
                encodedData.innerHTML = displayData;
                
                // Add a big test button to verify the URL
                const testBtn = document.createElement('button');
                testBtn.textContent = '🔗 Click to Test URL';
                testBtn.className = 'btn btn-primary';
                testBtn.style.marginTop = '10px';
                testBtn.style.width = '100%';
                testBtn.onclick = function() {
                    window.open(data, '_blank');
                };
                dataPreview.appendChild(testBtn);
            } else {
                // For non-URL data (text, vCard, business info), detect and make URLs clickable within the text
                const urlPattern = /(https?:\/\/[^\s]+)/g;
                const hasUrls = urlPattern.test(data);
                
                if (hasUrls) {
                    // Convert URLs in text to clickable links
                    displayData = data.replace(urlPattern, '<a href="$1" target="_blank" style="color: #667eea; text-decoration: underline; word-break: break-all;">$1</a>');
                    // Preserve line breaks
                    displayData = displayData.replace(/\n/g, '<br>');
                    encodedData.innerHTML = displayData;
                } else {
                    // For V-Card, format it nicely with line breaks
                    if (data.includes('BEGIN:VCARD')) {
                        // Format V-Card with proper line breaks and styling
                        displayData = data
                            .replace(/\n/g, '<br>')
                            .replace(/BEGIN:VCARD/g, '<strong>BEGIN:VCARD</strong>')
                            .replace(/END:VCARD/g, '<strong>END:VCARD</strong>')
                            .replace(/VERSION:(\S+)/g, '<span style="color: #666;">VERSION:$1</span>')
                            .replace(/N:([^<]+)<br>/g, '<span style="color: #667eea;">👤 Name: $1</span><br>')
                            .replace(/FN:([^<]+)<br>/g, '<span style="color: #667eea;">📛 Full Name: $1</span><br>')
                            .replace(/ORG:([^<]+)<br>/g, '<span style="color: #48bb78;">🏢 Company: $1</span><br>')
                            .replace(/TEL:([^<]+)<br>/g, '<span style="color: #ed8936;">📞 Phone: $1</span><br>')
                            .replace(/EMAIL:([^<]+)<br>/g, '<span style="color: #9f7aea;">📧 Email: $1</span><br>')
                            .replace(/ADR:([^<]+)<br>/g, '<span style="color: #38b2ac;">📍 Address: $1</span><br>')
                            .replace(/URL:([^<]+)<br>/g, '<span style="color: #4299e1;">🔗 Website: $1</span><br>');
                        encodedData.innerHTML = displayData;
                    } else {
                        // Plain text - preserve line breaks
                        displayData = data.replace(/\n/g, '<br>');
                        encodedData.innerHTML = displayData;
                    }
                }
            }
            
            console.log('=== GENERATE COMPLETE ===');
        };
        
        // Add logo if present
        if (logoDataURL) {
            const img = new Image();
            img.onload = function() {
                // IMPORTANT: Save the current canvas state before adding logo
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                
                // Logo size: 12% for good visibility while maintaining fast scanning
                const logoSizePercent = 0.12; // Increased from 10% to 12%
                
                const logoSize = Math.floor(moduleCount * cellSize * logoSizePercent);
                const logoX = (canvas.width - logoSize) / 2;
                const logoY = (canvas.height - logoSize) / 2;
                
                // Reduced padding for larger logo appearance
                const logoPadding = Math.floor(cellSize * 2.5); // Reduced from 4 to 2.5
                
                // Draw white background with padding
                ctx.fillStyle = '#ffffff'; // Always white for best contrast
                ctx.fillRect(
                    logoX - logoPadding, 
                    logoY - logoPadding, 
                    logoSize + (logoPadding * 2), 
                    logoSize + (logoPadding * 2)
                );
                
                // Draw logo (bigger and centered)
                ctx.drawImage(img, logoX, logoY, logoSize, logoSize);
                
                console.log('✅ Logo optimized - Balanced size & speed:', {
                    logoSize: logoSize + 'px',
                    percent: '12% (Visible + Fast)',
                    padding: logoPadding + 'px (Balanced)',
                    scanSpeed: 'Fast scanning maintained'
                });
                
                // Force canvas refresh
                canvas.style.imageRendering = 'pixelated';
                canvas.style.imageRendering = '-moz-crisp-edges';
                canvas.style.imageRendering = 'crisp-edges';
                
                displayQR();
            };
            img.onerror = function() {
                console.error('❌ Logo failed to load');
                alert('Failed to load logo image. Please try a different image.');
                displayQR();
            };
            // CRITICAL: Prevent caching issues
            img.crossOrigin = 'anonymous';
            img.src = logoDataURL;
        } else {
            displayQR();
        }
        
    } catch (error) {
        console.error('QR Generation Error:', error);
        alert('Error generating QR code: ' + error.message);
        qrPreview.innerHTML = '<p class="placeholder-text">Error generating QR code</p>';
    }
}

/**
 * Download QR code as PNG
 */
function downloadPNG() {
    if (!qrCodeInstance) {
        alert('Please generate a QR code first');
        return;
    }
    
    const link = document.createElement('a');
    link.download = `qrcode_${Date.now()}.png`;
    link.href = qrCodeInstance.canvas.toDataURL('image/png');
    link.click();
    console.log('PNG downloaded');
}

/**
 * Download QR code as SVG
 */
function downloadSVG() {
    if (!qrCodeInstance) {
        alert('Please generate a QR code first');
        return;
    }
    
    const qr = qrCodeInstance.qr;
    const moduleCount = qr.getModuleCount();
    const qrColor = document.getElementById('qrColor').value;
    const bgColor = document.getElementById('bgColor').value;
    const qrSize = parseInt(document.getElementById('qrSize').value);
    const cellSize = Math.floor(qrSize / moduleCount);
    const margin = Math.max(cellSize * 4, 20);
    const totalSize = (moduleCount * cellSize) + (margin * 2);
    
    let svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${totalSize}" height="${totalSize}" viewBox="0 0 ${totalSize} ${totalSize}">
    <rect width="100%" height="100%" fill="${bgColor}"/>
    <g fill="${qrColor}">`;
    
    for (let row = 0; row < moduleCount; row++) {
        for (let col = 0; col < moduleCount; col++) {
            if (qr.isDark(row, col)) {
                const x = margin + col * cellSize;
                const y = margin + row * cellSize;
                svg += `\n        <rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}"/>`;
            }
        }
    }
    
    svg += '\n    </g>';
    
    if (logoDataURL) {
        const logoSize = qrSize * 0.2;
        const logoX = (totalSize - logoSize) / 2;
        const logoY = (totalSize - logoSize) / 2;
        
        svg += `\n    <rect x="${logoX - 5}" y="${logoY - 5}" width="${logoSize + 10}" height="${logoSize + 10}" fill="${bgColor}"/>`;
        svg += `\n    <image x="${logoX}" y="${logoY}" width="${logoSize}" height="${logoSize}" href="${logoDataURL}"/>`;
    }
    
    svg += '\n</svg>';
    
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `qrcode_${Date.now()}.svg`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
    
    console.log('SVG downloaded');
}

/**
 * Save current configuration as JSON
 */
function saveConfiguration() {
    if (!currentQRData) {
        alert('Please generate a QR code first');
        return;
    }
    
    const config = {
        timestamp: new Date().toISOString(),
        qrType: qrTypeSelect.value,
        data: currentQRData,
        customization: {
            qrColor: document.getElementById('qrColor').value,
            bgColor: document.getElementById('bgColor').value,
            qrSize: document.getElementById('qrSize').value
        },
        hasLogo: logoDataURL !== null
    };
    
    const formData = {};
    const inputs = dynamicForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        if (input.value) {
            formData[input.id] = input.value;
        }
    });
    config.formData = formData;
    
    const json = JSON.stringify(config, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `qr_config_${Date.now()}.json`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
    
    console.log('Configuration saved');
}
