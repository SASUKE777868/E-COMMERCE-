import fs from 'fs';
import path from 'path';

const imgDir = path.join(process.cwd(), 'client', 'public', 'images', 'products');
const exploreFile = path.join(process.cwd(), 'client', 'src', 'pages', 'explore.tsx');

async function getImages(query, count) {
    console.log(`Searching unsplash for: ${query}`);
    const resp = await fetch(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=${count * 2}`);
    if (!resp.ok) {
        throw new Error(`Failed to fetch photos: ${resp.statusText}`);
    }
    const data = await resp.json();
    return data.results.slice(0, count).map(r => r.urls.regular);
}

async function addProducts() {
    console.log("Fetching images...");
    const menImages = await getImages('men casual shirt', 5);
    const womenImages = await getImages('women casual blouse', 5);

    let id = 200;

    let menProducts = [];
    for (let i = 0; i < 5; i++) {
        const url = menImages[i];
        const filePath = path.join(imgDir, `${id}.jpg`);
        const res = await fetch(url);
        fs.writeFileSync(filePath, Buffer.from(await res.arrayBuffer()));
        menProducts.push(`        { id: ${id}, name: "Casual Men's Shirt ${i + 1}", price: "$${Math.floor(Math.random() * 50) + 50}", category: "Shirts", img: "/images/products/${id}.jpg" },`);
        console.log(`Downloaded ${id}.jpg for Men's Shirts`);
        id++;
    }

    let womenProducts = [];
    for (let i = 0; i < 5; i++) {
        const url = womenImages[i];
        const filePath = path.join(imgDir, `${id}.jpg`);
        const res = await fetch(url);
        fs.writeFileSync(filePath, Buffer.from(await res.arrayBuffer()));
        womenProducts.push(`        { id: ${id}, name: "Stylish Blouse ${i + 1}", price: "$${Math.floor(Math.random() * 60) + 60}", category: "Shirts", img: "/images/products/${id}.jpg" },`);
        console.log(`Downloaded ${id}.jpg for Women's Shirts`);
        id++;
    }

    // Now update explore.tsx
    let content = fs.readFileSync(exploreFile, 'utf8');

    // Insert men's
    const menAnchor = `    const menProductsData = [\n`;
    content = content.replace(menAnchor, menAnchor + menProducts.join('\n') + '\n');

    // Insert women's
    const womenAnchor = `    const womenProductsData = [\n        // Shirts & Tops\n`;
    content = content.replace(womenAnchor, womenAnchor + womenProducts.join('\n') + '\n');

    fs.writeFileSync(exploreFile, content, 'utf8');
    console.log("Successfully updated explore.tsx with the new products.");
}

addProducts();
