const fs = require('fs');
const https = require('https');
const sharp = require('sharp');

async function downloadImage(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, response => {
            response.pipe(file);
            file.on('finish', () => {
                file.close(resolve);
            });
        }).on('error', err => {
            fs.unlink(dest, () => {});
            reject(err);
        });
    });
}

async function optimizeImages() {
    // 1. Optimize banner doctor
    const docImage = 'images/INICIO-banner-doctor.png';
    await sharp(docImage)
        .webp({ quality: 80 })
        .resize(673)
        .toFile('images/INICIO-banner-doctor.webp');
    
    await sharp(docImage)
        .webp({ quality: 80 })
        .resize(400)
        .toFile('images/INICIO-banner-doctor-400.webp');
    
    // 2. Download and optimize external image
    const externalUrl = 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=1000&q=80';
    const tempFile = 'images/temp-unsplash.jpg';
    
    await downloadImage(externalUrl, tempFile);
    
    await sharp(tempFile)
        .webp({ quality: 80 })
        .resize(1000)
        .toFile('images/casa-recuperacion.webp');
    
    await sharp(tempFile)
        .webp({ quality: 80 })
        .resize(600)
        .toFile('images/casa-recuperacion-600.webp');
    
    fs.unlinkSync(tempFile);
    
    // Check sizes
    console.log('doctor webp:', fs.statSync('images/INICIO-banner-doctor.webp').size / 1024, 'KB');
    console.log('doctor-400 webp:', fs.statSync('images/INICIO-banner-doctor-400.webp').size / 1024, 'KB');
    console.log('casa webp:', fs.statSync('images/casa-recuperacion.webp').size / 1024, 'KB');
    console.log('casa-600 webp:', fs.statSync('images/casa-recuperacion-600.webp').size / 1024, 'KB');
    console.log('Done optimizing.');
}

optimizeImages().catch(console.error);
