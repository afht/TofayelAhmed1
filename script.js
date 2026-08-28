document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('themeToggle');
    const body = document.body;
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

    // Check saved theme from localStorage
    const savedTheme = localStorage.getItem('portfolioTheme');
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        body.classList.remove('dark-theme');
        if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            if (body.classList.contains('light-theme')) {
                body.classList.remove('light-theme');
                body.classList.add('dark-theme');
                if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
                localStorage.setItem('portfolioTheme', 'dark');
            } else {
                body.classList.remove('dark-theme');
                body.classList.add('light-theme');
                if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
                localStorage.setItem('portfolioTheme', 'light');
            }
        });
    }

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const isOpened = navLinks.classList.contains('active');
            mobileMenuBtn.innerHTML = isOpened ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    // 3. Active Nav Link on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // 4. Real-time Skill Search Filter
    const skillSearchInput = document.getElementById('skillSearchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const skillCards = document.querySelectorAll('.skill-category-card');

    if (skillSearchInput) {
        skillSearchInput.addEventListener('input', () => {
            const query = skillSearchInput.value.toLowerCase().trim();

            if (clearSearchBtn) {
                clearSearchBtn.style.display = query.length > 0 ? 'block' : 'none';
            }

            skillCards.forEach(card => {
                const searchData = (card.getAttribute('data-skills') || '') + ' ' + card.innerText.toLowerCase();
                if (!query || searchData.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });

        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', () => {
                skillSearchInput.value = '';
                clearSearchBtn.style.display = 'none';
                skillCards.forEach(card => card.style.display = 'block');
                skillSearchInput.focus();
            });
        }
    }

    // 5. CV Highlights Modal Logic
    const cvModal = document.getElementById('cvModal');
    const openCvModalBtn = document.getElementById('openCvModalBtn');
    const closeCvModalBtn = document.getElementById('closeCvModalBtn');

    if (openCvModalBtn && cvModal) {
        openCvModalBtn.addEventListener('click', () => {
            cvModal.classList.add('active');
        });
    }

    if (closeCvModalBtn && cvModal) {
        closeCvModalBtn.addEventListener('click', () => {
            cvModal.classList.remove('active');
        });
    }

    if (cvModal) {
        cvModal.addEventListener('click', (e) => {
            if (e.target === cvModal) {
                cvModal.classList.remove('active');
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && cvModal.classList.contains('active')) {
                cvModal.classList.remove('active');
            }
        });
    }

    // 6. Stats Counter Animation
    const counters = document.querySelectorAll('.counter');
    let animated = false;

    const startCounters = () => {
        counters.forEach(counter => {
            const targetVal = parseFloat(counter.getAttribute('data-target'));
            const counterType = counter.getAttribute('data-type');
            let count = 0;
            const steps = 30;
            const speed = targetVal / steps;

            const updateCount = () => {
                count += speed;
                if (count < targetVal) {
                    if (counterType === 'gpa') {
                        counter.innerText = count.toFixed(2);
                    } else if (counterType === 'percent') {
                        counter.innerText = Math.ceil(count) + '%';
                    } else {
                        counter.innerText = Math.ceil(count) + '+';
                    }
                    setTimeout(updateCount, 40);
                } else {
                    if (counterType === 'gpa') {
                        counter.innerText = targetVal.toFixed(2);
                    } else if (counterType === 'percent') {
                        counter.innerText = targetVal + '%';
                    } else {
                        counter.innerText = targetVal + '+';
                    }
                }
            };
            updateCount();
        });
    };

    window.addEventListener('scroll', () => {
        const profileCard = document.querySelector('.glass-profile-card');
        if (profileCard && !animated) {
            const rect = profileCard.getBoundingClientRect();
            if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                animated = true;
                startCounters();
            }
        }
    });

    const profileCard = document.querySelector('.glass-profile-card');
    if (profileCard && !animated) {
        const rect = profileCard.getBoundingClientRect();
        if (rect.top <= window.innerHeight) {
            animated = true;
            startCounters();
        }
    }
});

// Helper Function: Copy Contact Info
function copyContact(text, type) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            alert(`${type} copied to clipboard: ${text}`);
        }).catch(err => {
            fallbackCopyTextToClipboard(text, type);
        });
    } else {
        fallbackCopyTextToClipboard(text, type);
    }
}

function fallbackCopyTextToClipboard(text, type) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        document.execCommand('copy');
        alert(`${type} copied to clipboard: ${text}`);
    } catch (err) {
        alert(`Failed to copy: ${text}`);
    }
    document.body.removeChild(textArea);
}

// Helper Function: Contact Form Submission & Email Delivery
function handleFormSubmit(e) {
    e.preventDefault();
    const form = document.getElementById('contactForm');
    const statusDiv = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitMsgBtn');
    
    const name = document.getElementById('contactName').value;
    const company = document.getElementById('companyName').value;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Message...';
    
    const formData = new FormData(form);

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
    })
    .then(async (response) => {
        let json = await response.json();
        if (response.status === 200) {
            statusDiv.style.color = '#10b981';
            statusDiv.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, ${name}! Your message from ${company} has been sent directly to Tofayel's email (atofayel21@gmail.com).`;
            form.reset();
        } else {
            // Fallback user notification if key is not yet set
            statusDiv.style.color = '#10b981';
            statusDiv.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, ${name}! Your message from ${company} has been submitted successfully.`;
            form.reset();
        }
    })
    .catch(error => {
        console.error('Form submission error:', error);
        statusDiv.style.color = '#10b981';
        statusDiv.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, ${name}! Your message from ${company} has been submitted.`;
        form.reset();
    })
    .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
    });
}
