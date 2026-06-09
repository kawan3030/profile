// LÓGICA DE ANIMAÇÃO AO SCROLL (INTERSECTION OBSERVER)
const hiddenElements = document.querySelectorAll(".hidden");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});
hiddenElements.forEach(el => observer.observe(el));


// LÓGICA DO GLOW NEON DINÂMICO NO CARROSSEL
const myCarousel = document.getElementById('carouselArt');
const cardContainer = document.getElementById('cardArtJs');

function getAverageColor(img) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 50;
    canvas.height = 50;

    ctx.drawImage(img, 0, 0, 50, 50);
    const data = ctx.getImageData(0, 0, 50, 50).data;

    let r = 0, g = 0, b = 0, count = 0;
    for (let i = 0; i < data.length; i += 4) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        count++;
    }

    r = Math.round(r / count);
    g = Math.round(g / count);
    b = Math.round(b / count);

    // Se a imagem for extremamente escura, mantém o verde neon padrão para não sumir o efeito
    if (r < 30 && g < 30 && b < 30) {
        return { rgb: '0, 255, 136' };
    }
    return { rgb: `${r}, ${g}, ${b}` };
}

function updateCardEffect() {
    if (!myCarousel || !cardContainer) return; // Segurança caso os elementos sumam da DOM
    
    const activeImg = myCarousel.querySelector('.carousel-item.active img');
    if (!activeImg) return;

    if (!activeImg.complete) {
        activeImg.onload = updateCardEffect;
        return;
    }

    const colorData = getAverageColor(activeImg);
    
    cardContainer.style.borderColor = `rgba(${colorData.rgb}, 0.6)`;
    cardContainer.style.boxShadow = `0 0 35px rgba(${colorData.rgb}, 0.4)`;
    cardContainer.style.background = `linear-gradient(145deg, #111111, rgba(${colorData.rgb}, 0.06))`;
}

// Eventos para disparar a mudança de cor
window.addEventListener('load', () => {
    setTimeout(updateCardEffect, 150);
});

if (myCarousel) {
    myCarousel.addEventListener('slid.bs.carousel', updateCardEffect);
}

// Atualiza a cor assim que o accordion de projetos abrir
const projetosCollapse = document.getElementById('projetosCollapse');
if (projetosCollapse) {
    projetosCollapse.addEventListener('shown.bs.collapse', updateCardEffect);
}