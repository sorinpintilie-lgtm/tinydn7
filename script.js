// Navigation functionality
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        
        // Update active state
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Smooth scroll with offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect - transparent to solid
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Plot data structure
const plotsData = [
    { id: 1, area: 450, dimensions: '15m x 30m', price: '€45,000', status: 'available', x: 50, y: 50, width: 120, height: 150 },
    { id: 2, area: 500, dimensions: '20m x 25m', price: '€50,000', status: 'available', x: 180, y: 50, width: 140, height: 150 },
    { id: 3, area: 420, dimensions: '14m x 30m', price: '€42,000', status: 'reserved', x: 330, y: 50, width: 110, height: 150 },
    { id: 4, area: 480, dimensions: '16m x 30m', price: '€48,000', status: 'available', x: 450, y: 50, width: 120, height: 150 },
    { id: 5, area: 550, dimensions: '22m x 25m', price: '€55,000', status: 'sold', x: 580, y: 50, width: 150, height: 150 },
    
    { id: 6, area: 460, dimensions: '15m x 31m', price: '€46,000', status: 'available', x: 50, y: 210, width: 120, height: 155 },
    { id: 7, area: 490, dimensions: '18m x 27m', price: '€49,000', status: 'available', x: 180, y: 210, width: 130, height: 155 },
    { id: 8, area: 440, dimensions: '16m x 27m', price: '€44,000', status: 'available', x: 320, y: 210, width: 120, height: 155 },
    { id: 9, area: 520, dimensions: '20m x 26m', price: '€52,000', status: 'reserved', x: 450, y: 210, width: 140, height: 155 },
    { id: 10, area: 500, dimensions: '19m x 26m', price: '€50,000', status: 'available', x: 600, y: 210, width: 130, height: 155 },
    
    { id: 11, area: 470, dimensions: '17m x 28m', price: '€47,000', status: 'available', x: 50, y: 375, width: 125, height: 145 },
    { id: 12, area: 510, dimensions: '21m x 24m', price: '€51,000', status: 'available', x: 185, y: 375, width: 145, height: 145 },
    { id: 13, area: 430, dimensions: '15m x 29m', price: '€43,000', status: 'sold', x: 340, y: 375, width: 115, height: 145 },
    { id: 14, area: 495, dimensions: '18m x 27m', price: '€49,500', status: 'available', x: 465, y: 375, width: 130, height: 145 },
    { id: 15, area: 540, dimensions: '22m x 24m', price: '€54,000', status: 'available', x: 605, y: 375, width: 150, height: 145 }
];

// Modal elements
const plotDetailsModal = document.getElementById('plotDetailsModal');
const viewer3DModal = document.getElementById('viewer3DModal');
const closePlotDetails = document.getElementById('closePlotDetails');
const close3DViewer = document.getElementById('close3DViewer');
const view3DBtn = document.getElementById('view3DBtn');

let currentPlot = null;

// Close modals
if (closePlotDetails) {
    closePlotDetails.addEventListener('click', () => {
        plotDetailsModal.classList.remove('active');
    });
}

if (close3DViewer) {
    close3DViewer.addEventListener('click', () => {
        viewer3DModal.classList.remove('active');
    });
}

// Close modal when clicking outside
[plotDetailsModal, viewer3DModal].forEach(modal => {
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
});

// Generate plot grid
function generatePlotGrid() {
    const svg = document.getElementById('plotSvg');
    if (!svg) return;
    
    svg.innerHTML = '';
    
    // Add background
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    bg.setAttribute('width', '800');
    bg.setAttribute('height', '600');
    bg.setAttribute('fill', '#f0f0f0');
    svg.appendChild(bg);
    
    // Add grid lines
    for (let i = 0; i <= 800; i += 50) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', i);
        line.setAttribute('y1', '0');
        line.setAttribute('x2', i);
        line.setAttribute('y2', '600');
        line.setAttribute('stroke', '#ddd');
        line.setAttribute('stroke-width', '1');
        svg.appendChild(line);
    }
    
    for (let i = 0; i <= 600; i += 50) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', '0');
        line.setAttribute('y1', i);
        line.setAttribute('x2', '800');
        line.setAttribute('y2', i);
        line.setAttribute('stroke', '#ddd');
        line.setAttribute('stroke-width', '1');
        svg.appendChild(line);
    }
    
    // Add plots
    plotsData.forEach(plot => {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.classList.add('plot-item', plot.status);
        g.style.cursor = 'pointer';
        
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', plot.x);
        rect.setAttribute('y', plot.y);
        rect.setAttribute('width', plot.width);
        rect.setAttribute('height', plot.height);
        rect.setAttribute('rx', '5');
        rect.setAttribute('stroke', '#fff');
        rect.setAttribute('stroke-width', '3');
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', plot.x + plot.width / 2);
        text.setAttribute('y', plot.y + plot.height / 2);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.classList.add('plot-label');
        text.textContent = `#${plot.id}`;
        
        g.appendChild(rect);
        g.appendChild(text);
        svg.appendChild(g);
        
        // Add click event
        g.addEventListener('click', () => showPlotDetails(plot));
        
        // Add hover effect
        g.addEventListener('mouseenter', () => {
            rect.setAttribute('stroke-width', '5');
            g.style.opacity = '0.8';
        });
        
        g.addEventListener('mouseleave', () => {
            rect.setAttribute('stroke-width', '3');
            g.style.opacity = '1';
        });
    });
}

// Show plot details
function showPlotDetails(plot) {
    currentPlot = plot;
    
    if (document.getElementById('plotTitle')) {
        document.getElementById('plotTitle').textContent = `Parcela #${plot.id}`;
        document.getElementById('plotArea').textContent = `${plot.area} m²`;
        document.getElementById('plotDimensions').textContent = plot.dimensions;
        document.getElementById('plotPrice').textContent = plot.price;
        
        const statusElement = document.getElementById('plotStatus');
        statusElement.textContent = plot.status === 'available' ? 'Disponibil' : 
                                    plot.status === 'reserved' ? 'Rezervat' : 'Vândut';
        statusElement.className = `plot-status ${plot.status}`;
        
        plotDetailsModal.classList.add('active');
    }
}

// View 3D button
if (view3DBtn) {
    view3DBtn.addEventListener('click', () => {
        if (currentPlot) {
            document.getElementById('viewer3DTitle').textContent = 
                `Parcela #${currentPlot.id} - Vizualizare 3D`;
            plotDetailsModal.classList.remove('active');
            viewer3DModal.classList.add('active');
        }
    });
}

// House type selector
const houseBtns = document.querySelectorAll('.house-btn');
let currentHouseType = 'empty';
let currentImageIndex = 0;

houseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        houseBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentHouseType = btn.dataset.type;
        currentImageIndex = 0;
        updateViewer();
    });
});

// Image navigation
const prevImageBtn = document.getElementById('prevImage');
const nextImageBtn = document.getElementById('nextImage');

if (prevImageBtn) {
    prevImageBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + 4) % 4;
        updateViewer();
    });
}

if (nextImageBtn) {
    nextImageBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % 4;
        updateViewer();
    });
}

function updateViewer() {
    const counter = document.getElementById('imageCounter');
    if (counter) {
        counter.textContent = `${currentImageIndex + 1} / 4`;
    }
    
    const placeholder = document.querySelector('.viewer-placeholder p');
    if (placeholder) {
        const houseTypeText = {
            'empty': 'Fără Casă',
            'small': 'Casă Mică',
            'medium': 'Casă Medie',
            'large': 'Casă Mare'
        };
        placeholder.textContent = `Randare 3D - ${houseTypeText[currentHouseType]} - Unghi ${currentImageIndex + 1}`;
    }
}

// Contact form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Mulțumim pentru mesaj! Vă vom contacta în curând.');
        contactForm.reset();
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.about-card, .feature-item, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Keyboard navigation for modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (plotDetailsModal) plotDetailsModal.classList.remove('active');
        if (viewer3DModal) viewer3DModal.classList.remove('active');
    }
    
    if (viewer3DModal && viewer3DModal.classList.contains('active')) {
        if (e.key === 'ArrowLeft' && prevImageBtn) {
            prevImageBtn.click();
        } else if (e.key === 'ArrowRight' && nextImageBtn) {
            nextImageBtn.click();
        }
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('EcoComplex website loaded successfully!');
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});