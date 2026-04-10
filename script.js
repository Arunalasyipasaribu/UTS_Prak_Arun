// ============================================
// 🚀 AI NEWS INDONESIA - FUTURISTIC JS ENGINE
// ============================================

class AINewsEngine {
    constructor() {
        this.init();
        this.particles = [];
        this.audioContext = null;
        this.isVoiceActive = false;
    }

    init() {
        console.log('🧠 AI News Engine v2.0 - Initialized');
        this.initParticles();
        this.initNavigation();
        this.initVoiceSearch();
        this.initCounters();
        this.initTypingEffect();
        this.initMatrixRain();
        this.initAIChat();
        this.initScrollMagic();
        this.initSoundFX();
        this.startRealTimeAIUpdates();
    }

    // ============================================
    // 1. PARTICLE SYSTEM (Futuristic Background)
    // ============================================
    initParticles() {
        const canvas = document.getElementById('particles');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });

        // Create AI particles
        for (let i = 0; i < 100; i++) {
            this.particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 3 + 1,
                glow: Math.random() * 0.5 + 0.2,
                hue: Math.random() * 60 + 180 // Cyan to Blue
            });
        }

        function animate() {
            ctx.fillStyle = 'rgba(10, 10, 10, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            this.particles.forEach(p => {
                ctx.save();
                ctx.globalCompositeOperation = 'lighter';
                ctx.shadowBlur = 10;
                ctx.shadowColor = `hsla(${p.hue}, 100%, 50%, ${p.glow})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${p.hue}, 100%, 50%, ${p.glow})`;
                ctx.fill();
                ctx.restore();

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
            });

            requestAnimationFrame(animate.bind(this));
        }
        animate.call(this);
    }

    // ============================================
    // 2. VOICE SEARCH (Web Speech API)
    // ============================================
    initVoiceSearch() {
        const voiceBtn = document.querySelector('.voice-search');
        
        voiceBtn.addEventListener('click', () => {
            this.toggleVoiceSearch();
        });
    }

    async toggleVoiceSearch() {
        const voiceBtn = document.querySelector('.voice-search');
        
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            this.showNotification('❌ Voice search tidak didukung browser ini', 'error');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'id-ID';

        recognition.onstart = () => {
            this.isVoiceActive = true;
            voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
            voiceBtn.style.background = 'linear-gradient(45deg, #ff4757, #ff6b7a)';
            this.showNotification