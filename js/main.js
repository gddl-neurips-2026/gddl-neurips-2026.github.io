document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar shadow on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(91, 33, 182, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // Accepted papers: show/hide abstracts
    const papers = document.getElementById('papers');
    if (papers) {
        papers.addEventListener('click', function(e) {
            const button = e.target.closest('.paper-abstract-toggle');
            if (!button) return;
            const abstract = document.getElementById(button.getAttribute('aria-controls'));
            const expanded = button.getAttribute('aria-expanded') === 'true';
            button.setAttribute('aria-expanded', String(!expanded));
            abstract.hidden = expanded;
        });

        // Paper links without a URL are shown as unavailable
        papers.querySelectorAll('.paper-link').forEach(function(link) {
            if (!(link.getAttribute('href') || '').trim()) {
                link.removeAttribute('href');
                link.setAttribute('aria-disabled', 'true');
                link.title = 'Not available yet';
            }
        });

        // Render LaTeX in titles and abstracts (KaTeX is loaded with defer in <head>)
        if (window.renderMathInElement) {
            renderMathInElement(papers, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '$', right: '$', display: false },
                    { left: '\\(', right: '\\)', display: false }
                ],
                macros: {
                    '\\P': '\\mathcal{P}',
                    '\\eps': '\\varepsilon',
                    '\\barc': '\\bar{c}',
                    '\\cA': '\\mathcal{A}',
                    '\\OrbCost': '\\mathrm{OrbCost}'
                },
                throwOnError: false
            });
        }
    }

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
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
    document.querySelectorAll('.topic-card, .speaker-card, .organizer-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
});
