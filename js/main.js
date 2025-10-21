// File JavaScript utama untuk situs Bayu Ramazandi

// Fungsi untuk mengatur dark/light mode toggle
function setupDarkModeToggle() {
    const toggleButton = document.createElement('div');
    toggleButton.className = 'dark-mode-toggle';
    toggleButton.innerHTML = '<i class="fas fa-moon"></i>';
    document.body.appendChild(toggleButton);
    
    // Periksa preferensi pengguna dari localStorage
    const isDarkMode = localStorage.getItem('darkMode') !== 'false';
    
    // Terapkan mode yang sesuai
    if (!isDarkMode) {
        document.body.classList.add('light-mode');
        toggleButton.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    // Tambahkan event listener untuk toggle
    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        // Simpan preferensi pengguna
        const isNowDarkMode = !document.body.classList.contains('light-mode');
        localStorage.setItem('darkMode', isNowDarkMode);
        
        // Ubah ikon
        toggleButton.innerHTML = isNowDarkMode ? 
            '<i class="fas fa-moon"></i>' : 
            '<i class="fas fa-sun"></i>';
    });
}

// Fungsi untuk animasi parallax pada hero section
function initParallax() {
    const heroSection = document.querySelector('.hero-bg');
    
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.pageYOffset;
            heroSection.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
        });
    }
}

// Fungsi untuk animasi typing pada terminal
function initTerminalTyping() {
    const terminalOutput = document.getElementById('terminal-output');
    
    if (terminalOutput) {
        const messages = [
            "> Menginisialisasi sistem Bayu Apps...",
            "> Memuat dependensi...",
            "> Mengompilasi aset...",
            "> Memulai server pengembangan...",
            "> Server berjalan di http://localhost:3000",
            "> Menerapkan Bayu Apps v1.2.0...",
            "> Mengoptimalkan kinerja...",
            "> Menerapkan ke server cloud...",
            "> Sukses! Aplikasi diterapkan."
        ];
        
        let currentIndex = 0;
        
        function typeMessage() {
            if (currentIndex < messages.length) {
                const messageElement = document.createElement('div');
                messageElement.textContent = messages[currentIndex];
                messageElement.className = 'mb-2';
                terminalOutput.appendChild(messageElement);
                terminalOutput.scrollTop = terminalOutput.scrollHeight;
                
                currentIndex++;
                setTimeout(typeMessage, 300);
            }
        }
        
        // Mulai animasi typing saat tombol diklik
        const runButton = document.getElementById('run-terminal-btn');
        if (runButton) {
            runButton.addEventListener('click', () => {
                terminalOutput.innerHTML = '';
                currentIndex = 0;
                typeMessage();
            });
        }
    }
}

// Fungsi untuk menyimpan dan memuat high score game
function setupGameScore() {
    const highScoreElement = document.getElementById('high-score');
    
    if (highScoreElement) {
        // Muat high score dari localStorage
        const savedHighScore = localStorage.getItem('gameHighScore') || 0;
        highScoreElement.textContent = savedHighScore;
        
        // Fungsi untuk memperbarui high score
        window.updateHighScore = function(newScore) {
            const currentHighScore = parseInt(localStorage.getItem('gameHighScore')) || 0;
            
            if (newScore > currentHighScore) {
                localStorage.setItem('gameHighScore', newScore);
                highScoreElement.textContent = newScore;
                return true; // New high score
            }
            
            return false; // Not a new high score
        };
        
        // Fungsi untuk mereset skor
        window.resetGameScore = function() {
            localStorage.removeItem('gameHighScore');
            highScoreElement.textContent = '0';
        };
    }
}

// Fungsi untuk animasi scroll
function setupScrollAnimations() {
    // Animasi saat scroll ke section tertentu
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Fungsi untuk efek gelombang saat klik tombol
function setupWaveEffect() {
    document.addEventListener('click', function(e) {
        // Hanya terapkan pada tombol dengan kelas wave-effect
        if (e.target.closest('.wave-effect')) {
            const target = e.target.closest('.wave-effect');
            const rect = target.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Buat elemen gelombang
            const wave = document.createElement('span');
            wave.classList.add('wave');
            wave.style.left = x + 'px';
            wave.style.top = y + 'px';
            
            target.appendChild(wave);
            
            // Hapus elemen setelah animasi selesai
            setTimeout(() => {
                wave.remove();
            }, 600);
        }
    });
}

// Fungsi untuk animasi loading
function showLoader() {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.style.position = 'fixed';
    loader.style.top = '50%';
    loader.style.left = '50%';
    loader.style.transform = 'translate(-50%, -50%)';
    loader.style.zIndex = '9999';
    document.body.appendChild(loader);
    
    return loader;
}

// Fungsi untuk menyembunyikan loader
function hideLoader(loader) {
    if (loader && loader.parentNode) {
        loader.parentNode.removeChild(loader);
    }
}

// Fungsi untuk animasi smooth scroll
function setupSmoothScroll() {
    // Tangani klik pada tautan navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Fungsi untuk keyboard shortcuts
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Shortcut untuk membuka game (G)
        if (e.key === 'g' || e.key === 'G') {
            e.preventDefault();
            const gameSection = document.getElementById('game');
            if (gameSection) {
                window.scrollTo({
                    top: gameSection.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        }
        
        // Shortcut untuk kembali ke home (H)
        if (e.key === 'h' || e.key === 'H') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
}

// Fungsi untuk validasi form kontak
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Tampilkan loader
            const loader = showLoader();
            
            // Simulasi pengiriman form (dalam aplikasi nyata, ini akan mengirim data ke server)
            setTimeout(() => {
                hideLoader(loader);
                
                // Tampilkan pesan sukses
                alert('Terima kasih atas pesan Anda! Saya akan segera menghubungi Anda.');
                
                // Reset form
                contactForm.reset();
            }, 1500);
        });
    }
}

// Fungsi untuk inisialisasi semua komponen
function init() {
    // Tunggu sampai DOM sepenuhnya dimuat
    document.addEventListener('DOMContentLoaded', function() {
        setupDarkModeToggle();
        initParallax();
        initTerminalTyping();
        setupGameScore();
        setupScrollAnimations();
        setupWaveEffect();
        setupSmoothScroll();
        setupKeyboardShortcuts();
        setupContactForm();
        
        // Inisialisasi animasi AOS jika tersedia
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true
            });
        }
        
        // Inisialisasi Particles.js jika tersedia
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: {
                        value: 80,
                        density: {
                            enable: true,
                            value_area: 800
                        }
                    },
                    color: {
                        value: "#b30000"
                    },
                    shape: {
                        type: "circle",
                        stroke: {
                            width: 0,
                            color: "#000000"
                        }
                    },
                    opacity: {
                        value: 0.5,
                        random: true,
                        anim: {
                            enable: true,
                            speed: 1,
                            opacity_min: 0.1,
                            sync: false
                        }
                    },
                    size: {
                        value: 3,
                        random: true,
                        anim: {
                            enable: true,
                            speed: 2,
                            size_min: 0.1,
                            sync: false
                        }
                    },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: "#b30000",
                        opacity: 0.2,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 1,
                        direction: "none",
                        random: true,
                        straight: false,
                        out_mode: "out",
                        bounce: false,
                        attract: {
                            enable: true,
                            rotateX: 600,
                            rotateY: 1200
                        }
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: {
                        onhover: {
                            enable: true,
                            mode: "grab"
                        },
                        onclick: {
                            enable: true,
                            mode: "push"
                        },
                        resize: true
                    },
                    modes: {
                        grab: {
                            distance: 140,
                            line_linked: {
                                opacity: 1
                            }
                        },
                        push: {
                            particles_nb: 4
                        }
                    }
                },
                retina_detect: true
            });
        }
    });
}

// Jalankan inisialisasi
init();

// Ekspor fungsi-fungsi yang mungkin dibutuhkan oleh komponen lain
window.setupDarkModeToggle = setupDarkModeToggle;
window.initParallax = initParallax;
window.initTerminalTyping = initTerminalTyping;
window.setupGameScore = setupGameScore;
window.setupScrollAnimations = setupScrollAnimations;
window.setupWaveEffect = setupWaveEffect;
window.showLoader = showLoader;
window.hideLoader = hideLoader;
window.setupSmoothScroll = setupSmoothScroll;
window.setupKeyboardShortcuts = setupKeyboardShortcuts;
window.setupContactForm = setupContactForm;