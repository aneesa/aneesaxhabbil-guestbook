class GuestbookSlideshow {
    constructor(messages, options = {}) {
        this.messages = messages;
        this.currentIndex = 0;
        this.autoPlayInterval = options.autoPlayInterval || 5000; // 5 seconds default
        this.autoPlayEnabled = options.autoPlay !== false; // true by default
        this.intervalId = null;
        this.progressIntervalId = null;
        this.progressStartTime = null;
        
        this.init();
    }
    
    init() {
        if (this.messages.length === 0) {
            console.error('No messages to display');
            return;
        }
        
        this.renderSlide();
        this.renderIndicators();
        this.attachEventListeners();
        
        if (this.autoPlayEnabled) {
            this.startAutoPlay();
        }
    }
    
    renderSlide() {
        const messageEl = document.getElementById('message');
        const authorEl = document.getElementById('author');
        const slide = document.querySelector('.slide');
        
        if (messageEl && authorEl) {
            messageEl.textContent = this.messages[this.currentIndex].message;
            authorEl.textContent = this.messages[this.currentIndex].name;
            
            // Add fade animation
            slide.classList.remove('active');
            setTimeout(() => {
                slide.classList.add('active');
            }, 50);
        }
    }
    
    renderIndicators() {
        const indicatorContainer = document.getElementById('slideIndicator');
        if (!indicatorContainer) return;
        
        indicatorContainer.innerHTML = '';
        
        this.messages.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = `indicator-dot ${index === this.currentIndex ? 'active' : ''}`;
            dot.setAttribute('data-index', index);
            dot.addEventListener('click', () => this.goToSlide(index));
            indicatorContainer.appendChild(dot);
        });
    }
    
    updateIndicators() {
        const dots = document.querySelectorAll('.indicator-dot');
        dots.forEach((dot, index) => {
            if (index === this.currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    goToSlide(index) {
        if (index < 0) {
            this.currentIndex = this.messages.length - 1;
        } else if (index >= this.messages.length) {
            this.currentIndex = 0;
        } else {
            this.currentIndex = index;
        }
        
        this.renderSlide();
        this.updateIndicators();
        this.resetAutoPlay();
    }
    
    nextSlide() {
        this.goToSlide(this.currentIndex + 1);
    }
    
    prevSlide() {
        this.goToSlide(this.currentIndex - 1);
    }
    
    startAutoPlay() {
        this.stopAutoPlay();
        this.startProgressBar();
        
        this.intervalId = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayInterval);
    }
    
    stopAutoPlay() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.stopProgressBar();
    }
    
    resetAutoPlay() {
        if (this.autoPlayEnabled) {
            this.startAutoPlay();
        }
    }
    
    startProgressBar() {
        const progressFill = document.getElementById('progressFill');
        if (!progressFill) return;
        
        this.progressStartTime = Date.now();
        progressFill.style.width = '0%';
        
        this.progressIntervalId = setInterval(() => {
            const elapsed = Date.now() - this.progressStartTime;
            const progress = (elapsed / this.autoPlayInterval) * 100;
            
            if (progress >= 100) {
                progressFill.style.width = '100%';
            } else {
                progressFill.style.width = progress + '%';
            }
        }, 50);
    }
    
    stopProgressBar() {
        if (this.progressIntervalId) {
            clearInterval(this.progressIntervalId);
            this.progressIntervalId = null;
        }
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            progressFill.style.width = '0%';
        }
    }
    
    attachEventListeners() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                this.prevSlide();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                this.nextSlide();
            });
        }
        
        // Pause on hover
        const container = document.querySelector('.slideshow-container');
        if (container) {
            container.addEventListener('mouseenter', () => {
                this.stopAutoPlay();
            });
            
            container.addEventListener('mouseleave', () => {
                if (this.autoPlayEnabled) {
                    this.startAutoPlay();
                }
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
            }
        });
    }
}

// Initialize slideshow when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (typeof guestbookMessages !== 'undefined' && guestbookMessages.length > 0) {
        new GuestbookSlideshow(guestbookMessages, {
            autoPlay: true,
            autoPlayInterval: 5000 // 5 seconds
        });
    } else {
        console.error('guestbookMessages array is not defined or empty');
    }
});
