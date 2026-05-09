import fs from 'fs';

let code = fs.readFileSync('client/src/pages/explore.tsx', 'utf8');

// 1. Replace womenCategories array
const oldCats = 'const womenCategories = ["All", "Shirts", "Pants", "T-Shirts", "Dresses", "Outerwear", "Cosmetics", "Watches", "Swimwear"];';
const newCats = 'const womenCategories = ["All", "Shirts", "T-Shirts", "Pants", "Dresses", "Outerwear", "Watches", "Cosmetics", "Swimwear"];';
code = code.replace(oldCats, newCats);

// 2. Reorder womenProductsData
const startIdx = code.indexOf('const womenProductsData = [');
const endIdx = code.indexOf('];', startIdx);
const productsStr = code.substring(startIdx, endIdx + 2);

const newProducts = `const womenProductsData = [
        // Shirts & Tops
        { id: 11, name: "Architectural Top", price: "$180", category: "Shirts", img: "https://plus.unsplash.com/premium_photo-1682094817730-5db0251f6bf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8d29tZW4lMjB3aGl0ZSUyMGJsb3VzZXxlbnwwfHx8fDE3NzIwNDM2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080" },
        { id: 21, name: "Ribbed Basic", price: "$45", category: "T-Shirts", img: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=600&q=80" },

        // Pants
        { id: 12, name: "Fluid Pant", price: "$210", category: "Pants", img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80" },

        // Dresses
        { id: 9, name: "Silk Slip Dress", price: "$320", category: "Dresses", img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80" },
        { id: 22, name: "Satin Evening Gown", price: "$450", category: "Dresses", img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=80" },

        // Outerwear
        { id: 10, name: "Structured Trench", price: "$290", category: "Outerwear", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80" },
        { id: 29, name: "Wool Cocoon Coat", price: "$410", category: "Outerwear", img: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600&q=80" },
        { id: 30, name: "Cropped Leather Jacket", price: "$350", category: "Outerwear", img: "https://plus.unsplash.com/premium_photo-1731950912675-f129f37efe5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8Y3JvcHBlZCUyMGxlYXRoZXIlMjBqYWNrZXQlMjB3b21lbnxlbnwwfHx8fDE3NzIwNDM2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080" },

        // Watches
        { id: 13, name: "Rose Gold Elegance", price: "$890", category: "Watches", img: "https://plus.unsplash.com/premium_photo-1728582542990-ea25fcb21b3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8cm9zZSUyMGdvbGQlMjB3YXRjaCUyMHdvbWVufGVufDB8fHx8MTc3MjA0MzY4NHww&ixlib=rb-4.1.0&q=80&w=1080" },
        { id: 14, name: "Pearl Diamond", price: "$1150", category: "Watches", img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=80" },
        { id: 15, name: "Ceramic Blanc", price: "$950", category: "Watches", img: "https://images.unsplash.com/photo-1549972574-8e3e1ed6a347?w=600&q=80" },
        { id: 16, name: "Opal Classic", price: "$780", category: "Watches", img: "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=600&q=80" },

        // Cosmetics
        { id: 23, name: "Luminous Foundation", price: "$65", category: "Cosmetics", img: "https://plus.unsplash.com/premium_photo-1726754566917-54d926f7b69e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8Zm91bmRhdGlvbiUyMGNvc21ldGljc3xlbnwwfHx8fDE3NzIwNDM2ODN8MA&ixlib=rb-4.1.0&q=80&w=1080" },
        { id: 24, name: "Matte Lip Rouge", price: "$35", category: "Cosmetics", img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&q=80" },

        // Swimwear
        { id: 25, name: "Riviera One-Piece", price: "$120", category: "Swimwear", img: "https://images.unsplash.com/photo-1582639590011-f5a8416d1101?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8YmlraW5pfGVufDB8fHx8MTc3MjA0MjQ1M3ww&ixlib=rb-4.1.0&q=80&w=1080" },
        { id: 26, name: "Azure Bikini Set", price: "$95", category: "Swimwear", img: "https://images.unsplash.com/photo-1583900985737-6d0495555783?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8YmlraW5pfGVufDB8fHx8MTc3MjA0MjQ1M3ww&ixlib=rb-4.1.0&q=80&w=1080" },
        { id: 33, name: "Tropical Cover-up", price: "$85", category: "Swimwear", img: "https://images.unsplash.com/photo-1581588636584-5c447d2c9d97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NHx8YmlraW5pfGVufDB8fHx8MTc3MjA0MjQ1M3ww&ixlib=rb-4.1.0&q=80&w=1080" },
    ];`;

if (startIdx !== -1) {
    code = code.replace(productsStr, newProducts);
    fs.writeFileSync('client/src/pages/explore.tsx', code);
    console.log('Successfully reordered womenProductsData');
} else {
    console.log('Failed to find womenProductsData array');
}
