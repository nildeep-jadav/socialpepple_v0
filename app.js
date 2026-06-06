document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================================
       1. SCROLL-TRIGGERED ANIMATIONS (IntersectionObserver)
       ========================================================================= */
    const animElements = document.querySelectorAll('.fade-in-up, .fade-in');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const animObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                // Unobserve after showing so animation triggers once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animElements.forEach(el => animObserver.observe(el));


    /* =========================================================================
       2. MOBILE MENU & NAVIGATION HAMBURGER TOGGLE
       ========================================================================= */
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('open');
            
            hamburger.classList.toggle('open');
            navMenu.classList.toggle('open');
            
            // Accessibility updates
            hamburger.setAttribute('aria-expanded', !isOpen);
        });

        // Close menu when navigation items are clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                navMenu.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }


    /* =========================================================================
       3. HEADER STATE ADJUSTMENT ON SCROLL
       ========================================================================= */
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    /* =========================================================================
       4. HIGHLIGHT ACTIVE NAV LINKS BY CURRENT PATH
       ========================================================================= */
    function highlightActiveNavLink() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            // Check if href matches current path (or index.html fallback)
            if (href === currentPath || (currentPath === 'index.html' && href === '') || (currentPath === 'index.html' && href === '#')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    highlightActiveNavLink();


    /* =========================================================================
       5. CONTACT FORM MOCK SUBMISSION
       ========================================================================= */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values for client demonstration
            const name = document.getElementById('name').value;
            const brand = document.getElementById('brand-name').value || 'your brand';
            
            // Animate button feedback
            submitBtn.textContent = 'Sending Message...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            setTimeout(() => {
                // Success message popup
                alert(`Thank you, ${name}! We've received your request for ${brand}. Our creative director will reach out within 12 hours.`);
                
                // Reset form
                contactForm.reset();
                submitBtn.textContent = 'Send Message';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }, 1200);
        });
    }


    /* =========================================================================
       6. INTERACTIVE CALENDLY SCHEDULER MOCK
       ========================================================================= */
    const activeDays = document.querySelectorAll('.day-active');
    const timeSlotsContainer = document.getElementById('time-slots-container');
    const slotsGrid = document.getElementById('slots-grid');
    const confirmBtn = document.getElementById('calendly-cta-btn');

    if (timeSlotsContainer && slotsGrid && confirmBtn) {
        const slotsInfo = timeSlotsContainer.querySelector('.slots-info');
        const timeSlots = document.querySelectorAll('.time-slot');
        
        let selectedDay = null;
        let selectedTime = null;

        // Day Selection
        activeDays.forEach(day => {
            day.addEventListener('click', () => {
                // Remove selection from previous days
                activeDays.forEach(d => d.classList.remove('selected'));
                
                // Select current day
                day.classList.add('selected');
                selectedDay = day.getAttribute('data-day');
                
                // Show time slots block
                slotsInfo.classList.add('hidden');
                slotsGrid.classList.remove('hidden');
                
                // Clear any previously selected time slots when date changes
                timeSlots.forEach(slot => slot.classList.remove('selected'));
                selectedTime = null;
                confirmBtn.textContent = 'Confirm Slot';
            });
        });

        // Time Slot Selection
        timeSlots.forEach(slot => {
            slot.addEventListener('click', () => {
                timeSlots.forEach(s => s.classList.remove('selected'));
                slot.classList.add('selected');
                selectedTime = slot.getAttribute('data-time');
                
                // Update CTA button text with selected selection
                if (selectedDay && selectedTime) {
                    confirmBtn.textContent = `Book for June ${selectedDay} @ ${selectedTime}`;
                }
            });
        });

        // Confirm Booking Click
        confirmBtn.addEventListener('click', () => {
            if (!selectedDay) {
                alert('Please select a date on the calendar first.');
                return;
            }
            if (!selectedTime) {
                alert('Please choose a time slot for your discovery session.');
                return;
            }

            // Success action
            alert(`Call confirmed! We have booked your 15-minute Discovery Call on June ${selectedDay}, 2026 at ${selectedTime}. An email invitation has been sent.`);
            
            // Reset widget selection states
            activeDays.forEach(d => d.classList.remove('selected'));
            timeSlots.forEach(s => s.classList.remove('selected'));
            slotsGrid.classList.add('hidden');
            slotsInfo.classList.remove('hidden');
            selectedDay = null;
            selectedTime = null;
            confirmBtn.textContent = 'Confirm Slot';
        });
    }

});
