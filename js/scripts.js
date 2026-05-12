// js/scripts.js

/**
 * =====================================
 * GLOBAL STATE & CONSTANTS
 * =====================================
 */
const state = {
    aboutMeData: {},
    projectsData: []
};

const FALLBACKS = {
    aboutText: "Frontend Developer passionate about modern web experiences.",
    aboutImage: "images/headshots.jpeg",
    projectName: "Untitled Project",
    shortDesc: "No description available.",
    longDesc: "No detailed description available.",
    url: "#",
    cardImage: "images/card_placeholder_bg.webp",
    spotlightImage: "images/spotlight_placeholder_bg.webp"
};

/**
 * =====================================
 * FETCH FUNCTIONS
 * =====================================
 */
async function fetchPortfolioData() {
    try {
        const [aboutRes, projectsRes] = await Promise.all([
            fetch('./data/aboutMeData.json'),
            fetch('./data/projectsData.json')
        ]);

        if (!aboutRes.ok) throw new Error('Failed to fetch aboutMeData');
        if (!projectsRes.ok) throw new Error('Failed to fetch projectsData');

        state.aboutMeData = await aboutRes.json();
        state.projectsData = await projectsRes.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        state.aboutMeData = {}; 
        state.projectsData = [];
    }
}

/**
 * =====================================
 * RENDER FUNCTIONS
 * =====================================
 */
function renderAboutMe() {
    const container = document.getElementById('aboutMe');
    if (!container) return;
    
    let bio = container.querySelector('p');
    let headshotContainer = container.querySelector('.headshotContainer');
    let img = headshotContainer ? headshotContainer.querySelector('img') : null;

    // If structure is missing, create it once
    if (!bio || !headshotContainer || !img) {
        clearElement(container);

        bio = document.createElement('p');
        
        headshotContainer = document.createElement('div');
        headshotContainer.className = 'headshotContainer';

        img = document.createElement('img');
        img.alt = "Profile Headshot";

        headshotContainer.appendChild(img);
        container.appendChild(bio);
        container.appendChild(headshotContainer);
    }

    // Surgical updates
    bio.textContent = state.aboutMeData?.bio || FALLBACKS.aboutText;
    img.src = 'images/headshots.jpeg';
    
    // Task 24: Apply inline styles to img
    img.style.width = '100%';
    img.style.maxWidth = '320px';
    img.style.height = 'auto';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '12px';
    img.style.display = 'block';

    // Task 24: Apply inline styles to headshotContainer
    headshotContainer.style.width = '100%';
    headshotContainer.style.maxWidth = '320px';
    
    // Use once:true to prevent multiple listeners
    img.addEventListener('error', () => {
        img.src = FALLBACKS.aboutImage;
    }, { once: true });
}

function renderProjectsList() {
    const container = document.getElementById('projectsList');
    if (!container) return;

    clearElement(container);
    
    const fragment = document.createDocumentFragment();
    const projects = Array.isArray(state.projectsData) ? state.projectsData : [];

    projects.forEach((project, index) => {
        const card = createProjectCard(project, index);
        fragment.appendChild(card);
    });

    container.appendChild(fragment);

    // Default spotlight logic deliberately moved to initApp()
}

function createProjectCard(project, index) {
    const card = document.createElement('div');
    card.className = 'projectCard';
    card.dataset.id = project.project_id || `proj_${index}`;
    
    const bgImage = project.card_image || FALLBACKS.cardImage;
    card.style.backgroundImage = `url('${bgImage}')`;

    // Task 27: Apply inline styles to .projectCard
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    card.style.width = isMobile ? '100%' : 'auto';
    card.style.minWidth = isMobile ? '0' : '250px';
    card.style.height = isMobile ? '200px' : 'auto'; // Identical fixed height on mobile
    card.style.minHeight = isMobile ? '200px' : '160px';
    card.style.padding = '1.5rem';
    card.style.borderRadius = '16px';
    card.style.border = '1px solid rgba(255, 255, 255, 0.2)'; // Visible border
    card.style.backgroundSize = 'cover';
    card.style.backgroundPosition = 'center';
    card.style.cursor = 'pointer';
    card.style.boxSizing = 'border-box';
    card.style.textAlign = isMobile ? 'center' : 'left';
    card.style.transition = 'all 0.3s ease';
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    card.style.justifyContent = 'center';

    // Task 4: Hover & Interaction Effects (Updated: No scaling)
    card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(52, 152, 219, 0.3)';
        card.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        card.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.boxShadow = 'none';
        card.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        card.style.backgroundColor = 'transparent';
    });

    card.addEventListener('mousedown', () => {
        card.style.opacity = '0.8';
    });

    card.addEventListener('mouseup', () => {
        card.style.opacity = '1';
    });

    const title = document.createElement('h4');
    title.textContent = project.project_name || FALLBACKS.projectName;
    // Task 30: Typography
    title.style.fontSize = '1.2rem';
    title.style.margin = '0 0 5px 0';
    title.style.whiteSpace = 'normal';
    title.style.wordWrap = 'break-word';
    title.style.overflowWrap = 'break-word';

    const desc = document.createElement('p');
    desc.textContent = project.short_description || FALLBACKS.shortDesc;
    // Task 30: Typography
    desc.style.fontSize = '0.95rem';
    desc.style.margin = '0';
    desc.style.whiteSpace = 'normal';
    desc.style.wordWrap = 'break-word';
    desc.style.overflowWrap = 'break-word';

    card.appendChild(title);
    card.appendChild(desc);

    return card;
}

function renderSpotlight(project) {
    const container = document.getElementById('projectSpotlight');
    if (!container) return;

    let titleEl = document.getElementById('spotlightTitles');
    let descEl = container.querySelector('p');
    let linkEl = container.querySelector('a');

    // If elements don't exist, create them once inside the container
    if (!titleEl || !descEl || !linkEl) {
        clearElement(container);

        titleEl = document.createElement('h3');
        titleEl.id = 'spotlightTitles';

        descEl = document.createElement('p');

        linkEl = document.createElement('a');
        linkEl.textContent = "Click here to see more...";

        container.appendChild(titleEl);
        container.appendChild(descEl);
        container.appendChild(linkEl);
    }

    // Update existing elements with new project data
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    titleEl.textContent = project.project_name || FALLBACKS.projectName;
    titleEl.style.fontSize = isMobile ? '1.5rem' : '2.5rem';
    titleEl.style.margin = '0 0 10px 0';

    descEl.textContent = project.long_description || project.short_description || FALLBACKS.longDesc;
    descEl.style.fontSize = '1.1rem';
    descEl.style.maxWidth = '600px';

    linkEl.href = project.url || FALLBACKS.url;
    linkEl.style.display = 'inline-block';
    linkEl.style.marginTop = '20px';
    linkEl.style.color = '#3498db';
    linkEl.style.textDecoration = 'none';
    linkEl.style.fontWeight = 'bold';

    // Task 28: Apply inline styles to #projectSpotlight
    container.style.minHeight = isMobile ? '200px' : '400px';
    container.style.padding = isMobile ? '1.5rem' : '3rem';
    container.style.backgroundSize = 'cover';
    container.style.backgroundPosition = 'center';
    container.style.borderRadius = '16px';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.justifyContent = 'center';

    const bgImage = project.spotlight_image || FALLBACKS.spotlightImage;
    container.style.backgroundImage = `url('${bgImage}')`;
}

function renderFooter() {
    const footer = document.getElementById('mainFooter');
    if (!footer) return;

    footer.innerHTML = `&copy; 2026 <span class="footer-name">Osama Abdallah</span> &mdash; All Rights Reserved`;
    
    const nameEl = footer.querySelector('.footer-name');
    if (nameEl) {
        nameEl.style.transition = 'color 0.3s ease';
        nameEl.style.cursor = 'pointer';
        nameEl.style.fontWeight = 'bold';
        
        nameEl.addEventListener('mouseenter', () => {
            nameEl.style.color = '#3498db';
        });
        nameEl.addEventListener('mouseleave', () => {
            nameEl.style.color = 'inherit';
        });
    }
}

function renderCharCounter(messageInput) {
    let counterEl = document.getElementById('charCount');
    if (!counterEl && messageInput) {
        counterEl = document.createElement('div');
        counterEl.id = 'charCount';
        counterEl.className = 'counter';
        messageInput.parentNode.insertBefore(counterEl, messageInput.nextSibling);
    }
    return counterEl;
}

/**
 * =====================================
 * EVENT HANDLERS & LOGIC
 * =====================================
 */
function bindProjectListEvents() {
    const container = document.getElementById('projectsList');
    if (!container) return;

    container.addEventListener('click', (e) => {
        const card = e.target.closest('.projectCard');
        if (!card) return;

        const projectId = card.dataset.id;
        const projects = Array.isArray(state.projectsData) ? state.projectsData : [];
        
        const project = projects.find((p, idx) => {
            const pId = p.project_id ? String(p.project_id) : `proj_${idx}`;
            return pId === String(projectId);
        });

        if (project) {
            renderSpotlight(project);
        }
    });
}

function bindScrollingEvents() {
    const container = document.getElementById('projectsList');
    if (!container) return;

    const prevBtn = document.getElementById('prevArrow');
    const nextBtn = document.getElementById('nextArrow');

    const scrollAmount = 300;

    const handleScroll = (direction) => {
        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        const offset = direction === 'next' ? scrollAmount : -scrollAmount;
        
        if (isMobile) {
            container.scrollBy({ top: offset, behavior: 'smooth' });
        } else {
            container.scrollBy({ top: offset, behavior: 'smooth' });
        }
    };

    if (prevBtn) prevBtn.addEventListener('click', () => handleScroll('prev'));
    if (nextBtn) nextBtn.addEventListener('click', () => handleScroll('next'));
}

function bindContactFormEvents() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.setAttribute('novalidate', true);

    const emailInput = form.querySelector('input[type="email"]') || document.getElementById('email') || form.querySelector('[name="email"]');
    const messageInput = form.querySelector('textarea') || document.getElementById('message') || form.querySelector('[name="message"]');
    
    if (messageInput && messageInput.hasAttribute('maxlength')) {
        messageInput.removeAttribute('maxlength');
    }

    const counterEl = renderCharCounter(messageInput);

    if (messageInput) {
        updateCharCounter(messageInput.value.length, counterEl);
        messageInput.addEventListener('input', (e) => {
            updateCharCounter(e.target.value.length, counterEl);
        });
    }

    // Task 3: Interactive animations
    const inputs = [emailInput, messageInput];
    inputs.forEach(input => {
        if (!input) return;
        input.addEventListener('focus', () => {
            input.style.borderColor = '#3498db';
            input.style.boxShadow = '0 0 10px rgba(52, 152, 219, 0.5)';
            input.style.transform = 'translateY(-2px)';
        });
        input.addEventListener('blur', () => {
            input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            input.style.boxShadow = 'none';
            input.style.transform = 'translateY(0)';
        });
    });

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.addEventListener('mouseenter', () => {
            submitBtn.style.transform = 'scale(1.05)';
            submitBtn.style.boxShadow = '0 0 20px rgba(52, 152, 219, 0.4)';
        });
        submitBtn.addEventListener('mouseleave', () => {
            submitBtn.style.transform = 'scale(1)';
            submitBtn.style.boxShadow = 'none';
        });
    }

    form.addEventListener('submit', (e) => handleFormSubmit(e, emailInput, messageInput));
}

function handleFormSubmit(e, emailInput, messageInput) {
    e.preventDefault(); 

    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    clearError(emailError);
    clearError(messageError);

    const emailValue = emailInput ? emailInput.value.trim() : '';
    const messageValue = messageInput ? messageInput.value : '';

    const isEmailValid = validateEmail(emailValue, emailError);
    const isMessageValid = validateMessage(messageValue, messageError);

    if (isEmailValid && isMessageValid) {
        alert('Form submitted successfully!');
    }
}

function updateCharCounter(length, counterEl) {
    if (!counterEl) return;
    const MAX_LENGTH = 300;
    const remaining = MAX_LENGTH - length;
    
    counterEl.textContent = `${remaining} characters remaining`;
    
    if (remaining < 0) {
        counterEl.classList.add('error');
    } else {
        counterEl.classList.remove('error');
    }
}

function validateEmail(value, errorEl) {
    const validEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const illegalCharsRegex = /[^a-zA-Z0-9@._\-\s]/;

    if (!value) {
        showError(errorEl, "Email cannot be empty.");
        return false;
    } 
    if (!validEmailRegex.test(value)) {
        showError(errorEl, "Please enter a valid email format.");
        return false;
    } 
    if (illegalCharsRegex.test(value)) {
        showError(errorEl, "Email contains illegal characters.");
        return false;
    }
    return true;
}

function validateMessage(value, errorEl) {
    const illegalCharsRegex = /[^a-zA-Z0-9@._\-\s]/;
    const MAX_LENGTH = 300;

    if (!value || value.trim() === '') {
        showError(errorEl, "Message cannot be empty.");
        return false;
    } 
    if (illegalCharsRegex.test(value)) {
        showError(errorEl, "Message contains illegal characters.");
        return false;
    } 
    if (value.length > MAX_LENGTH) {
        showError(errorEl, `Message exceeds maximum length of ${MAX_LENGTH} characters.`);
        return false;
    }
    return true;
}

/**
 * =====================================
 * UTILITIES
 * =====================================
 */
function clearElement(element) {
    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }
}

function showError(element, message) {
    if (element) {
        element.textContent = message;
        element.style.color = '#ff6b6b';
        element.style.fontSize = '0.85rem';
        element.style.marginTop = '5px';
        element.style.fontWeight = 'bold';
        element.style.transition = 'all 0.3s ease';
    }
}

function clearError(element) {
    if (element) {
        element.textContent = '';
    }
}

/**
 * =====================================
 * RESPONSIVE STYLING (JS ONLY)
 * =====================================
 */
function styleResponsiveLayout() {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    // Improve global layout
    document.body.style.maxWidth = '1400px';
    document.body.style.margin = '0 auto';
    document.body.style.lineHeight = '1.6';
    document.body.style.padding = isMobile ? '15px' : '60px';
    document.body.style.backgroundColor = '#111'; // Match CSS
    document.body.style.color = '#fff';
    document.body.style.overflowX = 'hidden';

    // Headers
    const h1s = document.querySelectorAll('h1');
    h1s.forEach(h => {
        h.style.fontSize = isMobile ? '2rem' : '3rem';
        h.style.marginBottom = '1.5rem';
    });

    // Fix Projects Container
    const projectsContainer = document.querySelector('.projectsContainer');
    if (projectsContainer) {
        projectsContainer.style.display = 'flex';
        projectsContainer.style.flexDirection = isMobile ? 'column' : 'row';
        projectsContainer.style.gap = isMobile ? '30px' : '50px';
        projectsContainer.style.alignItems = 'stretch';
    }

    // Fix Projects List sizing
    const projectsList = document.getElementById('projectsList');
    if (projectsList) {
        projectsList.style.width = isMobile ? '100%' : '300px';
        projectsList.style.flexShrink = '0';
        projectsList.style.display = 'flex';
        projectsList.style.flexDirection = isMobile ? 'column' : 'column';
        projectsList.style.gap = '20px';
        projectsList.style.overflow = isMobile ? 'visible' : 'visible';
        projectsList.style.paddingBottom = isMobile ? '10px' : '0';
        projectsList.style.alignItems = isMobile ? 'center' : 'stretch';
        projectsList.style.transition = 'all 0.3s ease';
    }

    // Fix Spotlight sizing
    const spotlight = document.getElementById('projectSpotlight');
    if (spotlight) {
        spotlight.style.flexGrow = '1';
        spotlight.style.width = '100%';
        spotlight.style.marginTop = isMobile ? '20px' : '0';
        // Re-trigger spotlight styling to apply responsive padding/height
        const projects = Array.isArray(state.projectsData) ? state.projectsData : [];
        if (projects.length > 0) {
            // Find current active project if possible, or just use first for layout
            const activeId = spotlight.dataset.activeId;
            const project = projects.find(p => p.project_id == activeId) || projects[0];
            renderSpotlight(project);
        }
    }

    // Task 32: Fix Navigation Arrows styling
    const navArrows = document.getElementById('projectNavArrows');
    if (navArrows) {
        navArrows.style.display = 'flex';
        navArrows.style.gap = '10px';
        navArrows.style.marginBottom = '15px';
        
        const btns = navArrows.querySelectorAll('button');
        btns.forEach(btn => {
            btn.style.padding = '8px 16px';
            btn.style.cursor = 'pointer';
            btn.style.borderRadius = '8px';
            btn.style.backgroundColor = '#333';
            btn.style.color = '#fff';
            btn.style.border = '1px solid #444';
            btn.style.transition = 'background-color 0.2s';
        });
    }

    // Task 26: Section spacing
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        sec.style.marginBottom = '5rem';
    });

    // About Me Layout
    const aboutMe = document.getElementById('aboutMe');
    if (aboutMe) {
        aboutMe.style.display = 'flex';
        aboutMe.style.flexDirection = isMobile ? 'column-reverse' : 'row';
        aboutMe.style.gap = '50px';
        aboutMe.style.alignItems = 'center';
        aboutMe.style.textAlign = isMobile ? 'center' : 'left';
        
        const p = aboutMe.querySelector('p');
        if (p) {
            p.style.fontSize = isMobile ? '1.1rem' : '1.3rem';
            p.style.maxWidth = '700px';
        }
    }

    // Task 3: Contact Form Redesign
    const contactContainer = document.getElementById('contactContainer');
    if (contactContainer) {
        contactContainer.style.maxWidth = '600px';
        contactContainer.style.margin = '0 auto';
        contactContainer.style.textAlign = 'center';
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.style.display = 'flex';
        contactForm.style.flexDirection = 'column';
        contactForm.style.gap = '20px';
        contactForm.style.padding = isMobile ? '1.5rem' : '3rem';
        contactForm.style.background = 'rgba(255, 255, 255, 0.05)';
        contactForm.style.backdropFilter = 'blur(15px)';
        contactForm.style.borderRadius = '24px';
        contactForm.style.border = '1px solid rgba(255, 255, 255, 0.1)';
        contactForm.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        contactForm.style.marginTop = '2rem';
        
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.style.width = '100%';
            input.style.boxSizing = 'border-box';
            input.style.padding = '14px 18px';
            input.style.background = 'rgba(0, 0, 0, 0.2)';
            input.style.border = '1px solid rgba(255, 255, 255, 0.1)';
            input.style.borderRadius = '12px';
            input.style.color = '#fff';
            input.style.fontSize = '1rem';
            input.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            input.style.outline = 'none';
        });

        const textarea = contactForm.querySelector('textarea');
        if (textarea) {
            textarea.style.minHeight = '150px';
            textarea.style.resize = 'vertical';
        }

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.style.width = '100%';
            submitBtn.style.padding = '16px';
            submitBtn.style.marginTop = '10px';
            submitBtn.style.background = 'linear-gradient(135deg, #3498db, #8e44ad)';
            submitBtn.style.color = '#fff';
            submitBtn.style.border = 'none';
            submitBtn.style.borderRadius = '14px';
            submitBtn.style.fontSize = '1.1rem';
            submitBtn.style.fontWeight = 'bold';
            submitBtn.style.cursor = 'pointer';
            submitBtn.style.transition = 'all 0.3s ease';
            submitBtn.style.boxShadow = '0 10px 20px rgba(52, 152, 219, 0.3)';
        }
    }

    // Task 2: Footer Styling
    const footer = document.getElementById('mainFooter');
    if (footer) {
        footer.style.marginTop = '4rem';
        footer.style.padding = isMobile ? '2rem 1rem' : '3rem 2rem';
        footer.style.textAlign = 'center';
        footer.style.fontSize = '0.9rem';
        footer.style.color = '#888';
        footer.style.borderTop = '1px solid rgba(255, 255, 255, 0.1)';
        footer.style.background = 'rgba(255, 255, 255, 0.03)';
        footer.style.backdropFilter = 'blur(10px)';
        footer.style.width = '100vw';
        footer.style.position = 'relative';
        footer.style.left = '50%';
        footer.style.right = '50%';
        footer.style.marginLeft = '-50vw';
        footer.style.marginRight = '-50vw';
        footer.style.display = 'flex';
        footer.style.justifyContent = 'center';
        footer.style.alignItems = 'center';
    }
}

/**
 * =====================================
 * INITIALIZATION
 * =====================================
 */
async function initApp() {
    await fetchPortfolioData();
    renderAboutMe();
    renderProjectsList();
    renderFooter();
    bindProjectListEvents();
    bindScrollingEvents();
    bindContactFormEvents();
    
    // Apply responsive styling improvements
    styleResponsiveLayout();
    window.addEventListener('resize', styleResponsiveLayout);
    
    // render default spotlight (first project)
    if (state.projectsData && state.projectsData.length > 0) {
        renderSpotlight(state.projectsData[0]);
    }
}

document.addEventListener('DOMContentLoaded', initApp);
