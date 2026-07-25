document.addEventListener('DOMContentLoaded', () => {
    
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // 1. CLICK FUNCTION (Keeps your manual clicks working)
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 2. SCROLL OBSERVER FOR NAVBAR (Automatically highlights when scrolling)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 // This means 50% of the section must be visible to trigger
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If the section is currently in the middle of the screen
            if (entry.isIntersecting) {
                // Get the ID of that section (e.g., "home_sec" or "about_sec")
                const currentId = entry.target.getAttribute('id');
                
                // Remove the active class from all links
                navLinks.forEach(item => item.classList.remove('active'));
                
                // Find the specific nav link that matches the section's ID
                const activeLink = document.querySelector(`.nav-link[href="#${currentId}"]`);
                
                // Add the active class to that specific link
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    // Tell the observer to watch every single section on your page
    sections.forEach(section => {
        observer.observe(section);
    });

    // 3. SCROLL OBSERVER FOR BLUR-FADE REVEAL ANIMATIONS
    const scrollAnimationOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Triggers when 15% of the element is visible
    };

    const scrollAnimObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-show');
            } else {
                entry.target.classList.remove('scroll-show');
            }
        });
    }, scrollAnimationOptions);

    // Tell the observer to watch all elements with the scroll-hidden class
    const hiddenElements = document.querySelectorAll('.scroll-hidden');
    hiddenElements.forEach((el) => scrollAnimObserver.observe(el));




    /* =========================================================
   EMAILJS CONTACT FORM HANDLER
    ========================================================= */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Change button text to show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        formStatus.textContent = '';

        // Replace with your actual EmailJS Service ID and Template ID
        const serviceID = 'service_qjecfql'; 
        const templateID = 'template_jwff4wa';

        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                submitBtn.textContent = 'Submitted Successfully!';
                submitBtn.style.background = '#06b6d4';
                submitBtn.style.color = '#ffffff';
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.textContent = 'Submit';
                    submitBtn.style.background = '#ffffff';
                    submitBtn.style.color = '#090d16';
                    submitBtn.disabled = false;
                }, 4000);
            }, (error) => {
                console.error('FAILED...', error);
                submitBtn.textContent = 'Failed to Send';
                submitBtn.style.background = '#ef4444';
                submitBtn.style.color = '#ffffff';
                
                setTimeout(() => {
                    submitBtn.textContent = 'Submit';
                    submitBtn.style.background = '#ffffff';
                    submitBtn.style.color = '#090d16';
                    submitBtn.disabled = false;
                }, 4000);
            });
    });
}

});