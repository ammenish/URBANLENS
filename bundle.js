const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../urbanvision-ar');
const destDir = path.join(__dirname, 'assets/web');

// Create dest dir if not exists
if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

let html = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');

// Find all image references in the HTML (e.g. hero-buildings.webp, hero-buildings-light.webp)
const imageRegex = /src="([^"]+\.webp)"/g;
let match;

while ((match = imageRegex.exec(html)) !== null) {
    const imgSrc = match[1];
    const imgPath = path.join(srcDir, imgSrc);

    if (fs.existsSync(imgPath)) {
        const imgData = fs.readFileSync(imgPath);
        const base64 = imgData.toString('base64');
        const dataUri = `data:image/webp;base64,${base64}`;

        // Replace the src with base64 data URI
        html = html.replace(`src="${imgSrc}"`, `src="${dataUri}"`);
        console.log(`Inlined ${imgSrc}`);
    } else {
        console.log(`Warning: Image ${imgSrc} not found.`);
    }
}

fs.writeFileSync(path.join(destDir, 'index.html'), html);
console.log('Bundled index.html successfully!');
