const carousel = document.getElementById('portfolioCarousel');
const container = document.querySelector('.galeria-container');

function getAverageColor(img) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = 50;
    canvas.height = 50;

    ctx.drawImage(img, 0, 0, 50, 50);

    const data = ctx.getImageData(0, 0, 50, 50).data;

    let r = 0;
    let g = 0;
    let b = 0;
    let count = 0;

    for (let i = 0; i < data.length; i += 4) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        count++;
    }

    r = Math.round(r / count);
    g = Math.round(g / count);
    b = Math.round(b / count);

    return `rgb(${r}, ${g}, ${b})`;
}

function updateBackground() {
    const activeImg =
        document.querySelector('.carousel-item.active img');

    if (!activeImg.complete) {
        activeImg.onload = updateBackground;
        return;
    }

    const color = getAverageColor(activeImg);

    container.style.backgroundColor = color;
}

window.addEventListener('load', updateBackground);

carousel.addEventListener('slid.bs.carousel', updateBackground);