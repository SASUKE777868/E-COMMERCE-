import fs from 'fs';
import path from 'path';

const imgDir = path.join(process.cwd(), 'client', 'public', 'images', 'products');
const exploreFile = path.join(process.cwd(), 'client', 'src', 'pages', 'explore.tsx');

async function getImages(query, count) {
    console.log(`Searching unsplash for: ${query}`);
    const resp = await fetch(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=${count + 10}`);
    if (!resp.ok) {
        throw new Error(`Failed to fetch photos: ${resp.statusText}`);
    }
    const data = await resp.json();
    return data.results.slice(0, count).map(r => r.urls.regular);
}

async function run() {
    console.log("Fetching images...");
    const menPantsImgs = await getImages('men pants fashion', 20);
    const menTshirtsImgs = await getImages('men tshirt', 20);
    const womenPantsImgs = await getImages('women pants fashion', 20);
    const womenTshirtsImgs = await getImages('women tshirt', 20);

    let id = 300;

    // Download men's pants
    let menPants = [];
    for (let i = 0; i < 20; i++) {
        const url = menPantsImgs[i];
        if (!url) continue;
        const filePath = path.join(imgDir, `${id}.jpg`);
        const res = await fetch(url);
        fs.writeFileSync(filePath, Buffer.from(await res.arrayBuffer()));
        menPants.push(`        { id: ${id}, name: "Men's Pants Style ${i + 1}", price: "$${Math.floor(Math.random() * 60) + 40}", category: "Pants", img: "/images/products/${id}.jpg" },`);
        console.log(`Downloaded ${id}.jpg`);
        id++;
    }

    // Download men's t-shirts
    let menTshirts = [];
    for (let i = 0; i < 20; i++) {
        const url = menTshirtsImgs[i];
        if (!url) continue;
        const filePath = path.join(imgDir, `${id}.jpg`);
        const res = await fetch(url);
        fs.writeFileSync(filePath, Buffer.from(await res.arrayBuffer()));
        menTshirts.push(`        { id: ${id}, name: "Men's T-Shirt ${i + 1}", price: "$${Math.floor(Math.random() * 40) + 25}", category: "T-Shirts", img: "/images/products/${id}.jpg" },`);
        console.log(`Downloaded ${id}.jpg`);
        id++;
    }

    // Download women's pants
    let womenPants = [];
    for (let i = 0; i < 20; i++) {
        const url = womenPantsImgs[i];
        if (!url) continue;
        const filePath = path.join(imgDir, `${id}.jpg`);
        const res = await fetch(url);
        fs.writeFileSync(filePath, Buffer.from(await res.arrayBuffer()));
        womenPants.push(`        { id: ${id}, name: "Women's Pants Style ${i + 1}", price: "$${Math.floor(Math.random() * 70) + 50}", category: "Pants", img: "/images/products/${id}.jpg" },`);
        console.log(`Downloaded ${id}.jpg`);
        id++;
    }

    // Download women's t-shirts
    let womenTshirts = [];
    for (let i = 0; i < 20; i++) {
        const url = womenTshirtsImgs[i];
        if (!url) continue;
        const filePath = path.join(imgDir, `${id}.jpg`);
        const res = await fetch(url);
        fs.writeFileSync(filePath, Buffer.from(await res.arrayBuffer()));
        womenTshirts.push(`        { id: ${id}, name: "Women's T-Shirt ${i + 1}", price: "$${Math.floor(Math.random() * 40) + 30}", category: "T-Shirts", img: "/images/products/${id}.jpg" },`);
        console.log(`Downloaded ${id}.jpg`);
        id++;
    }

    let content = fs.readFileSync(exploreFile, 'utf8');

    // Men's anchor
    const menAnchor = `    const menProductsData = [\\n`;
    content = content.replace('    const menProductsData = [\n', '    const menProductsData = [\n' + menPants.join('\n') + '\n' + menTshirts.join('\n') + '\n');

    // Women's pants anchor
    const womenPantsAnchor = `        // Pants\n`;
    content = content.replace(womenPantsAnchor, womenPantsAnchor + womenPants.join('\n') + '\n');

    // Women's shirts anchor
    const womenTshirtsAnchor = `        // Shirts & Tops\n`;
    content = content.replace(womenTshirtsAnchor, womenTshirtsAnchor + womenTshirts.join('\n') + '\n');

    fs.writeFileSync(exploreFile, content, 'utf8');
    console.log("Done updating explore.tsx!");
}

run();
