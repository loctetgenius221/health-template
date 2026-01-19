/**
 * ============================================
 * DOCSEN ONLINE - Authentication Module
 * Login and Registration flow
 * Doctor appointment booking system
 * ============================================
 */

'use strict';

/**
 * Authentication State
 */
const AuthState = {
    currentSection: 'login', // 'login' or 'register'
    isAuthenticated: false,
    user: null
};

/**
 * Initialize authentication page
 */
function initAuthPage() {
    // Bind tab navigation
    bindTabNavigation();
    
    // Bind form events
    bindLoginForm();
    bindRegisterForm();
    
    // Bind password toggles
    bindPasswordToggles();
    
    // Navigation links
    DOM.on('#goToRegisterLink', 'click', () => switchSection('register'));
    DOM.on('#goToLoginLink', 'click', () => switchSection('login'));
    DOM.on('#guestContinueBtn', 'click', handleGuestContinue);
    DOM.on('#addToCalendarBtn', 'click', handleAddToCalendar);
    DOM.on('#shareAppointmentBtn', 'click', handleShareAppointment);
    DOM.on('#forgotPasswordLink', 'click', handleForgotPassword);
    
    // Check if user is returning
    checkExistingUser();
    
    // Load appointment data if available
    loadAppointmentData();
    
    // Check URL for section parameter
    checkUrlSection();
}

/**
 * Check URL for section and redirect parameters
 */
function checkUrlSection() {
    const urlParams = new URLSearchParams(window.location.search);
    const section = urlParams.get('section');
    const redirect = urlParams.get('redirect');
    const action = urlParams.get('action');
    
    // Store redirect info for after auth
    if (redirect) {
        AuthState.redirectTo = redirect;
        AuthState.redirectAction = action;
    }
    
    // Switch to appropriate section
    if (section === 'register' || section === 'login') {
        switchSection(section);
    }
    
    // Show booking notice if coming from booking flow
    if (action === 'booking') {
        showBookingNotice();
    }
}

/**
 * Show booking notice banner
 */
function showBookingNotice() {
    const pendingBooking = Storage.get('pending_booking');
    const doctor = Storage.get('current_doctor');
    
    if (!pendingBooking || !doctor) return;
    
    // Create booking notice if it doesn't exist
    let noticeEl = DOM.$('#bookingNotice');
    if (!noticeEl) {
        const date = new Date(pendingBooking.date);
        const html = `
            <div id="bookingNotice" class="booking-notice-banner">
                <div class="booking-notice-banner__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                </div>
                <div class="booking-notice-banner__content">
                    <p class="booking-notice-banner__title">Votre réservation</p>
                    <p class="booking-notice-banner__text">${doctor.fullName} - ${Format.date(date)} à ${pendingBooking.time}</p>
                </div>
            </div>
        `;
        
        // Insert at top of auth card
        const authCard = DOM.$('.auth-layout__card');
        if (authCard) {
            authCard.insertAdjacentHTML('afterbegin', html);
        }
    }
}

/**
 * Check for existing user session
 */
function checkExistingUser() {
    const user = Storage.get('user');
    if (user) {
        AuthState.user = user;
        AuthState.isAuthenticated = true;
        
        // If there's a pending booking, complete it
        const pendingBooking = Storage.get('pending_booking');
        if (pendingBooking) {
            completeBooking();
        }
    }
}

/**
 * Load appointment data from storage
 */
function loadAppointmentData() {
    const pendingBooking = Storage.get('pending_booking');
    const doctor = Storage.get('current_doctor');
    
    if (pendingBooking && doctor) {
        const date = new Date(pendingBooking.date);
        
        // Update success state elements if they exist
        const dateTimeEl = DOM.$('#successDateTime');
        const doctorEl = DOM.$('#successDoctor');
        const hospitalEl = DOM.$('#successHospital');
        const addressEl = DOM.$('#successAddress');
        
        if (dateTimeEl) {
            dateTimeEl.textContent = `${Format.date(date)} à ${pendingBooking.time}`;
        }
        if (doctorEl) {
            doctorEl.textContent = doctor.fullName;
        }
        if (hospitalEl && doctor.hospital) {
            hospitalEl.textContent = doctor.hospital.name;
        }
        if (addressEl && doctor.hospital) {
            addressEl.textContent = doctor.hospital.address;
        }
    }
}

/**
 * Bind tab navigation buttons
 */
function bindTabNavigation() {
    const loginTabBtn = DOM.$('#loginTabBtn');
    const registerTabBtn = DOM.$('#registerTabBtn');
    
    if (loginTabBtn) {
        loginTabBtn.addEventListener('click', () => switchSection('login'));
    }
    
    if (registerTabBtn) {
        registerTabBtn.addEventListener('click', () => switchSection('register'));
    }
}

/**
 * Switch between login and register sections
 * @param {string} section - 'login' or 'register'
 */
function switchSection(section) {
    AuthState.currentSection = section;
    
    const loginSection = DOM.$('#loginSection');
    const registerSection = DOM.$('#registerSection');
    const loginTabBtn = DOM.$('#loginTabBtn');
    const registerTabBtn = DOM.$('#registerTabBtn');
    
    // Update sections visibility
    if (section === 'login') {
        DOM.show(loginSection);
        DOM.hide(registerSection);
        loginSection.classList.add('slide-up');
        
        // Update page title
        document.title = 'Connexion - Docsen Online';
    } else {
        DOM.hide(loginSection);
        DOM.show(registerSection);
        registerSection.classList.add('slide-up');
        
        // Update page title
        document.title = 'Inscription - Docsen Online';
    }
    
    // Update tab buttons
    if (loginTabBtn && registerTabBtn) {
        loginTabBtn.classList.toggle('auth-tabs__btn--active', section === 'login');
        registerTabBtn.classList.toggle('auth-tabs__btn--active', section === 'register');
    }
    
    // Focus first input
    setTimeout(() => {
        const sectionEl = section === 'login' ? loginSection : registerSection;
        const firstInput = sectionEl?.querySelector('input:not([disabled])');
        if (firstInput) firstInput.focus();
    }, 100);
}

/**
 * Bind password visibility toggles
 */
function bindPasswordToggles() {
    const toggleButtons = DOM.$$('.password-input__toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const inputId = button.dataset.toggle;
            const input = DOM.$(`#${inputId}`);
            const eyeIcon = button.querySelector('.icon-eye');
            const eyeOffIcon = button.querySelector('.icon-eye-off');
            
            if (input) {
                const isPassword = input.type === 'password';
                input.type = isPassword ? 'text' : 'password';
                
                // Toggle icons
                if (eyeIcon && eyeOffIcon) {
                    eyeIcon.classList.toggle('hidden', !isPassword);
                    eyeOffIcon.classList.toggle('hidden', isPassword);
                }
                
                // Update aria-label
                button.setAttribute('aria-label', 
                    isPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'
                );
            }
        });
    });
}

/**
 * Format phone input helper
 * @param {HTMLInputElement} input 
 */
function setupPhoneInput(input) {
    if (!input) return;
    
    input.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        // Format as: XX XXX XX XX
        if (value.length > 2) {
            value = value.slice(0, 2) + ' ' + value.slice(2);
        }
        if (value.length > 6) {
            value = value.slice(0, 6) + ' ' + value.slice(6);
        }
        if (value.length > 9) {
            value = value.slice(0, 9) + ' ' + value.slice(9);
        }
        
        e.target.value = value.slice(0, 12);
    });
}

/**
 * Bind login form events
 */
function bindLoginForm() {
    const form = DOM.$('#loginForm');
    const phoneInput = DOM.$('#loginPhone');
    const passwordInput = DOM.$('#loginPassword');
    const submitBtn = DOM.$('#loginBtn');
    const phoneErrorEl = DOM.$('#loginPhoneError');
    const passwordErrorEl = DOM.$('#loginPasswordError');
    const loginErrorEl = DOM.$('#loginError');
    
    if (!form || !phoneInput) return;
    
    // Setup phone formatting
    setupPhoneInput(phoneInput);
    
    // Clear errors on input
    phoneInput.addEventListener('input', () => {
        DOM.hide(phoneErrorEl);
        DOM.hide(loginErrorEl);
        phoneInput.classList.remove('form-input--error');
    });
    
    passwordInput?.addEventListener('input', () => {
        DOM.hide(passwordErrorEl);
        DOM.hide(loginErrorEl);
        passwordInput.classList.remove('form-input--error');
    });
    
    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const phone = phoneInput.value.replace(/\D/g, '');
        const password = passwordInput?.value;
        
        // Validate phone
        if (!Validate.phone(phone)) {
            DOM.show(phoneErrorEl);
            phoneInput.classList.add('form-input--error', 'animate-shake');
            setTimeout(() => phoneInput.classList.remove('animate-shake'), 500);
            return;
        }
        
        // Validate password
        if (!password || password.length < 1) {
            DOM.show(passwordErrorEl);
            passwordInput.classList.add('form-input--error', 'animate-shake');
            setTimeout(() => passwordInput.classList.remove('animate-shake'), 500);
            return;
        }
        
        try {
            // Show loading state
            submitBtn.classList.add('btn--loading');
            submitBtn.disabled = true;
            
            // Attempt login
            const result = await ApiService.login(phone, password);
            
            if (result.success) {
                AuthState.isAuthenticated = true;
                AuthState.user = result.user;
                
                Toast.success('Connexion réussie !');
                
                // Handle redirect after auth
                handlePostAuthRedirect();
            } else {
                DOM.show(loginErrorEl);
                phoneInput.classList.add('form-input--error');
                passwordInput.classList.add('form-input--error');
            }
            
        } catch (error) {
            console.error('Login error:', error);
            DOM.show(loginErrorEl);
            Toast.error('Erreur de connexion');
        } finally {
            submitBtn.classList.remove('btn--loading');
            submitBtn.disabled = false;
        }
    });
}

/**
 * Bind register form events
 */
function bindRegisterForm() {
    const form = DOM.$('#registerForm');
    const firstNameInput = DOM.$('#registerFirstName');
    const lastNameInput = DOM.$('#registerLastName');
    const phoneInput = DOM.$('#registerPhone');
    const locationInput = DOM.$('#registerLocation');
    const passwordInput = DOM.$('#registerPassword');
    const passwordConfirmInput = DOM.$('#registerPasswordConfirm');
    const submitBtn = DOM.$('#registerBtn');
    
    const phoneErrorEl = DOM.$('#registerPhoneError');
    const passwordErrorEl = DOM.$('#registerPasswordError');
    const passwordConfirmErrorEl = DOM.$('#registerPasswordConfirmError');
    const registerErrorEl = DOM.$('#registerError');
    
    if (!form) return;
    
    // Setup phone formatting
    setupPhoneInput(phoneInput);
    
    // Clear errors on input
    const clearErrors = () => {
        DOM.hide(registerErrorEl);
    };
    
    [firstNameInput, lastNameInput, phoneInput, passwordInput, passwordConfirmInput].forEach(input => {
        if (input) {
            input.addEventListener('input', () => {
                input.classList.remove('form-input--error');
                clearErrors();
            });
        }
    });
    
    phoneInput?.addEventListener('input', () => DOM.hide(phoneErrorEl));
    passwordInput?.addEventListener('input', () => DOM.hide(passwordErrorEl));
    passwordConfirmInput?.addEventListener('input', () => DOM.hide(passwordConfirmErrorEl));
    
    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const firstName = firstNameInput?.value.trim();
        const lastName = lastNameInput?.value.trim();
        const phone = phoneInput?.value.replace(/\D/g, '');
        const location = locationInput?.value.trim();
        const password = passwordInput?.value;
        const passwordConfirm = passwordConfirmInput?.value;
        
        // Validate first name
        if (!Validate.name(firstName)) {
            firstNameInput.classList.add('form-input--error', 'animate-shake');
            setTimeout(() => firstNameInput.classList.remove('animate-shake'), 500);
            Toast.warning('Veuillez entrer un prénom valide');
            return;
        }
        
        // Validate last name
        if (!Validate.name(lastName)) {
            lastNameInput.classList.add('form-input--error', 'animate-shake');
            setTimeout(() => lastNameInput.classList.remove('animate-shake'), 500);
            Toast.warning('Veuillez entrer un nom valide');
            return;
        }
        
        // Validate phone
        if (!Validate.phone(phone)) {
            DOM.show(phoneErrorEl);
            phoneInput.classList.add('form-input--error', 'animate-shake');
            setTimeout(() => phoneInput.classList.remove('animate-shake'), 500);
            return;
        }
        
        // Validate password
        if (!password || password.length < 6) {
            DOM.show(passwordErrorEl);
            passwordInput.classList.add('form-input--error', 'animate-shake');
            setTimeout(() => passwordInput.classList.remove('animate-shake'), 500);
            return;
        }
        
        // Validate password confirmation
        if (password !== passwordConfirm) {
            DOM.show(passwordConfirmErrorEl);
            passwordConfirmInput.classList.add('form-input--error', 'animate-shake');
            setTimeout(() => passwordConfirmInput.classList.remove('animate-shake'), 500);
            return;
        }
        
        try {
            submitBtn.classList.add('btn--loading');
            submitBtn.disabled = true;
            
            // Register user
            const result = await ApiService.register({
                firstName: Format.capitalize(firstName),
                lastName: Format.capitalize(lastName),
                phone,
                location,
                password
            });
            
            if (result.success) {
                AuthState.isAuthenticated = true;
                AuthState.user = result.user;
                
                Toast.success('Compte créé avec succès !');
                
                // Handle redirect after auth
                handlePostAuthRedirect();
            } else {
                DOM.show(registerErrorEl);
                if (result.error === 'phone_exists') {
                    registerErrorEl.querySelector('span').textContent = 'Ce numéro est déjà utilisé';
                }
            }
            
        } catch (error) {
            console.error('Registration error:', error);
            Toast.error('Erreur lors de l\'inscription');
        } finally {
            submitBtn.classList.remove('btn--loading');
            submitBtn.disabled = false;
        }
    });
}

/**
 * Handle forgot password
 */
function handleForgotPassword(e) {
    e.preventDefault();
    Toast.info('Fonctionnalité bientôt disponible');
}

/**
 * Handle redirect after successful authentication
 */
async function handlePostAuthRedirect() {
    const pendingBooking = Storage.get('pending_booking');
    
    // If coming from booking flow, complete it or redirect back
    if (pendingBooking && AuthState.redirectAction === 'booking') {
        const doctor = Storage.get('current_doctor');
        
        if (doctor) {
            // Option 1: Complete booking directly here
            // await completeBooking();
            
            // Option 2: Redirect back to doctor page with confirmation
            // This gives user a chance to review before final confirmation
            const doctorId = pendingBooking.doctorId || doctor.id;
            setTimeout(() => {
                window.location.href = `doctor.html?id=${doctorId}&confirm=true`;
            }, 800);
            return;
        }
    }
    
    // Default: Check for any pending booking
    if (pendingBooking) {
        await completeBooking();
        return;
    }
    
    // No booking - redirect to home
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 800);
}

/**
 * Complete the booking process
 */
async function completeBooking() {
    const pendingBooking = Storage.get('pending_booking');
    const doctor = Storage.get('current_doctor');
    const user = AuthState.user || Storage.get('user');
    
    if (!pendingBooking || !doctor) {
        Toast.error('Données de réservation manquantes');
        return;
    }
    
    try {
        // Book appointment
        const result = await ApiService.bookAppointment({
            doctorId: doctor.id,
            doctorName: doctor.fullName,
            doctorSpecialty: doctor.specialty,
            hospitalId: doctor.hospital?.id,
            hospitalName: doctor.hospital?.name,
            hospitalAddress: doctor.hospital?.address,
            date: pendingBooking.date,
            time: pendingBooking.time,
            userId: user?.id,
            userName: user ? `${user.firstName} ${user.lastName}` : 'Invité',
            userPhone: user?.phone
        });
        
        if (result.success) {
            // Clear pending booking
            Storage.remove('pending_booking');
            
            // Update success state with new elements
            const date = new Date(pendingBooking.date);
            
            // Reference number
            const referenceEl = DOM.$('#successReference');
            if (referenceEl && result.appointment?.id) {
                referenceEl.textContent = result.appointment.id.toUpperCase();
            }
            
            // Date and time (separated)
            const timeEl = DOM.$('#successTime');
            const dateEl = DOM.$('#successDate');
            if (timeEl) {
                timeEl.textContent = pendingBooking.time;
            }
            if (dateEl) {
                dateEl.textContent = Format.date(date);
            }
            
            // Doctor info
            const doctorEl = DOM.$('#successDoctor');
            const specialtyEl = DOM.$('#successSpecialty');
            if (doctorEl) {
                doctorEl.textContent = doctor.fullName;
            }
            if (specialtyEl) {
                specialtyEl.textContent = doctor.specialty;
            }
            
            // Location info
            const hospitalEl = DOM.$('#successHospital');
            const addressEl = DOM.$('#successAddress');
            if (hospitalEl && doctor.hospital) {
                hospitalEl.textContent = doctor.hospital.name;
            }
            if (addressEl && doctor.hospital) {
                addressEl.textContent = doctor.hospital.address;
            }
            
            // Show success state
            showSuccessState();
            
            Toast.success('Rendez-vous confirmé !');
        }
        
    } catch (error) {
        console.error('Error booking appointment:', error);
        Toast.error('Erreur lors de la réservation');
    }
}

/**
 * Show success state
 */
function showSuccessState() {
    // Hide all sections
    DOM.$$('[data-section]').forEach(el => DOM.hide(el));
    
    // Hide tabs
    const authTabs = DOM.$('.auth-tabs');
    if (authTabs) authTabs.style.display = 'none';
    
    // Show success
    const successEl = DOM.$('#successState');
    if (successEl) {
        DOM.show(successEl);
        successEl.classList.add('slide-up');
    }
    
    // Update page title
    document.title = 'Rendez-vous confirmé - Docsen Online';
}

/**
 * Handle guest continue (without account)
 */
function handleGuestContinue() {
    // Skip registration and complete booking
    completeBooking();
}

/**
 * Handle add to calendar
 */
function handleAddToCalendar() {
    const appointment = Storage.get('current_appointment');
    const doctor = Storage.get('current_doctor');
    
    if (!appointment || !doctor) {
        Toast.error('Données de rendez-vous non disponibles');
        return;
    }
    
    const date = new Date(appointment.date);
    const timeParts = appointment.time.replace('h', ':').split(':');
    date.setHours(parseInt(timeParts[0]), parseInt(timeParts[1] || 0), 0, 0);
    
    const endDate = new Date(date);
    endDate.setMinutes(endDate.getMinutes() + 30);
    
    // Format for ICS
    const formatDate = (d) => {
        return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    
    const hospitalName = doctor.hospital?.name || 'Hôpital';
    const hospitalAddress = doctor.hospital?.address || '';
    
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Docsen Online//FR
BEGIN:VEVENT
UID:${appointment.id}@docsen.online
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(date)}
DTEND:${formatDate(endDate)}
SUMMARY:RDV ${doctor.fullName} - ${doctor.specialty}
DESCRIPTION:Consultation avec ${doctor.fullName} (${doctor.specialty}) à ${hospitalName}
LOCATION:${hospitalAddress}
END:VEVENT
END:VCALENDAR`;
    
    // Download ICS file
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `docsen-rdv-${date.toISOString().split('T')[0]}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    Toast.success('Calendrier téléchargé !');
}

/**
 * Handle share appointment
 */
function handleShareAppointment() {
    const appointment = Storage.get('current_appointment');
    const doctor = Storage.get('current_doctor');
    
    if (!appointment || !doctor) {
        Toast.error('Données de rendez-vous non disponibles');
        return;
    }
    
    const date = new Date(appointment.date);
    const shareText = `Mon rendez-vous médical\n\n📅 ${Format.date(date)} à ${appointment.time}\n👨‍⚕️ ${doctor.fullName}\n🏥 ${doctor.hospital?.name || 'Hôpital'}\n📍 ${doctor.hospital?.address || ''}\n\nRéf: ${appointment.id}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Mon rendez-vous - Docsen Online',
            text: shareText
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareText)
            .then(() => Toast.success('Copié dans le presse-papier !'))
            .catch(() => Toast.error('Impossible de copier'));
    }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initAuthPage, AuthState };
}
