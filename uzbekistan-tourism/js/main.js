// Language translations
const translations = {
    en: {
        hero_title: "Discover the Magic of Uzbekistan",
        hero_subtitle: "Where Ancient Silk Road Meets Modern Hospitality",
        explore_btn: "Explore Destinations",
        plan_trip_btn: "Plan Your Trip",
        destinations_title: "Top Destinations",
        destinations_subtitle: "Explore the most beautiful cities and landmarks",
        experiences_title: "Unique Experiences",
        experiences_subtitle: "Immerse yourself in Uzbek culture and traditions",
        practical_info_title: "Practical Information",
        practical_info_subtitle: "Everything you need to know before your trip"
    },
    uz: {
        hero_title: "O'zbekiston Sehrini Kashf Eting",
        hero_subtitle: "Qadimiy Ipak Yo'li va Zamonaviy Mehmondo'stlik",
        explore_btn: "Manzillarni Ko'ring",
        plan_trip_btn: "Sayohatni Rejalashtiring",
        destinations_title: "Eng Mashhur Manzillar",
        destinations_subtitle: "Eng chiroyli shaharlar va diqqatga sazovor joylarni ko'ring",
        experiences_title: "Noyob Tajribalar",
        experiences_subtitle: "O'zbek madaniyati va an'analariga sho'ng'ing",
        practical_info_title: "Amaliy Ma'lumotlar",
        practical_info_subtitle: "Sayohatdan oldin bilishingiz kerak bo'lgan hamma narsa"
    },
    ru: {
        hero_title: "Откройте Магию Узбекистана",
        hero_subtitle: "Где Древний Шелковый Путь Встречает Современное Гостеприимство",
        explore_btn: "Исследовать Направления",
        plan_trip_btn: "Планировать Поездку",
        destinations_title: "Лучшие Направления",
        destinations_subtitle: "Исследуйте самые красивые города и достопримечательности",
        experiences_title: "Уникальные Впечатления",
        experiences_subtitle: "Погрузитесь в узбекскую культуру и традиции",
        practical_info_title: "Практическая Информация",
        practical_info_subtitle: "Все, что нужно знать перед поездкой"
    },
    fr: {
        hero_title: "Découvrez la Magie de l'Ouzbékistan",
        hero_subtitle: "Où l'Ancienne Route de la Soie Rencontre l'Hospitalité Moderne",
        explore_btn: "Explorer les Destinations",
        plan_trip_btn: "Planifiez Votre Voyage",
        destinations_title: "Top Destinations",
        destinations_subtitle: "Explorez les plus belles villes et monuments",
        experiences_title: "Expériences Uniques",
        experiences_subtitle: "Immergez-vous dans la culture et les traditions ouzbèkes",
        practical_info_title: "Informations Pratiques",
        practical_info_subtitle: "Tout ce que vous devez savoir avant votre voyage"
    },
    de: {
        hero_title: "Entdecken Sie die Magie Usbekistans",
        hero_subtitle: "Wo die alte Seidenstraße auf moderne Gastfreundschaft trifft",
        explore_btn: "Reiseziele Erkunden",
        plan_trip_btn: "Reise Planen",
        destinations_title: "Top-Reiseziele",
        destinations_subtitle: "Erkunden Sie die schönsten Städte und Sehenswürdigkeiten",
        experiences_title: "Einzigartige Erlebnisse",
        experiences_subtitle: "Tauchen Sie ein in die usbekische Kultur und Traditionen",
        practical_info_title: "Praktische Informationen",
        practical_info_subtitle: "Alles, was Sie vor Ihrer Reise wissen müssen"
    },
    es: {
        hero_title: "Descubre la Magia de Uzbekistán",
        hero_subtitle: "Donde la Antigua Ruta de la Seda Encuentra la Hospitalidad Moderna",
        explore_btn: "Explorar Destinos",
        plan_trip_btn: "Planifica Tu Viaje",
        destinations_title: "Principales Destinos",
        destinations_subtitle: "Explora las ciudades y monumentos más hermosos",
        experiences_title: "Experiencias Únicas",
        experiences_subtitle: "Sumérgete en la cultura y tradiciones uzbekas",
        practical_info_title: "Información Práctica",
        practical_info_subtitle: "Todo lo que necesitas saber antes de tu viaje"
    },
    zh: {
        hero_title: "探索乌兹别克斯坦的魔力",
        hero_subtitle: "古老丝绸之路与现代款待的交汇之地",
        explore_btn: "探索目的地",
        plan_trip_btn: "计划您的行程",
        destinations_title: "热门目的地",
        destinations_subtitle: "探索最美丽的城市和地标",
        experiences_title: "独特体验",
        experiences_subtitle: "沉浸在乌兹别克文化和传统中",
        practical_info_title: "实用信息",
        practical_info_subtitle: "旅行前您需要了解的一切"
    },
    ar: {
        hero_title: "اكتشف سحر أوزبكستان",
        hero_subtitle: "حيث يلتقي طريق الحرير القديم بالضيافة الحديثة",
        explore_btn: "استكشف الوجهات",
        plan_trip_btn: "خطط لرحلتك",
        destinations_title: "أفضل الوجهات",
        destinations_subtitle: "استكشف أجمل المدن والمعالم",
        experiences_title: "تجارب فريدة",
        experiences_subtitle: "انغمس في الثقافة والتقاليد الأوزبكية",
        practical_info_title: "معلومات عملية",
        practical_info_subtitle: "كل ما تحتاج معرفته قبل رحلتك"
    }
};

// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Language Selector
    const languageSelector = document.getElementById('language');
    
    if (languageSelector) {
        languageSelector.addEventListener('change', function(e) {
            const lang = e.target.value;
            changeLanguage(lang);
        });
    }

    // Tab Functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form Submission
    const tripForm = document.getElementById('tripForm');
    
    if (tripForm) {
        tripForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Show success message
            alert('Thank you for your inquiry! Our tourism specialists will contact you within 24 hours with a personalized itinerary.\n\nRahmat! Bizning turizm mutaxassislari 24 soat ichida siz bilan bog\'lanishadi.');
            
            // Reset form
            this.reset();
        });
    }

    // Navbar Scroll Effect
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // Animate Elements on Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe destination cards and experience cards
    document.querySelectorAll('.destination-card, .experience-card, .service-item, .info-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'white';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            }
        });
    }

    // Counter Animation for Stats
    const statsSection = document.querySelector('.stats');
    let statsAnimated = false;

    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                animateStats();
                statsAnimated = true;
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                alert('Thank you for subscribing! You will receive our latest travel updates and special offers.\n\nObunaga yozilganingiz uchun rahmat!');
                this.reset();
            }
        });
    }
});

// Change Language Function
function changeLanguage(lang) {
    const elements = document.querySelectorAll('[data-translate]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Set text direction for Arabic
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
        document.body.style.direction = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
        document.body.style.direction = 'ltr';
    }

    // Save preference to localStorage
    localStorage.setItem('preferredLanguage', lang);
}

// Animate Stats Counter
function animateStats() {
    const statItems = document.querySelectorAll('.stat-item h3');
    
    statItems.forEach(stat => {
        const finalText = stat.textContent;
        const match = finalText.match(/(\d+)(\+|M\+)?/);
        
        if (match) {
            const finalNumber = parseInt(match[1]);
            const suffix = match[2] || '';
            let currentNumber = 0;
            const increment = finalNumber / 50;
            const duration = 2000;
            const stepTime = duration / 50;

            const counter = setInterval(() => {
                currentNumber += increment;
                
                if (currentNumber >= finalNumber) {
                    currentNumber = finalNumber;
                    clearInterval(counter);
                }

                if (suffix.includes('M')) {
                    stat.textContent = (currentNumber / 1000000).toFixed(1) + 'M+';
                } else {
                    stat.textContent = Math.floor(currentNumber) + suffix;
                }
            }, stepTime);
        }
    });
}

// Utility: Format phone number
function formatPhoneNumber(phoneNumber) {
    // Simple formatting for demonstration
    return phoneNumber.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
}

// Utility: Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Load saved language preference
window.addEventListener('load', function() {
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    const languageSelector = document.getElementById('language');
    
    if (languageSelector) {
        languageSelector.value = savedLang;
        changeLanguage(savedLang);
    }
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    
    if (hero && scrolled < hero.offsetHeight) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

console.log('%c🇺🇿 Welcome to Visit Uzbekistan! 🇺🇿', 'font-size: 20px; color: #1e5f3e; font-weight: bold;');
console.log('Discover the magic of the Silk Road');
