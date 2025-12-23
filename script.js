// ========================================
// CONFIGURACIÓN EDITABLE
// ========================================

const CONFIG = {
    startDate: '2022-02-23', // ⬅️ FECHA DE INICIO (AAAA-MM-DD)
    password: 'amor', // ⬅️ CONTRASEÑA (en minúsculas)
    
    // Frases para el efecto typing
    typingPhrases: [
        'Eres la mejor decisión que he tomado en mi vida',
        'Contigo, cada día es una nueva aventura',
        'Mi amor por ti crece más con cada amanecer'
    ],
    
    // Velocidad del typing (milisegundos por carácter)
    typingSpeed: 80,
    
    // Cantidad de fotos en la galería
    galleryPhotos: 10
};

// ========================================
// VARIABLES GLOBALES
// ========================================

let currentStage = 'loading';
let timeInterval = null;
let particleInterval = null;
let canvasAnimationId = null;
let typingIntervals = [];

const startDate = new Date(CONFIG.startDate);

// ========================================
// FUNCIÓN: INICIALIZACIÓN
// ========================================

function init() {
    // Pantalla de carga
    setTimeout(() => {
        showPasswordScreen();
    }, 2500);
    
    // Event listeners
    setupEventListeners();
    
    // Generar galería
    generateGallery();
    
    // Generar corazones finales
    generateFinaleHearts();
}

// ========================================
// FUNCIÓN: EVENT LISTENERS
// ========================================

function setupEventListeners() {
    // Botón de contraseña
    const passwordBtn = document.getElementById('password-submit');
    const passwordInput = document.getElementById('password-input');
    
    if (passwordBtn) {
        passwordBtn.addEventListener('click', checkPassword);
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkPassword();
            }
        });
    }
    
    // Scroll progress
    window.addEventListener('scroll', updateScrollProgress);
    
    // Mouse tracking para cursor personalizado
    document.addEventListener('mousemove', updateCustomCursor);
}

// ========================================
// FUNCIÓN: VERIFICAR CONTRASEÑA
// ========================================

function checkPassword() {
    const input = document.getElementById('password-input');
    const enteredPassword = input.value.toLowerCase().trim();
    
    if (enteredPassword === CONFIG.password) {
        showMainContent();
    } else {
        // Efecto de error
        input.value = '';
        input.style.borderColor = '#ef4444';
        input.placeholder = '❌ Intenta de nuevo...';
        
        setTimeout(() => {
            input.style.borderColor = '';
            input.placeholder = 'Escribe la contraseña...';
        }, 2000);
        
        // Vibración en dispositivos móviles
        if (navigator.vibrate) {
            navigator.vibrate(200);
        }
    }
}

// ========================================
// FUNCIÓN: MOSTRAR PANTALLAS
// ========================================

function showPasswordScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.classList.add('fade-out');
    
    setTimeout(() => {
        loadingScreen.classList.remove('active');
        document.getElementById('password-screen').classList.add('active');
    }, 500);
}

function showMainContent() {
    const passwordScreen = document.getElementById('password-screen');
    passwordScreen.classList.add('fade-out');
    
    setTimeout(() => {
        passwordScreen.classList.remove('active');
        const mainContent = document.getElementById('main-content');
        mainContent.classList.add('active');
        
        // Iniciar funcionalidades principales
        startMainFunctionality();
    }, 500);
}

// ========================================
// FUNCIÓN: INICIAR FUNCIONALIDADES
// ========================================

function startMainFunctionality() {
    // Calcular tiempo
    calculateTime();
    timeInterval = setInterval(calculateTime, 1000);
    
    // Animar medidor de amor
    animateLoveMeter();
    
    // Efectos de typing
    startTypingEffects();
    
    // Partículas
    startParticles();
    
    // Canvas de fondo
    initCanvas();
    
    // Animaciones de entrada
    animateOnScroll();
}

// ========================================
// FUNCIÓN: CALCULAR TIEMPO JUNTOS
// ========================================

function calculateTime() {
    const now = new Date();
    const diff = now - startDate;
    
    // Calcular años
    let years = now.getFullYear() - startDate.getFullYear();
    
    // Calcular meses
    let months = now.getMonth() - startDate.getMonth();
    if (months < 0) {
        years--;
        months += 12;
    }
    
    // Calcular días totales
    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    // Calcular horas, minutos, segundos
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)-5);
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    // Actualizar DOM
    updateTimeDisplay('years-adv', years);
    updateTimeDisplay('months-adv', months);
    updateTimeDisplay('days-adv', totalDays);
    updateTimeDisplay('hours-adv', hours);
    updateTimeDisplay('minutes-adv', minutes);
    updateTimeDisplay('seconds-adv', seconds);
}

function updateTimeDisplay(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

// ========================================
// FUNCIÓN: ANIMAR MEDIDOR DE AMOR
// ========================================

function animateLoveMeter() {
    const fill = document.getElementById('love-meter-fill');
    const text = fill ? fill.querySelector('.love-meter-text') : null;
    
    if (!fill || !text) return;
    
    let progress = 0;
    const target = 100;
    const duration = 3000; // 3 segundos
    const increment = target / (duration / 30);
    
    const interval = setInterval(() => {
        progress += increment;
        
        if (progress >= target) {
            progress = target;
            clearInterval(interval);
        }
        
        fill.style.width = progress + '%';
        text.textContent = Math.floor(progress) + '%';
    }, 30);
}

// ========================================
// FUNCIÓN: EFECTOS DE TYPING
// ========================================

function startTypingEffects() {
    CONFIG.typingPhrases.forEach((phrase, index) => {
        const elementId = `typing-text-${index + 1}`;
        const element = document.getElementById(elementId);
        
        if (!element) return;
        
        const contentSpan = element.querySelector('.typed-content');
        if (!contentSpan) return;
        
        let charIndex = 0;
        
        const typingInterval = setInterval(() => {
            if (charIndex < phrase.length) {
                contentSpan.textContent += phrase[charIndex];
                charIndex++;
            } else {
                clearInterval(typingInterval);
            }
        }, CONFIG.typingSpeed + (index * 20));
        
        typingIntervals.push(typingInterval);
    });
}

// ========================================
// FUNCIÓN: PARTÍCULAS FLOTANTES
// ========================================

function startParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    const particleTypes = ['💕', '✨', '💫', '🌟', '💖', '🌹', '💝', '🎀'];
    
    particleInterval = setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = particleTypes[Math.floor(Math.random() * particleTypes.length)];
        
        // Posición aleatoria
        particle.style.left = Math.random() * 100 + '%';
        particle.style.fontSize = (Math.random() * 15 + 20) + 'px';
        particle.style.animationDuration = (Math.random() * 5 + 10) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(particle);
        
        // Eliminar después de la animación
        setTimeout(() => {
            particle.remove();
        }, 17000);
    }, 1000);
}

// ========================================
// FUNCIÓN: CANVAS ANIMADO
// ========================================

function initCanvas() {
    const canvas = document.getElementById('background-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Crear partículas de corazón
    const hearts = [];
    for (let i = 0; i < 20; i++) {
        hearts.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 4 + 2,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.3
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        hearts.forEach(heart => {
            ctx.fillStyle = `rgba(236, 72, 153, ${heart.opacity})`;
            ctx.beginPath();
            ctx.arc(heart.x, heart.y, heart.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Actualizar posición
            heart.x += heart.speedX;
            heart.y += heart.speedY;
            
            // Rebotar en los bordes
            if (heart.x < 0 || heart.x > canvas.width) heart.speedX *= -1;
            if (heart.y < 0 || heart.y > canvas.height) heart.speedY *= -1;
        });
        
        canvasAnimationId = requestAnimationFrame(animate);
    }
    
    animate();
    
    // Redimensionar canvas
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ========================================
// FUNCIÓN: SCROLL PROGRESS
// ========================================

function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        progressBar.style.width = progress + '%';
    }
}

// ========================================
// FUNCIÓN: CURSOR PERSONALIZADO
// ========================================

function updateCustomCursor(e) {
    const cursor = document.getElementById('custom-cursor');
    if (!cursor) return;
    
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
}

// ========================================
// FUNCIÓN: GENERAR GALERÍA
// ========================================

function generateGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    const icons = ['💕', '💖', '💗', '💓', '💝', '💘', '💟', '❤️', '🧡', '💛'];
    
    for (let i = 0; i < CONFIG.galleryPhotos; i++) {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.textContent = icons[i % icons.length];
        
        // Efecto al hacer clic
        item.addEventListener('click', () => {
            item.style.transform = 'scale(1.3) rotate(360deg)';
            setTimeout(() => {
                item.style.transform = '';
            }, 500);
        });
        
        galleryGrid.appendChild(item);
    }
}

// ========================================
// FUNCIÓN: GENERAR CORAZONES FINALES
// ========================================

function generateFinaleHearts() {
    const container = document.getElementById('finale-hearts');
    if (!container) return;
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('span');
        heart.className = 'finale-heart';
        heart.textContent = '💕';
        heart.style.animationDelay = (i * 0.1) + 's';
        container.appendChild(heart);
    }
}

// ========================================
// FUNCIÓN: ANIMACIONES AL HACER SCROLL
// ========================================

function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observar secciones
    const sections = document.querySelectorAll('.realtime-counter, .typing-messages-section, .achievements-section, .gallery-section, .epic-finale');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease';
        observer.observe(section);
    });
}

// ========================================
// FUNCIÓN: LIMPIAR INTERVALOS
// ========================================

function cleanup() {
    if (timeInterval) clearInterval(timeInterval);
    if (particleInterval) clearInterval(particleInterval);
    if (canvasAnimationId) cancelAnimationFrame(canvasAnimationId);
    typingIntervals.forEach(interval => clearInterval(interval));
}

// ========================================
// EVENTOS DE VISIBILIDAD
// ========================================

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        cleanup();
    } else if (currentStage === 'main') {
        startMainFunctionality();
    }
});

// ========================================
// INICIAR AL CARGAR LA PÁGINA
// ========================================

window.addEventListener('DOMContentLoaded', init);

// ========================================
// CÓDIGO ADICIONAL: MÚSICA (OPCIONAL)
// ========================================


// Descomentar para agregar música de fondo
const audio = new Audio('musica.mp3');
audio.loop = true;
audio.volume = 0.3;

// Botón de música
const musicBtn = document.createElement('button');
musicBtn.className = 'music-button';
musicBtn.innerHTML = '🎵';
musicBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 70px;
    height: 70px;
    border-radius: 50%;
    background: linear-gradient(135deg, #ec4899, #ef4444);
    border: 4px solid white;
    font-size: 28px;
    cursor: pointer;
    box-shadow: 0 8px 30px rgba(236, 72, 153, 0.5);
    z-index: 9999;
    transition: all 0.3s ease;
`;

let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        musicBtn.innerHTML = '🎵';
        musicBtn.style.transform = 'scale(1)';
    } else {
        audio.play();
        musicBtn.innerHTML = '⏸️';
        musicBtn.style.transform = 'scale(1.1)';
    }
    isPlaying = !isPlaying;
});

document.body.appendChild(musicBtn);


// ========================================
// EASTER EGG: CÓDIGO KONAMI
// ========================================

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    // Explosión de corazones
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'particle';
            heart.textContent = '💖';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 30 + 30) + 'px';
            heart.style.animationDuration = '3s';
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 3000);
        }, i * 50);
    }
    
    // Mensaje secreto
    alert('🎉 ¡Código secreto desbloqueado! 🎉\n\nTe amo más que ayer pero menos que mañana 💕');
}

// ========================================
// FUNCIÓN: DETECCIÓN DE DISPOSITIVO MÓVIL
// ========================================

function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Ajustes para móviles
if (isMobile()) {
    // Ocultar cursor personalizado en móviles
    const cursor = document.getElementById('custom-cursor');
    if (cursor) cursor.style.display = 'none';
    
    // Permitir cursor normal
    document.body.style.cursor = 'auto';
}

// ========================================
// PROTECCIÓN CONTRA COPIA (OPCIONAL)
// ========================================


// Descomentar si quieres proteger el contenido
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    alert('💕 Este contenido está protegido con amor 💕');
});

document.addEventListener('selectstart', (e) => {
    e.preventDefault();
});

document.addEventListener('copy', (e) => {
    e.preventDefault();
    alert('💕 Este contenido es exclusivo para alguien especial 💕');
});


// ========================================
// CONSOLA: MENSAJE SECRETO
// ========================================

console.log('%c💕 Hola, mi amor 💕', 'font-size: 30px; color: #ec4899; font-weight: bold;');
console.log('%cEsta página fue creada con todo mi corazón para ti', 'font-size: 16px; color: #a855f7;');
console.log('%cCada línea de código es una declaración de amor', 'font-size: 14px; color: #ef4444;');
console.log('%c- Marco 💖', 'font-size: 18px; color: #ec4899; font-style: italic;');

// ========================================
// FIN DEL SCRIPT
// ========================================

console.log('✅ Script cargado correctamente');