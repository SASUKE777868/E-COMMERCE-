import fs from 'fs';

let code = fs.readFileSync('client/src/pages/explore.tsx', 'utf8');
let lines = code.split('\n');

// Verify we are deleting the correct block
if (lines[41].includes('const kidsCategories') && lines[146].includes('const kidsCategories')) {
    // Delete lines 42 to 146 (indices 41 to 145 inclusive)
    lines.splice(41, 105);
    fs.writeFileSync('client/src/pages/explore.tsx', lines.join('\n'));
    console.log('Successfully deleted duplicate rows.');
} else {
    console.log('Error: unexpected line content at index 41 or 146.');
    console.log('Line 42:', lines[41]);
    console.log('Line 147:', lines[146]);
}
