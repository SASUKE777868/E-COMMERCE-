import fs from 'fs';
import path from 'path';

const exploreFile = path.join(process.cwd(), 'client', 'src', 'pages', 'explore.tsx');
let content = fs.readFileSync(exploreFile, 'utf8');

const imgDir = path.join(process.cwd(), 'client', 'public', 'images', 'products');
if (!fs.existsSync(imgDir)) {
    fs.mkdirSync(imgDir, { recursive: true });
}

// Regex to find all id and img urls
const regex = /id:\s*(\d+).*?img:\s*"(https?:\/\/[^"]+)"/g;
let match;
let downloads = [];

while ((match = regex.exec(content)) !== null) {
    const id = match[1];
    const url = match[2];
    downloads.push({ id, url });
}

console.log(`Found ${downloads.length} images to download and replace.`);

async function downloadAndReplace() {
    for (const { id, url } of downloads) {
        const ext = '.jpg'; // Assumed jpg based on unsplash format parameters
        const fileName = `${id}${ext}`;
        const filePath = path.join(imgDir, fileName);

        console.log(`Downloading ${url} -> ${fileName}`);
        try {
            const response = await fetch(url);
            if (!response.ok) {
                console.error(`Failed to download ${url}: ${response.statusText}`);
                continue;
            }
            const buffer = await response.arrayBuffer();
            fs.writeFileSync(filePath, Buffer.from(buffer));

            // Replaces all occurrences of this exact URL with the local relative path
            const newUrl = `/images/products/${fileName}`;
            content = content.replaceAll(`img: "${url}"`, `img: "${newUrl}"`);
        } catch (e) {
            console.error(`Error downloading ${url}:`, e);
        }
    }

    fs.writeFileSync(exploreFile, content, 'utf8');
    console.log("Done! explore.tsx updated.");
}

downloadAndReplace();
