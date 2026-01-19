/**
 * ============================================
 * DOCSEN ONLINE - Utility Functions
 * Common helper functions used across the app
 * ============================================
 */

'use strict';

/**
 * DOM Utilities
 */
const DOM = {
    /**
     * Shorthand for querySelector
     * @param {string} selector - CSS selector
     * @param {Element} parent - Parent element (defaults to document)
     * @returns {Element|null}
     */
    $(selector, parent = document) {
        return parent.querySelector(selector);
    },

    /**
     * Shorthand for querySelectorAll
     * @param {string} selector - CSS selector
     * @param {Element} parent - Parent element (defaults to document)
     * @returns {NodeList}
     */
    $$(selector, parent = document) {
        return parent.querySelectorAll(selector);
    },

    /**
     * Add event listener with delegation support
     * @param {Element|string} target - Element or selector
     * @param {string} event - Event type
     * @param {Function} callback - Event handler
     * @param {Object} options - Event options
     */
    on(target, event, callback, options = {}) {
        const element = typeof target === 'string' ? this.$(target) : target;
        if (element) {
            element.addEventListener(event, callback, options);
        }
    },

    /**
     * Add event listener to multiple elements
     * @param {string} selector - CSS selector
     * @param {string} event - Event type
     * @param {Function} callback - Event handler
     */
    onAll(selector, event, callback) {
        this.$$(selector).forEach(el => {
            el.addEventListener(event, callback);
        });
    },

    /**
     * Toggle class on element
     * @param {Element} element - Target element
     * @param {string} className - Class to toggle
     * @param {boolean} force - Force add/remove
     */
    toggleClass(element, className, force) {
        if (element) {
            element.classList.toggle(className, force);
        }
    },

    /**
     * Show element
     * @param {Element} element - Target element
     */
    show(element) {
        if (element) {
            element.classList.remove('hidden');
        }
    },

    /**
     * Hide element
     * @param {Element} element - Target element
     */
    hide(element) {
        if (element) {
            element.classList.add('hidden');
        }
    },

    /**
     * Check if element is visible
     * @param {Element} element - Target element
     * @returns {boolean}
     */
    isVisible(element) {
        return element && !element.classList.contains('hidden');
    },

    /**
     * Create element with attributes
     * @param {string} tag - HTML tag
     * @param {Object} attrs - Attributes
     * @param {string} content - Inner HTML
     * @returns {Element}
     */
    createElement(tag, attrs = {}, content = '') {
        const el = document.createElement(tag);
        Object.entries(attrs).forEach(([key, value]) => {
            if (key === 'className') {
                el.className = value;
            } else if (key === 'dataset') {
                Object.entries(value).forEach(([dataKey, dataValue]) => {
                    el.dataset[dataKey] = dataValue;
                });
            } else {
                el.setAttribute(key, value);
            }
        });
        if (content) {
            el.innerHTML = content;
        }
        return el;
    }
};

/**
 * Storage Utilities (localStorage wrapper)
 */
const Storage = {
    /**
     * Get item from localStorage
     * @param {string} key - Storage key
     * @param {*} defaultValue - Default value if not found
     * @returns {*}
     */
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(`docsen_${key}`);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.warn('Storage.get error:', e);
            return defaultValue;
        }
    },

    /**
     * Set item in localStorage
     * @param {string} key - Storage key
     * @param {*} value - Value to store
     */
    set(key, value) {
        try {
            localStorage.setItem(`docsen_${key}`, JSON.stringify(value));
        } catch (e) {
            console.warn('Storage.set error:', e);
        }
    },

    /**
     * Remove item from localStorage
     * @param {string} key - Storage key
     */
    remove(key) {
        try {
            localStorage.removeItem(`docsen_${key}`);
        } catch (e) {
            console.warn('Storage.remove error:', e);
        }
    },

    /**
     * Clear all Docsen items from localStorage
     */
    clear() {
        try {
            Object.keys(localStorage)
                .filter(key => key.startsWith('docsen_'))
                .forEach(key => localStorage.removeItem(key));
        } catch (e) {
            console.warn('Storage.clear error:', e);
        }
    }
};

/**
 * Format Utilities
 */
const Format = {
    /**
     * Format phone number for display
     * @param {string} phone - Raw phone number
     * @returns {string}
     */
    phone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length === 9) {
            return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5, 7)} ${cleaned.slice(7)}`;
        }
        return phone;
    },

    /**
     * Mask phone number for privacy
     * @param {string} phone - Raw phone number
     * @returns {string}
     */
    maskPhone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length >= 9) {
            return `+221 ${cleaned.slice(0, 2)} *** ** ${cleaned.slice(-2)}`;
        }
        return '+221 ** *** ** **';
    },

    /**
     * Format date in French locale
     * @param {Date} date - Date object
     * @param {Object} options - Intl.DateTimeFormat options
     * @returns {string}
     */
    date(date, options = {}) {
        const defaultOptions = {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        };
        return new Intl.DateTimeFormat('fr-FR', { ...defaultOptions, ...options }).format(date);
    },

    /**
     * Format time
     * @param {string} time - Time string (HH:MM)
     * @returns {string}
     */
    time(time) {
        const [hours, minutes] = time.split(':');
        return `${hours}h${minutes !== '00' ? minutes : ''}`;
    },

    /**
     * Capitalize first letter
     * @param {string} str - Input string
     * @returns {string}
     */
    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }
};

/**
 * Validation Utilities
 */
const Validate = {
    /**
     * Validate Senegalese phone number
     * @param {string} phone - Phone number
     * @returns {boolean}
     */
    phone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        // Senegalese phone numbers: 9 digits starting with 7 (mobile) or 3 (landline)
        return /^[73]\d{8}$/.test(cleaned);
    },

    /**
     * Validate OTP code
     * @param {string} code - OTP code
     * @returns {boolean}
     */
    otp(code) {
        return /^\d{6}$/.test(code);
    },

    /**
     * Validate name (at least 2 characters, letters only)
     * @param {string} name - Name
     * @returns {boolean}
     */
    name(name) {
        return /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/.test(name.trim());
    },

    /**
     * Check if form is valid
     * @param {HTMLFormElement} form - Form element
     * @returns {boolean}
     */
    form(form) {
        return form.checkValidity();
    }
};

/**
 * Toast Notification System
 */
const Toast = {
    container: null,

    /**
     * Initialize toast container
     */
    init() {
        this.container = DOM.$('#toastContainer');
        if (!this.container) {
            this.container = DOM.createElement('div', {
                id: 'toastContainer',
                className: 'toast-container',
                'aria-live': 'polite'
            });
            document.body.appendChild(this.container);
        }
    },

    /**
     * Show toast notification
     * @param {string} message - Toast message
     * @param {string} type - Toast type (success, error, warning, info)
     * @param {number} duration - Display duration in ms
     */
    show(message, type = 'info', duration = 4000) {
        if (!this.container) this.init();

        const icons = {
            success: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
            error: '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
            warning: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
            info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>'
        };

        const toast = DOM.createElement('div', {
            className: `toast toast--${type}`,
            role: 'alert'
        }, `
            <svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                ${icons[type] || icons.info}
            </svg>
            <span class="toast__message">${message}</span>
            <button type="button" class="toast__close" aria-label="Fermer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        `);

        // Close button handler
        toast.querySelector('.toast__close').addEventListener('click', () => {
            this.remove(toast);
        });

        this.container.appendChild(toast);

        // Auto remove
        if (duration > 0) {
            setTimeout(() => this.remove(toast), duration);
        }

        return toast;
    },

    /**
     * Remove toast
     * @param {Element} toast - Toast element
     */
    remove(toast) {
        if (toast && toast.parentNode) {
            toast.style.animation = 'fadeOut 0.2s ease-out forwards';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 200);
        }
    },

    /**
     * Shorthand methods
     */
    success(message, duration) {
        return this.show(message, 'success', duration);
    },

    error(message, duration) {
        return this.show(message, 'error', duration);
    },

    warning(message, duration) {
        return this.show(message, 'warning', duration);
    },

    info(message, duration) {
        return this.show(message, 'info', duration);
    }
};

/**
 * Modal Manager
 */
const Modal = {
    activeModal: null,

    /**
     * Open modal
     * @param {string} modalId - Modal element ID
     */
    open(modalId) {
        const modal = DOM.$(`#${modalId}`);
        if (modal) {
            this.activeModal = modal;
            modal.classList.add('is-active');
            document.body.style.overflow = 'hidden';
            
            // Focus trap
            const focusableElements = modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            if (focusableElements.length > 0) {
                focusableElements[0].focus();
            }

            // Close on escape
            document.addEventListener('keydown', this.handleEscape);
        }
    },

    /**
     * Close modal
     * @param {string} modalId - Modal element ID (optional, closes active modal)
     */
    close(modalId) {
        const modal = modalId ? DOM.$(`#${modalId}`) : this.activeModal;
        if (modal) {
            modal.classList.remove('is-active');
            document.body.style.overflow = '';
            this.activeModal = null;
            document.removeEventListener('keydown', this.handleEscape);
        }
    },

    /**
     * Handle escape key
     * @param {KeyboardEvent} e - Keyboard event
     */
    handleEscape(e) {
        if (e.key === 'Escape') {
            Modal.close();
        }
    },

    /**
     * Initialize modal close buttons
     */
    init() {
        // Close on backdrop click
        DOM.onAll('.overlay', 'click', (e) => {
            if (e.target.classList.contains('overlay')) {
                this.close();
            }
        });
    }
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function}
 */
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in ms
 * @returns {Function}
 */
function throttle(func, limit = 100) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Generate unique ID
 * @returns {string}
 */
function generateId() {
    return `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get URL parameters
 * @returns {URLSearchParams}
 */
function getUrlParams() {
    return new URLSearchParams(window.location.search);
}

/**
 * Set URL parameter
 * @param {string} key - Parameter key
 * @param {string} value - Parameter value
 */
function setUrlParam(key, value) {
    const url = new URL(window.location);
    url.searchParams.set(key, value);
    window.history.replaceState({}, '', url);
}

/**
 * Smooth scroll to element
 * @param {string|Element} target - Target element or selector
 * @param {number} offset - Offset from top
 */
function scrollTo(target, offset = 0) {
    const element = typeof target === 'string' ? DOM.$(target) : target;
    if (element) {
        const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    }
}

/**
 * Check if device is mobile
 * @returns {boolean}
 */
function isMobile() {
    return window.matchMedia('(max-width: 767px)').matches;
}

/**
 * Check if device supports touch
 * @returns {boolean}
 */
function isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

// Export utilities (for module usage)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        DOM, Storage, Format, Validate, Toast, Modal,
        debounce, throttle, generateId, getUrlParams, setUrlParam,
        scrollTo, isMobile, isTouchDevice
    };
}
