/* ============================================
   TECHPULSE - PREMIUM JAVASCRIPT
   ============================================ */

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS animations
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50
    });
    
    // Hide loader
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1500);
    
    // Initialize theme
    initTheme();
    
    // Load articles
    loadFeaturedArticles();
    loadAllArticles();
    
    // Initialize effects
    initScrollEffects();
    initHeroSlideshow();
    
    // Track page view
    trackPageView('Home');
});

// ==================== THEME ====================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
    trackEvent('theme_change', { theme: next });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// ==================== NAVIGATION ====================
function toggleMenu() {
    document.getElementById('navMenu').classList.toggle('active');
    document.querySelector('.menu-burger').classList.toggle('active');
}

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Close menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navMenu').classList.remove('active');
        document.querySelector('.menu-burger').classList.remove('active');
    });
});

// ==================== SCROLL EFFECTS ====================
function initScrollEffects() {
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        // Header shadow
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Back to top button
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
}

// ==================== HERO SLIDESHOW ====================
function initHeroSlideshow() {
    const images = document.querySelectorAll('.hero-slideshow img');
    let current = 0;
    
    setInterval(() => {
        images[current].classList.remove('active');
        current = (current + 1) % images.length;
        images[current].classList.add('active');
    }, 5000);
}

// ==================== ARTICLES ====================
const defaultArticles = [
    {
        id: 0,
        title: "GPT-5 is Here: Everything You Need to Know About OpenAI's Latest Model",
        excerpt: "OpenAI just dropped GPT-5, and it's a game-changer. From multimodal capabilities to 10x faster processing, here's what makes this model revolutionary.",
        content: "OpenAI has officially released GPT-5, marking a significant leap in artificial intelligence capabilities...",
        category: "AI",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
        date: "Jan 15, 2026",
        readtime: "8 min",
        views: "24.5K"
    },
    {
        id: 1,
        title: "5 AI Gadgets That Will Transform Your Daily Life in 2026",
        excerpt: "From smart rings to AR glasses, these are the must-have tech gadgets of the year.",
        content: "The tech world is evolving rapidly, and 2026 brings us some incredible AI-powered gadgets...",
        category: "Gadgets",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
        date: "Jan 12, 2026",
        readtime: "6 min",
        views: "18.2K"
    },
    {
        id: 2,
        title: "How to Build a Profitable Website with AI in 2026",
        excerpt: "Complete guide to creating a money-making website using AI tools. No coding required.",
        content: "Building a website has never been easier thanks to AI-powered tools...",
        category: "How-To",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
        date: "Jan 10, 2026",
        readtime: "12 min",
        views: "31.7K"
    },
    {
        id: 3,
        title: "Best Free AI Tools You Should Try Right Now",
        excerpt: "A curated list of powerful AI tools that won't cost you a dime.",
        content: "You don't need to spend a fortune to access powerful AI tools...",
        category: "AI",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
        date: "Jan 8, 2026",
        readtime: "10 min",
        views: "42.1K"
    },
    {
        id: 4,
        title: "Samsung Galaxy Ring 2 Review: Is It Worth the Upgrade?",
        excerpt: "We tested Samsung's latest smart ring for two weeks. Here's our honest verdict.",
        content: "Samsung's second-generation smart ring brings impressive improvements...",
        category: "Reviews",
        image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=800&q=80",
        date: "Jan 5, 2026",
        readtime: "7 min",
        views: "15.8K"
    },
    {
        id: 5,
        title: "The Ultimate Guide to ChatGPT Prompts in 2026",
        excerpt: "Master the art of prompt engineering with these proven techniques.",
        content: "Prompt engineering is becoming an essential skill in the AI era...",
        category: "How-To",
        image: "https://images.unsplash.com/photo-1684163761883-8cba3c3b1e1e?w=800&q=80",
        date: "Jan 3, 2026",
        readtime: "15 min",
        views: "56.3K"
    },
    {
        id: 6,
        title: "Apple Vision Pro 2: Everything We Know So Far",
        excerpt: "Rumors and leaks about Apple's next-generation spatial computing headset.",
        content: "Apple is reportedly working on the next version of Vision Pro...",
        category: "News",
        image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
        date: "Jan 1, 2026",
        readtime: "5 min",
        views: "28.9K"
    },
    {
        id: 7,
        title: "How to Use AI to Double Your Productivity",
        excerpt: "Practical tips to leverage AI tools and get more done in less time.",
        content: "AI tools can dramatically increase your productivity when used correctly...",
        category: "How-To",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        date: "Dec 28, 2025",
        readtime: "9 min",
        views: "38.4K"
    },
    {
        id: 8,
        title: "Top 10 AI Trends That Will Dominate 2026",
        excerpt: "From autonomous agents to AI-generated content, these trends are shaping the future.",
        content: "The AI landscape is evolving at an unprecedented pace...",
        category: "News",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
        date: "Dec 25, 2025",
        readtime: "11 min",
        views: "45.6K"
    },
    {
        id: 9,
        title: "Claude 4 vs GPT-5: Which AI is Better?",
        excerpt: "A comprehensive comparison of the two most powerful AI models in 2026.",
        content: "The battle between Claude and GPT continues to heat up...",
        category: "Reviews",
        image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
        date: "Dec 22, 2025",
        readtime: "14 min",
        views: "67.2K"
    }
];

let articles = JSON.parse(localStorage.getItem('techpulse-articles')) || defaultArticles;
let currentFilter = 'all';
let articlesToShow = 6;

function loadFeaturedArticles() {
    const container = document.getElementById('featuredGrid');
    if (!container) return;
    
    const featured = articles.filter(a => a.views && parseInt(a.views.replace('K', '')) > 20).slice(0, 3);
    
    container.innerHTML = featured.map((article, idx) => `
        <article class="featured-card ${idx === 0 ? 'featured-large' : ''}" data-aos="fade-up" data-aos-delay="${idx * 100}">
            <div class="card-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
                <span class="card-badge">${article.category}</span>
                ${idx === 0 ? `<span class="card-readtime"><i class="fas fa-clock"></i> ${article.readtime}</span>` : ''}
            </div>
            <div class="card-content">
                <div class="card-meta">
                    <span><i class="fas fa-calendar"></i> ${article.date}</span>
                    ${idx === 0 ? `<span><i class="fas fa-eye"></i> ${article.views} views</span>` : ''}
                </div>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <a href="article.html?id=${article.id}" class="read-more" onclick="trackArticle('${article.title.replace(/'/g, "\\'")}')">
                    ${idx === 0 ? 'Read Full Article' : 'Read More'} <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </article>
    `).join('');
}

function loadAllArticles() {
    const container = document.getElementById('articlesGrid');
    if (!container) return;
    
    let filtered = currentFilter === 'all' 
        ? articles 
        : articles.filter(a => a.category === currentFilter);
    
    const toShow = filtered.slice(0, articlesToShow);
    
    container.innerHTML = toShow.map((article, idx) => `
        <article class="article-card" data-aos="fade-up" data-aos-delay="${(idx % 3) * 100}">
            <div class="card-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
                <span class="card-badge">${article.category}</span>
                <span class="card-readtime"><i class="fas fa-clock"></i> ${article.readtime}</span>
            </div>
            <div class="card-content">
                <div class="card-meta">
                    <span><i class="fas fa-calendar"></i> ${article.date}</span>
                    <span><i class="fas fa-eye"></i> ${article.views}</span>
                </div>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <a href="article.html?id=${article.id}" class="read-more" onclick="trackArticle('${article.title.replace(/'/g, "\\'")}')">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </article>
    `).join('');
    
    // Re-init AOS for new elements
    AOS.refresh();
}

function filterArticles(category) {
    currentFilter = category;
    articlesToShow = 6;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes(category) || (category === 'all' && btn.textContent.includes('All'))) {
            btn.classList.add('active');
        }
    });
    
    loadAllArticles();
    trackEvent('filter', { category });
}

function loadMoreArticles() {
    articlesToShow += 3;
    loadAllArticles();
    trackEvent('load_more');
}

// ==================== SEARCH ====================
function handleSearch(query) {
    const overlay = document.getElementById('searchOverlay');
    const results = document.getElementById('searchResults');
    
    if (query.length < 2) {
        overlay.classList.remove('active');
        return;
    }
    
    overlay.classList.add('active');
    
    const filtered = articles.filter(a => 
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        a.category.toLowerCase().includes(query.toLowerCase())
    );
    
    if (filtered.length === 0) {
        results.innerHTML = `
            <div style="text-align: center; color: white; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>No articles found for "${query}"</p>
            </div>
        `;
        return;
    }
    
    results.innerHTML = `
        <h3 style="color: white; margin-bottom: 1.5rem;">${filtered.length} results for "${query}"</h3>
        ${filtered.map(article => `
            <a href="article.html?id=${article.id}" class="search-result-item" onclick="trackArticle('${article.title.replace(/'/g, "\\'")}')">
                <img src="${article.image}" alt="${article.title}">
                <div>
                    <span class="card-badge" style="margin-bottom: 0.5rem;">${article.category}</span>
                    <h4>${article.title}</h4>
                    <p>${article.excerpt}</p>
                </div>
            </a>
        `).join('')}
    `;
}

// Close search on ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.getElementById('searchOverlay').classList.remove('active');
        document.getElementById('searchInput').value = '';
    }
});

// Close search on overlay click
document.getElementById('searchOverlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'searchOverlay') {
        e.target.classList.remove('active');
    }
});

// ==================== NEWSLETTER ====================
function handleSubscribe(e) {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    
    // Track subscription
    trackEvent('newsletter_subscribe', { email });
    
    // Show success
    alert('🎉 Thanks for subscribing! Check your email to confirm.');
    e.target.reset();
}

// ==================== TRACKING ====================
function trackPageView(page) {
    gtag('event', 'page_view', { page_title: page });
}

function trackEvent(eventName, params = {}) {
    gtag('event', eventName, params);
    console.log(`📊 Track: ${eventName}`, params);
}

function trackNav(section) {
    trackEvent('navigation_click', { section });
}

function trackCTA(name) {
    trackEvent('cta_click', { cta_name: name });
}

function trackArticle(title) {
    trackEvent('article_click', { article_title: title });
}

function trackSocial(platform) {
    trackEvent('social_click', { platform });
}

// ==================== UTILITIES ====================
function getDefaultImage(category) {
    const images = {
        'AI': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80',
        'Gadgets': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
        'How-To': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80',
        'News': 'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=600&q=80',
        'Reviews': 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=600&q=80'
    };
    return images[category] || images['AI'];
}