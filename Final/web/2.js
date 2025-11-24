        // Scroll-based section activation
        const sections = document.querySelectorAll('.section');
        const navLinks = document.querySelectorAll('.nav-link');
        const scrollDots = document.querySelectorAll('.scroll-dot');

        function activateSection(sectionId) {
            // Remove active class from all sections and navigation
            sections.forEach(section => section.classList.remove('active'));
            navLinks.forEach(link => link.classList.remove('active'));
            scrollDots.forEach(dot => dot.classList.remove('active'));
            
            // Add active class to current section
            document.getElementById(sectionId).classList.add('active');
            
            // Add active class to corresponding navigation link
            document.querySelector(`.nav-link[data-target="${sectionId}"]`).classList.add('active');
            document.querySelector(`.scroll-dot[data-target="${sectionId}"]`).classList.add('active');
        }

        // Scroll event listener
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (scrollY >= (sectionTop - sectionHeight / 3)) {
                    current = section.getAttribute('id');
                }
            });
            
            if (current) {
                activateSection(current);
            }
        });

        // Navigation click event
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const target = this.getAttribute('data-target');
                activateSection(target);
                
                // Scroll to the section
                document.getElementById(target).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Scroll dots click event
        scrollDots.forEach(dot => {
            dot.addEventListener('click', function(e) {
                e.preventDefault();
                const target = this.getAttribute('data-target');
                activateSection(target);
                
                // Scroll to the section
                document.getElementById(target).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Contact form submission
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });

        // Initialize first section as active
        window.addEventListener('load', () => {
            activateSection('home');
        });