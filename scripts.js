// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Video header controls
document.addEventListener('DOMContentLoaded', function() {
    const heroVideo = document.querySelector('.video-header video');
    
    if (heroVideo) {
        heroVideo.muted = true;
        heroVideo.setAttribute('playsinline', '');
        
        const playPromise = heroVideo.play();
        
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                const playButton = document.createElement('button');
                playButton.innerHTML = '<i class="fas fa-play"></i>';
                playButton.className = 'video-play-button';
                document.querySelector('.header-content').appendChild(playButton);
                
                playButton.addEventListener('click', () => {
                    heroVideo.play();
                    playButton.style.display = 'none';
                });
            });
        }
    }

    // Manejar clic en botón de ver imagen
    document.querySelectorAll('.view-image-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const imagesData = this.getAttribute('data-images') || this.getAttribute('data-image');
            const imageTitle = this.getAttribute('data-title');
            
            let images = [];
            try {
                images = JSON.parse(imagesData);
            } catch (e) {
                images = [imagesData];
            }
            
            const lightboxHtml = `
                <div id="lightbox-overlay" class="lightbox-overlay">
                    <div class="lightbox-content">
                        <div id="image-carousel" class="carousel slide" data-bs-ride="carousel">
                            <div class="carousel-inner">
                                ${images.map((img, index) => `
                                    <div class="carousel-item ${index === 0 ? 'active' : ''}">
                                        <img src="${img}" alt="${imageTitle}" class="d-block w-100">
                                    </div>
                                `).join('')}
                            </div>
                            ${images.length > 1 ? `
                            <button class="carousel-control-prev" type="button" data-bs-target="#image-carousel" data-bs-slide="prev">
                                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span class="visually-hidden">Anterior</span>
                            </button>
                            <button class="carousel-control-next" type="button" data-bs-target="#image-carousel" data-bs-slide="next">
                                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                                <span class="visually-hidden">Siguiente</span>
                            </button>
                            ` : ''}
                        </div>
                        <div class="image-title">${imageTitle} (${images.length} imagen${images.length !== 1 ? 'es' : ''})</div>
                        <button class="lightbox-close">×</button>
                    </div>
                </div>
            `;
            
            document.body.insertAdjacentHTML('beforeend', lightboxHtml);
            
            if (images.length > 1) {
                new bootstrap.Carousel(document.getElementById('image-carousel'));
            }
            
            document.querySelector('.lightbox-close').addEventListener('click', function() {
                document.getElementById('lightbox-overlay').remove();
            });
            
            document.getElementById('lightbox-overlay').addEventListener('click', function(e) {
                if (e.target === this) {
                    this.remove();
                }
            });
            
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    const overlay = document.getElementById('lightbox-overlay');
                    if (overlay) overlay.remove();
                }
            });
        });
    });

    // Manejar clic en botón de ver video
    document.querySelectorAll('.view-video-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const videoSrc = this.getAttribute('data-video');
            const videoTitle = this.getAttribute('data-title');
            
            const lightboxHtml = `
                <div id="lightbox-overlay" class="lightbox-overlay">
                    <div class="lightbox-content">
                        <video class="lightbox-video" controls autoplay>
                            <source src="${videoSrc}" type="video/mp4">
                            Tu navegador no soporta el elemento de video.
                        </video>
                        <div class="image-title">${videoTitle}</div>
                        <button class="lightbox-close">×</button>
                    </div>
                </div>
            `;
            
            document.body.insertAdjacentHTML('beforeend', lightboxHtml);
            
            const videoElement = document.querySelector('.lightbox-video');
            videoElement.play().catch(e => console.log("Autoplay no permitido:", e));
            
            document.querySelector('.lightbox-close').addEventListener('click', function() {
                const overlay = document.getElementById('lightbox-overlay');
                if (overlay) overlay.remove();
            });
            
            document.getElementById('lightbox-overlay').addEventListener('click', function(e) {
                if (e.target === this) {
                    this.remove();
                }
            });
            
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    const overlay = document.getElementById('lightbox-overlay');
                    if (overlay) overlay.remove();
                }
            });
        });
    });

    // Filtrado de obras
    const obraFilterButtons = document.querySelectorAll('.filter-btn');
    const obraItems = document.querySelectorAll('.obra-item');
    
    if (obraFilterButtons.length && obraItems.length) {
        obraFilterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remover clase active de todos los botones
                obraFilterButtons.forEach(btn => btn.classList.remove('active'));
                // Agregar clase active al botón clickeado
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Aplicar filtro
                obraItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
});

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Inicializar componentes de Bootstrap
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
tooltipTriggerList.map(function(tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
popoverTriggerList.map(function(popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl);
});