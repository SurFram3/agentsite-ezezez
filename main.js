const tabs = document.querySelectorAll('.tab-btn');
const card = document.querySelector('.empower-card');

const contentData = {
    "BUYER'S AGENTS": {
        title: "Give your buyers the certainty of cash",
        desc: "Waive common contingencies, including the home-sale contingency, to allow your buyers to make their strongest offer in any market.",
        img: "/img/IMAGE (1).png"
    },
    "BUYERS": {
        title: "Buy your next home with cash",
        desc: "Make a cash-backed offer on your dream home and win, even in the most competitive markets.",
        img: "/img/IMAGE (1).png" 
    }
};

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetName = tab.innerText;
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        card.classList.add('is-hidden');

        setTimeout(() => {
            if (contentData[targetName]) {
                const data = contentData[targetName];
                card.querySelector('h2').innerText = data.title;
                card.querySelector('p').innerText = data.desc;
                card.querySelector('.category-label').innerText = targetName;
                
                const imgElement = card.querySelector('.empower-image-side img');
                if (data.img) {
                    imgElement.src = data.img;
                }
            }
            card.classList.remove('is-hidden');
        }, 400);
    });
});

const solutionsData = [
    {
        title: "Turn an offer to all cash",
        text: "Once your buyer is preapproved, upgrade your buying power to cash to make your strongest offer, first.",
        location: "ORLANDO, FL",
        image: "/img/IMAGE (4).png", 
        buyerBenefit: "won her dream house in multiple-offers situation.",
        sellerBenefit: "got a guaranteed closing with no contingencies."
    },
    {
        title: "Buy your next home before you sell",
        text: "Don't wait for your current house to sell. Use our cash to secure your new home now and move in on your timeline.",
        location: "CHARLOTTE, NC",
        image: "/img/IMAGE (4).png", 
        buyerBenefit: "moved into their new home without the stress of a double move.",
        sellerBenefit: "received a non-contingent offer they couldn't refuse."
    },
    {
        title: "Save a deal that's falling through",
        text: "If financing or contingencies are putting a deal at risk, Ribbon can step in with cash to ensure the closing happens.",
        location: "ATLANTA, GA",
        image: "/img/IMAGE (4).png", 
        buyerBenefit: "saved their deposit and secured the home at the last minute.",
        sellerBenefit: "avoided the hassle of putting the house back on the market."
    }
];

let currentSolIndex = 0;
const solTabs = document.querySelectorAll('.sol-tab');
const solDots = document.querySelectorAll('.dot');
const solCard = document.querySelector('.solution-card');
const prevSolBtn = document.querySelector('.slider-arrow.prev');
const nextSolBtn = document.querySelector('.slider-arrow.next');
const AUTOPLAY_SPEED = 2000;

function updateSolutionSlider(index) {
    const data = solutionsData[index];
    solCard.style.opacity = '0';
    solCard.style.transform = 'translateY(10px)';

    setTimeout(() => {
        solCard.querySelector('h3').innerText = data.title;
        solCard.querySelector('.card-info p').innerText = data.text;
        solCard.querySelector('.location-tag').innerText = data.location;
        solCard.querySelector('.visual-header img').src = data.image;
        
        const benefits = solCard.querySelectorAll('.won-details li');
        benefits[0].innerHTML = `<strong>The buyer</strong> ${data.buyerBenefit}`;
        benefits[1].innerHTML = `<strong>The seller</strong> ${data.sellerBenefit}`;

        solTabs.forEach((tab, i) => tab.classList.toggle('active', i === index));
        solDots.forEach((dot, i) => dot.classList.toggle('active', i === index));

        solCard.style.opacity = '1';
        solCard.style.transform = 'translateY(0)';
    }, 300);
}

function showNextSlide() {
    currentSolIndex = (currentSolIndex + 1) % solutionsData.length;
    updateSolutionSlider(currentSolIndex);
}

let autoplayTimer = setInterval(showNextSlide, AUTOPLAY_SPEED);

function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(showNextSlide, AUTOPLAY_SPEED);
}

[prevSolBtn, nextSolBtn].forEach(btn => btn.addEventListener('click', (e) => {
    currentSolIndex = e.currentTarget === nextSolBtn 
        ? (currentSolIndex + 1) % solutionsData.length 
        : (currentSolIndex - 1 + solutionsData.length) % solutionsData.length;
    updateSolutionSlider(currentSolIndex);
    resetAutoplay();
}));

solTabs.forEach((tab, i) => tab.addEventListener('click', () => {
    currentSolIndex = i;
    updateSolutionSlider(i);
    resetAutoplay();
}));

solDots.forEach((dot, i) => dot.addEventListener('click', () => {
    currentSolIndex = i;
    updateSolutionSlider(i);
    resetAutoplay();
}));

solCard.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
solCard.addEventListener('mouseleave', () => autoplayTimer = setInterval(showNextSlide, AUTOPLAY_SPEED));