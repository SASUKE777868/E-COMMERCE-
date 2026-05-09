import fs from 'fs';
import path from 'path';

const imgDir = path.join(process.cwd(), 'client', 'public', 'images', 'products');

const newMensShirts = [
    { id: 400, name: "Textured Cotton Shirt", price: "$135", category: "Shirts", url: "https://images.unsplash.com/photo-1620012253295-c15bc3e653e3?w=600&q=80" },
    { id: 401, name: "Plaid Flannel Overlay", price: "$85", category: "Shirts", url: "https://plus.unsplash.com/premium_photo-1673356302067-aac3b545a362?w=600&q=80" },
    { id: 402, name: "Classic Denim Shirt", price: "$150", category: "Shirts", url: "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=600&q=80" },
    { id: 403, name: "Casual Camp Collar", price: "$110", category: "Shirts", url: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80" },
    { id: 404, name: "Banded Collar Poplin", price: "$105", category: "Shirts", url: "https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?w=600&q=80" },
];

const newWomensShirts = [
    { id: 405, name: "Silk Crepe Blouse", price: "$195", category: "Shirts", url: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600&q=80" },
    { id: 406, name: "Pleated Peplum Top", price: "$140", category: "Shirts", url: "https://images.unsplash.com/photo-1593795899768-9478c670a124?w=600&q=80" },
    { id: 407, name: "Oversized Button-Up", price: "$125", category: "Shirts", url: "https://plus.unsplash.com/premium_photo-1675183690641-a9f4c3a2f8b5?w=600&q=80" },
    { id: 408, name: "Wrap Front Shirt", price: "$160", category: "Shirts", url: "https://images.unsplash.com/photo-1598425237654-4c0536ce0655?w=600&q=80" },
    { id: 409, name: "Linen Tunic", price: "$115", category: "Shirts", url: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=600&q=80" },
];

async function download(item) {
    const filePath = path.join(imgDir, `${item.id}.jpg`);
    console.log(`Downloading ${item.url} -> ${item.id}.jpg`);
    try {
        const res = await fetch(item.url);
        if (!res.ok) throw new Error(res.statusText);
        const buffer = await res.arrayBuffer();
        fs.writeFileSync(filePath, Buffer.from(buffer));
        return `        { id: ${item.id}, name: "${item.name}", price: "${item.price}", category: "${item.category}", img: "/images/products/${item.id}.jpg" },`;
    } catch (e) {
        console.error("Failed to download", item.id, e);
        return `        // Failed to download ${item.id}`;
    }
}

async function run() {
    let mensCode = [];
    for (const item of newMensShirts) mensCode.push(await download(item));
    let womensCode = [];
    for (const item of newWomensShirts) womensCode.push(await download(item));

    console.log("\n--- Men's Code ---\n" + mensCode.join('\n'));
    console.log("\n--- Women's Code ---\n" + womensCode.join('\n'));
}

run();
