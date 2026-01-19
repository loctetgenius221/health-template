/**
 * ============================================
 * DOCSEN ONLINE - Main Application
 * Core app initialization and page handlers
 * Doctor appointment booking system
 * ============================================
 */

'use strict';

/**
 * Application initialization
 */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize global utilities
    Toast.init();
    Modal.init();
    
    // Initialize based on current page
    const page = getCurrentPage();
    
    switch (page) {
        case 'index':
            initIndexPage();
            break;
        case 'search':
            initSearchPage();
            break;
        case 'doctor':
            // Calendar initialization is handled in calendar.js
            break;
        case 'auth':
            // Auth initialization is handled in auth.js
            break;
    }
    
    // Global event handlers
    initGlobalHandlers();
});

/**
 * Get current page name
 * @returns {string}
 */
function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop().replace('.html', '') || 'index';
    return filename;
}

/**
 * Initialize global event handlers
 */
function initGlobalHandlers() {
    // Help button (index page)
    DOM.on('#helpBtn', 'click', () => Modal.open('helpModal'));
    DOM.on('#needHelpBtn', 'click', () => Modal.open('helpModal'));
    DOM.on('#closeHelpModal', 'click', () => Modal.close('helpModal'));
    
    // Close modals on overlay click
    DOM.onAll('.overlay', 'click', function(e) {
        if (e.target === this) {
            Modal.close();
        }
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            Modal.close();
        }
    });
}

/**
 * Initialize index (landing) page
 */
function initIndexPage() {
    // Animate elements on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.card, .feature-icon');
        
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight - 100;
            
            if (isVisible && !el.classList.contains('is-visible')) {
                el.classList.add('is-visible', 'slide-up');
            }
        });
    };
    
    // Throttled scroll handler
    window.addEventListener('scroll', throttle(animateOnScroll, 100));
    animateOnScroll(); // Initial check
}

/**
 * Initialize search page
 */
function initSearchPage() {
    // State
    let currentFilter = 'all';
    let currentSort = 'relevance';
    let searchQuery = '';
    let results = [];
    
    // Elements
    const searchInput = DOM.$('#searchInput');
    const clearBtn = DOM.$('#clearSearch');
    const resultsContainer = DOM.$('#resultsList');
    const resultsCount = DOM.$('#resultsCount');
    const loadingState = DOM.$('#loadingState');
    const emptyState = DOM.$('#emptyState');
    const locationBtn = DOM.$('#locationBtn');
    const locationText = DOM.$('#locationText');
    
    // Get initial filter from URL
    const urlParams = getUrlParams();
    const specialtyParam = urlParams.get('specialty');
    if (specialtyParam) {
        currentFilter = specialtyParam;
        // Update active chip
        DOM.$$('.chip[data-filter]').forEach(chip => {
            chip.classList.toggle('chip--active', chip.dataset.filter === specialtyParam);
            chip.setAttribute('aria-selected', chip.dataset.filter === specialtyParam);
        });
    }
    
    /**
     * Load and display results
     */
    async function loadResults() {
        DOM.show(loadingState);
        DOM.hide(resultsContainer);
        DOM.hide(emptyState);
        
        try {
            results = await ApiService.searchDoctors({
                specialty: currentFilter,
                query: searchQuery,
                sort: currentSort
            });
            
            renderResults(results);
            
        } catch (error) {
            console.error('Error loading results:', error);
            Toast.error('Erreur lors du chargement');
        } finally {
            DOM.hide(loadingState);
        }
    }
    
    /**
     * Render search results
     * @param {Array} doctors - List of doctors
     */
    function renderResults(doctors) {
        if (doctors.length === 0) {
            DOM.hide(resultsContainer);
            DOM.show(emptyState);
            resultsCount.textContent = '0';
            return;
        }
        
        DOM.show(resultsContainer);
        DOM.hide(emptyState);
        resultsCount.textContent = doctors.length;
        
        resultsContainer.innerHTML = doctors.map(doctor => {
            const nextSlotHtml = doctor.nextSlot ? `
                <span class="provider-card__next-slot">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    Dispo ${doctor.nextSlot}
                </span>
            ` : '';
            
            const hospitalName = doctor.hospital ? doctor.hospital.shortName || doctor.hospital.name : '';
            const avatarClass = doctor.gender === 'female' ? 'provider-card__avatar provider-card__avatar--female' : 'provider-card__avatar';
            
            const ratingHtml = doctor.rating ? `
                <span class="provider-card__rating">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--color-warning)" stroke="var(--color-warning)" stroke-width="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                    ${doctor.rating}
                </span>
            ` : '';
            
            return `
                <article class="provider-card" data-id="${doctor.id}" tabindex="0" role="button" aria-label="Voir ${doctor.fullName}">
                    <div class="${avatarClass}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                            <path d="M18 20a6 6 0 0 0-12 0"/>
                            <circle cx="12" cy="10" r="4"/>
                        </svg>
                    </div>
                    <div class="provider-card__content">
                        <h3 class="provider-card__name">${doctor.fullName}</h3>
                        <p class="provider-card__specialty">${doctor.specialty}</p>
                        <p class="provider-card__location">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path d="M12 6v4"/>
                                <path d="M14 14h-4"/>
                                <path d="M14 18h-4"/>
                                <path d="M14 8h-4"/>
                                <path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h2"/>
                                <path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18"/>
                            </svg>
                            ${hospitalName} • ${doctor.distance} km
                        </p>
                        <div class="provider-card__availability">
                            ${doctor.available ? '<span class="badge badge--success">Disponible</span>' : '<span class="badge badge--warning">Indisponible</span>'}
                            ${ratingHtml}
                            ${nextSlotHtml}
                        </div>
                    </div>
                </article>
            `;
        }).join('');
        
        // Add click handlers to cards
        DOM.onAll('.provider-card', 'click', handleDoctorClick);
        DOM.onAll('.provider-card', 'keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleDoctorClick.call(this, e);
            }
        });
    }
    
    /**
     * Handle doctor card click
     */
    function handleDoctorClick(e) {
        const doctorId = this.dataset.id;
        if (doctorId) {
            window.location.href = `doctor.html?id=${doctorId}`;
        }
    }
    
    // Search input handler
    if (searchInput) {
        const debouncedSearch = debounce((value) => {
            searchQuery = value;
            loadResults();
        }, 400);
        
        searchInput.addEventListener('input', (e) => {
            const value = e.target.value.trim();
            
            // Show/hide clear button
            DOM.toggleClass(clearBtn, 'is-visible', value.length > 0);
            
            debouncedSearch(value);
        });
    }
    
    // Clear button handler
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            searchQuery = '';
            DOM.hide(clearBtn);
            loadResults();
            searchInput.focus();
        });
    }
    
    // Filter chips handler
    DOM.onAll('.chip[data-filter]', 'click', function() {
        // Update active state
        DOM.$$('.chip[data-filter]').forEach(chip => {
            chip.classList.remove('chip--active');
            chip.setAttribute('aria-selected', 'false');
        });
        this.classList.add('chip--active');
        this.setAttribute('aria-selected', 'true');
        
        // Update filter and reload
        currentFilter = this.dataset.filter;
        setUrlParam('specialty', currentFilter);
        loadResults();
    });
    
    // Sort button handler
    DOM.on('#sortBtn', 'click', () => Modal.open('sortModal'));
    DOM.on('#closeSortModal', 'click', () => Modal.close('sortModal'));
    
    // Sort options handler
    DOM.onAll('.sort-option', 'click', function() {
        // Update active state
        DOM.$$('.sort-option').forEach(opt => {
            opt.classList.remove('active');
            opt.setAttribute('aria-selected', 'false');
        });
        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');
        
        // Update sort and reload
        currentSort = this.dataset.sort;
        Modal.close('sortModal');
        loadResults();
    });
    
    // Reset filters button
    DOM.on('#resetFiltersBtn', 'click', () => {
        // Reset all filters
        searchInput.value = '';
        searchQuery = '';
        currentFilter = 'all';
        currentSort = 'relevance';
        
        // Update UI
        DOM.$$('.chip[data-filter]').forEach(chip => {
            chip.classList.toggle('chip--active', chip.dataset.filter === 'all');
        });
        DOM.$$('.sort-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.sort === 'relevance');
        });
        DOM.hide(clearBtn);
        
        loadResults();
    });
    
    // Location button handler
    if (locationBtn) {
        locationBtn.addEventListener('click', async () => {
            locationText.textContent = 'Recherche en cours...';
            locationBtn.disabled = true;
            
            try {
                const position = await LocationService.getCurrentPosition();
                locationText.textContent = 'Position trouvée !';
                
                Toast.success('Position mise à jour');
                
                // Reload with location-based sorting
                currentSort = 'distance';
                loadResults();
                
            } catch (error) {
                console.error('Location error:', error);
                locationText.textContent = error.message;
                Toast.warning(error.message);
            } finally {
                locationBtn.disabled = false;
                setTimeout(() => {
                    locationText.textContent = 'Utiliser ma position actuelle';
                }, 2000);
            }
        });
    }
    
    // Initial load
    loadResults();
}

/**
 * Service Worker Registration (for offline support)
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when service worker is implemented
        // navigator.serviceWorker.register('/sw.js');
    });
}

/**
 * Network status handling
 */
window.addEventListener('online', () => {
    Toast.success('Connexion rétablie');
});

window.addEventListener('offline', () => {
    Toast.warning('Vous êtes hors ligne');
});

/**
 * Handle back button for modals
 */
window.addEventListener('popstate', () => {
    if (Modal.activeModal) {
        Modal.close();
    }
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getCurrentPage, initSearchPage };
}
