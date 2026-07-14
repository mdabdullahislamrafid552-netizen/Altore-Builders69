const fs = require('fs');
const path = require('path');

const srcStatic = path.join(__dirname, 'Altore-Builders-Antigravity-Pack/Altore-Builders-Antigravity-Pack/ready-to-copy/public/assets/altore');
const dest = path.join(__dirname, 'altore-web/public/assets/altore');

fs.mkdirSync(dest, { recursive: true });

if (fs.existsSync(srcStatic)) {
    const files = fs.readdirSync(srcStatic);
    for (const file of files) {
        fs.copyFileSync(path.join(srcStatic, file), path.join(dest, file));
    }
}

const generatedMap = {
    'hero_luxury_remodel': 'hero-luxury-remodel.png',
    'project_kitchen': 'project-kitchen.png',
    'project_bathroom': 'project-bathroom.png',
    'project_whole_home': 'project-whole-home.png',
    'altore_difference': 'altore-difference.png',
    'offer_before_after': 'offer-before-after.png',
    'detail_kitchen': 'detail-kitchen.png',
    'detail_bathroom': 'detail-bathroom.png',
    'detail_materials': 'detail-materials.png',
    'contact_background': 'contact-background.png'
};

const brainDir = 'C:/Users/rafid/.gemini/antigravity-ide/brain/88407ea7-d871-4007-a70f-e655a2e64cd1';
const generatedFiles = fs.readdirSync(brainDir).filter(f => f.endsWith('.png'));

for (const file of generatedFiles) {
    for (const [prefix, finalName] of Object.entries(generatedMap)) {
        if (file.startsWith(prefix)) {
            fs.copyFileSync(path.join(brainDir, file), path.join(dest, finalName));
        }
    }
}
console.log('Assets copied successfully.');
