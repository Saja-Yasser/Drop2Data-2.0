// Remove the first event listener - keep only ONE
document.addEventListener('componentsLoaded', () => {
    console.log('🔵 componentsLoaded event fired');
    console.log('🔵 Current time:', new Date().toLocaleTimeString());
    
    // Check what's available
    console.log('🔵 particlesJS available?', typeof particlesJS !== 'undefined');
    console.log('🔵 Footer element exists?', !!document.getElementById('particles-footer'));
    console.log('🔵 Footer container exists?', !!document.getElementById('footer-container'));
    
    // Initialize particles after a short delay
    setTimeout(() => {
        console.log('🟡 Trying to initialize particles after 500ms');
        console.log('🟡 Footer element now exists?', !!document.getElementById('particles-footer'));
        initFooterParticles();
    }, 500);
    
    // Backup after 1 second
    setTimeout(() => {
        if (!document.getElementById('particles-footer')?.__particles_initialized) {
            console.log('🟠 Retrying particles initialization after 1s');
            initFooterParticles();
        }
    }, 1000);
    
    // Handle Contact Form (ONCE)
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMessage');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            }).then(response => {
                if (response.ok) {
                    successMsg.style.display = 'block';
                    form.reset();
                    setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
                }
            }).catch(err => console.error("Form error:", err));
        });
    }
}); // ← ONLY ONE CLOSING BRACKET HERE

function initFooterParticles() {
    // Mark that we tried to initialize
    console.log('🎯 initFooterParticles called');
    
    // Check if particlesJS exists
    if (typeof particlesJS === 'undefined') {
        console.error('❌ particlesJS is not loaded! Check if script is included');
        return;
    }
    
    // Check if footer element exists
    const footerElement = document.getElementById("particles-footer");
    if (!footerElement) {
        console.error('❌ #particles-footer element not found in DOM');
        return;
    }
    
    console.log('✅ Found particles-footer element:', footerElement);
    console.log('✅ Element dimensions:', footerElement.offsetWidth, 'x', footerElement.offsetHeight);
    
    try {
        // Clear any existing particles
        if (footerElement.__particles_initialized) {
            console.log('🔄 Reinitializing particles');
        }
        
        // CORRECTED CONFIGURATION - FIXED THE NESTING ISSUE
        particlesJS("particles-footer", {
            "particles": {
                "number": { 
                    "value": 100, 
                    "density": { "enable": true, "value_area": 500 } 
                },
                "color": { "value": "#ffffff" },
                "shape": {
                    "type": "circle"
                },
                "opacity": {
                    "value": 1,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 3,
                        "size_min": 1,
                        "size_max": 5,
                        "sync": false
                    }
                },
                "line_linked": { 
                    "enable": true, 
                    "distance": 170, 
                    "color": "#ffffff", 
                    "opacity": 0.5, 
                    "width": 1 
                },
                "move": { 
                    "enable": true,
                    "speed": 2.5,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": { 
                    "onhover": { 
                        "enable": true, 
                        "mode": "repulse"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "repulse": {
                        "distance": 150,
                        "duration": 0.4
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
        
        // Mark as initialized
        footerElement.__particles_initialized = true;
        console.log('✅ Footer particles initialized successfully');
        
        // Check if canvas was created
        setTimeout(() => {
            const canvas = footerElement.querySelector('canvas');
            console.log('🎨 Canvas created?', !!canvas);
            if (canvas) {
                console.log('🎨 Canvas dimensions:', canvas.width, 'x', canvas.height);
            }
        }, 100);
        
    } catch (error) {
        console.error('❌ Error initializing particles:', error);
    }
}

// Also try to initialize when DOM is ready (backup)
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔵 DOMContentLoaded fired');
    setTimeout(() => {
        if (!document.getElementById('particles-footer')?.__particles_initialized) {
            console.log('🟠 Backup initialization attempt');
            initFooterParticles();
        }
    }, 1500);
});