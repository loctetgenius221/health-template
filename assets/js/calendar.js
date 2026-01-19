/**
 * ============================================
 * DOCSEN ONLINE - Calendar Module
 * Interactive calendar and time slot picker
 * For doctor appointment booking
 * ============================================
 */

'use strict';

/**
 * French month names
 */
const MONTH_NAMES = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

/**
 * French day names (starting Monday)
 */
const DAY_NAMES = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

/**
 * Calendar Class
 * Manages date selection and time slot picking
 */
class Calendar {
    /**
     * Constructor
     * @param {Object} options - Configuration options
     */
    constructor(options = {}) {
        this.container = options.container || DOM.$('#appointmentCalendar');
        this.doctorId = options.doctorId || null;
        
        // Callbacks
        this.onDateSelect = options.onDateSelect || (() => {});
        this.onSlotSelect = options.onSlotSelect || (() => {});
        this.onBookingReady = options.onBookingReady || (() => {});
        
        // State
        this.currentDate = new Date();
        this.selectedDate = null;
        this.selectedSlot = null;
        this.timeSlots = [];
        this.isLoading = false;
        
        // Elements
        this.titleEl = DOM.$('#calendarTitle');
        this.daysContainer = DOM.$('#calendarDays');
        this.timeSlotsGrid = DOM.$('#timeSlotsGrid');
        this.selectedDateLabel = DOM.$('#selectedDateLabel');
        this.noSlotsMessage = DOM.$('#noSlotsMessage');
        this.bookBtn = DOM.$('#bookAppointmentBtn');
        
        // Initialize
        this.init();
    }
    
    /**
     * Initialize calendar
     */
    init() {
        this.bindEvents();
        this.render();
        this.checkPendingBooking();
    }
    
    /**
     * Check for pending booking and restore state
     */
    async checkPendingBooking() {
        const pending = BookingService.getPending();
        
        if (pending && pending.doctorId === this.doctorId) {
            // Restore date selection
            if (pending.date) {
                const date = new Date(pending.date);
                // Only restore if date is still valid (not in past)
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (date >= today) {
                    await this.selectDate(date, false); // Don't trigger callback
                    
                    // Restore time selection after slots are loaded
                    if (pending.time && this.timeSlots.length > 0) {
                        const slotExists = this.timeSlots.some(s => s.time === pending.time && s.available);
                        if (slotExists) {
                            this.selectSlot(pending.time, false);
                        }
                    }
                }
            }
        }
    }
    
    /**
     * Bind event listeners
     */
    bindEvents() {
        // Navigation buttons
        DOM.on('#prevMonth', 'click', () => this.prevMonth());
        DOM.on('#nextMonth', 'click', () => this.nextMonth());
        
        // Book appointment button
        DOM.on('#bookAppointmentBtn', 'click', () => this.handleBookingClick());
    }
    
    /**
     * Navigate to previous month
     */
    prevMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.render();
    }
    
    /**
     * Navigate to next month
     */
    nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.render();
    }
    
    /**
     * Render the calendar
     */
    render() {
        this.renderHeader();
        this.renderDays();
        this.updateNavigationState();
    }
    
    /**
     * Render calendar header (month/year)
     */
    renderHeader() {
        if (this.titleEl) {
            const month = MONTH_NAMES[this.currentDate.getMonth()];
            const year = this.currentDate.getFullYear();
            this.titleEl.textContent = `${month} ${year}`;
        }
    }
    
    /**
     * Render calendar days grid
     */
    renderDays() {
        if (!this.daysContainer) return;
        
        // Clear existing days (keep day names)
        const dayNames = this.daysContainer.querySelectorAll('.calendar__day-name');
        this.daysContainer.innerHTML = '';
        dayNames.forEach(el => this.daysContainer.appendChild(el));
        
        // Get first day of month
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        
        // Get day of week (0 = Sunday, adjust for Monday start)
        let startDay = firstDay.getDay();
        startDay = startDay === 0 ? 6 : startDay - 1;
        
        // Today for comparison
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        // Max bookable date (60 days from now)
        const maxDate = new Date();
        maxDate.setDate(maxDate.getDate() + 60);
        
        // Add empty cells for days before first of month
        for (let i = 0; i < startDay; i++) {
            const emptyCell = DOM.createElement('span', {
                className: 'calendar__day calendar__day--empty'
            });
            this.daysContainer.appendChild(emptyCell);
        }
        
        // Add days of month
        for (let day = 1; day <= lastDay.getDate(); day++) {
            const date = new Date(year, month, day);
            date.setHours(0, 0, 0, 0);
            
            const isToday = date.getTime() === today.getTime();
            const isPast = date < today;
            const isFuture = date > maxDate;
            const isDisabled = isPast || isFuture;
            const isSelected = this.selectedDate && 
                date.getTime() === this.selectedDate.getTime();
            
            let className = 'calendar__day';
            if (isToday) className += ' calendar__day--today';
            if (isDisabled) className += ' calendar__day--disabled';
            if (isSelected) className += ' calendar__day--selected';
            
            const dayCell = DOM.createElement('button', {
                className,
                'data-date': date.toISOString(),
                'aria-label': Format.date(date),
                type: 'button'
            }, day.toString());
            
            if (!isDisabled) {
                dayCell.addEventListener('click', () => this.selectDate(date, true));
            }
            
            this.daysContainer.appendChild(dayCell);
        }
    }
    
    /**
     * Update navigation button states
     */
    updateNavigationState() {
        const prevBtn = DOM.$('#prevMonth');
        const nextBtn = DOM.$('#nextMonth');
        
        const today = new Date();
        const currentMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        
        // Disable prev if current month is this month or earlier
        if (prevBtn) {
            prevBtn.disabled = currentMonth <= thisMonth;
        }
        
        // Disable next if more than 2 months ahead
        const maxMonth = new Date(today.getFullYear(), today.getMonth() + 2, 1);
        if (nextBtn) {
            nextBtn.disabled = currentMonth >= maxMonth;
        }
    }
    
    /**
     * Select a date
     * @param {Date} date - Selected date
     * @param {boolean} triggerCallback - Whether to trigger callback
     */
    async selectDate(date, triggerCallback = true) {
        // Update selected state
        this.selectedDate = date;
        this.selectedSlot = null;
        
        // Update BookingService (pass doctorId to ensure it's set)
        BookingService.setDate(date, this.doctorId);
        
        // Update UI
        this.daysContainer.querySelectorAll('.calendar__day').forEach(el => {
            el.classList.remove('calendar__day--selected');
            if (el.dataset.date) {
                const elDate = new Date(el.dataset.date);
                if (elDate.getTime() === date.getTime()) {
                    el.classList.add('calendar__day--selected');
                }
            }
        });
        
        // Update date label
        if (this.selectedDateLabel) {
            this.selectedDateLabel.textContent = Format.date(date);
        }
        
        // Load time slots
        await this.loadTimeSlots(date);
        
        // Update book button state
        this.updateBookButton();
        
        // Callback
        if (triggerCallback) {
            this.onDateSelect(date);
        }
    }
    
    /**
     * Load time slots for selected date
     * @param {Date} date - Selected date
     */
    async loadTimeSlots(date) {
        if (!this.timeSlotsGrid) return;
        
        this.isLoading = true;
        this.timeSlotsGrid.innerHTML = '<div class="spinner" style="margin: var(--space-4) auto;"></div>';
        DOM.hide(this.noSlotsMessage);
        
        try {
            // Fetch time slots from API
            // TODO: Replace with actual API call when available
            this.timeSlots = await ApiService.getTimeSlots(this.doctorId, date);
            this.renderTimeSlots();
        } catch (error) {
            console.error('Error loading time slots:', error);
            Toast.error('Erreur lors du chargement des créneaux');
            this.timeSlots = [];
            this.renderTimeSlots();
        } finally {
            this.isLoading = false;
        }
    }
    
    /**
     * Render time slots
     */
    renderTimeSlots() {
        if (!this.timeSlotsGrid) return;
        
        this.timeSlotsGrid.innerHTML = '';
        
        // Filter available slots
        const availableSlots = this.timeSlots.filter(slot => slot.available);
        
        if (availableSlots.length === 0) {
            DOM.hide(this.timeSlotsGrid);
            DOM.show(this.noSlotsMessage);
            return;
        }
        
        DOM.show(this.timeSlotsGrid);
        DOM.hide(this.noSlotsMessage);
        
        // Group slots by period (morning/afternoon)
        const morningSlots = this.timeSlots.filter(s => {
            const hour = parseInt(s.time.split('h')[0]);
            return hour < 12;
        });
        const afternoonSlots = this.timeSlots.filter(s => {
            const hour = parseInt(s.time.split('h')[0]);
            return hour >= 12;
        });
        
        // Render all slots
        this.timeSlots.forEach(slot => {
            const isSelected = this.selectedSlot === slot.time;
            
            let className = 'time-slot';
            if (!slot.available) className += ' time-slot--unavailable';
            if (isSelected) className += ' time-slot--selected';
            
            const slotEl = DOM.createElement('button', {
                className,
                'data-time': slot.time,
                type: 'button',
                disabled: !slot.available,
                'aria-label': `${slot.time}${slot.available ? '' : ' - Indisponible'}`,
                'aria-pressed': isSelected ? 'true' : 'false'
            }, slot.time);
            
            if (slot.available) {
                slotEl.addEventListener('click', () => this.selectSlot(slot.time, true));
            }
            
            this.timeSlotsGrid.appendChild(slotEl);
        });
    }
    
    /**
     * Select a time slot
     * @param {string} time - Selected time
     * @param {boolean} triggerCallback - Whether to trigger callback
     */
    selectSlot(time, triggerCallback = true) {
        this.selectedSlot = time;
        
        // Update BookingService (pass doctorId to ensure it's set)
        BookingService.setTime(time, this.doctorId);
        
        // Update UI with animation
        this.timeSlotsGrid.querySelectorAll('.time-slot').forEach(el => {
            const isSelected = el.dataset.time === time;
            el.classList.toggle('time-slot--selected', isSelected);
            el.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        });
        
        // Update book button
        this.updateBookButton();
        
        // Callback
        if (triggerCallback) {
            this.onSlotSelect(time);
        }
        
        // Notify that booking is ready
        if (BookingService.isComplete()) {
            this.onBookingReady(BookingService.getSummary());
        }
    }
    
    /**
     * Update book button state
     */
    updateBookButton() {
        if (this.bookBtn) {
            const isReady = BookingService.isComplete();
            this.bookBtn.disabled = !isReady;
            
            // Update button text based on state
            if (isReady) {
                this.bookBtn.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    Confirmer le rendez-vous
                `;
            }
        }
    }
    
    /**
     * Handle booking button click
     */
    handleBookingClick() {
        if (!BookingService.isComplete()) {
            Toast.warning('Veuillez sélectionner une date et un créneau');
            return;
        }
        
        // Get booking summary
        const summary = BookingService.getSummary();
        
        // Show confirmation modal
        showConfirmationModal(summary);
    }
    
    /**
     * Get selected appointment info
     * @returns {Object}
     */
    getSelection() {
        return {
            date: this.selectedDate,
            time: this.selectedSlot,
            formattedDate: this.selectedDate ? Format.date(this.selectedDate) : null,
            formattedTime: this.selectedSlot || null
        };
    }
    
    /**
     * Reset calendar state
     */
    reset() {
        this.selectedDate = null;
        this.selectedSlot = null;
        this.timeSlots = [];
        this.currentDate = new Date();
        
        BookingService.reset();
        
        this.render();
        
        if (this.timeSlotsGrid) {
            this.timeSlotsGrid.innerHTML = '';
        }
        if (this.selectedDateLabel) {
            this.selectedDateLabel.textContent = 'Sélectionnez une date';
        }
        DOM.hide(this.noSlotsMessage);
        this.updateBookButton();
    }
}

/**
 * Initialize doctor page with calendar
 */
function initDoctorPage() {
    // Get URL parameters
    const urlParams = getUrlParams();
    const doctorId = urlParams.get('id') || 'doc-001';
    const shouldConfirm = urlParams.get('confirm') === 'true';
    
    // Set doctorId synchronously BEFORE creating calendar
    BookingService.setDoctorId(doctorId);
    
    // Initialize BookingService (async - fetches doctor data)
    BookingService.init(doctorId).then(state => {
        console.log('BookingService initialized:', state);
        
        // If returning from auth with confirm flag, show confirmation modal
        if (shouldConfirm && BookingService.isComplete()) {
            setTimeout(() => {
                showConfirmationModal(BookingService.getSummary());
            }, 500);
        }
    });
    
    // Load doctor data
    loadDoctorData(doctorId);
    
    // Initialize calendar
    const calendar = new Calendar({
        doctorId,
        onDateSelect: (date) => {
            console.log('Date selected:', Format.date(date));
        },
        onSlotSelect: (time) => {
            console.log('Time slot selected:', time);
        },
        onBookingReady: (summary) => {
            console.log('Booking ready:', summary);
        }
    });
    
    // Confirmation modal handlers
    DOM.on('#closeConfirmModal', 'click', () => Modal.close('confirmModal'));
    
    // Handle proceed to auth/confirm button
    DOM.on('#proceedToAuth', 'click', handleProceedToConfirm);
    
    // Store calendar instance globally for access
    window.appointmentCalendar = calendar;
}

/**
 * Load doctor data
 * @param {string} doctorId - Doctor ID
 */
async function loadDoctorData(doctorId) {
    try {
        const doctor = await ApiService.getDoctor(doctorId);
        
        if (!doctor) {
            Toast.error('Médecin non trouvé');
            return;
        }
        
        // Update page content
        const nameEl = DOM.$('#doctorName');
        const specialtyEl = DOM.$('#doctorSpecialty');
        const bioEl = DOM.$('#doctorBio');
        const phoneEl = DOM.$('#doctorPhone');
        const experienceEl = DOM.$('#doctorExperience');
        const feeEl = DOM.$('#doctorFee');
        const ratingEl = DOM.$('#doctorRating');
        const languagesEl = DOM.$('#doctorLanguages');
        const avatarEl = DOM.$('#doctorAvatar');
        const availabilityBadge = DOM.$('#availabilityBadge');
        
        // Hospital info
        const hospitalNameEl = DOM.$('#hospitalName');
        const hospitalTypeEl = DOM.$('#hospitalType');
        const hospitalAddressEl = DOM.$('#hospitalAddress');
        
        if (nameEl) nameEl.textContent = doctor.fullName;
        if (specialtyEl) specialtyEl.textContent = doctor.specialty;
        if (bioEl) bioEl.textContent = doctor.bio;
        if (phoneEl) {
            phoneEl.textContent = doctor.phone;
            phoneEl.href = `tel:${doctor.phone.replace(/\s/g, '')}`;
        }
        if (experienceEl) experienceEl.textContent = `${doctor.experience} ans d'expérience`;
        if (feeEl) feeEl.textContent = `${doctor.consultationFee.toLocaleString('fr-FR')} FCFA`;
        
        // Rating
        if (ratingEl) {
            ratingEl.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-warning)" stroke="var(--color-warning)" stroke-width="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                <span>${doctor.rating}</span>
                <span class="text-muted">(${doctor.consultations} consultations)</span>
            `;
        }
        
        // Languages
        if (languagesEl) {
            languagesEl.innerHTML = doctor.languages
                .map(lang => `<span class="chip">${lang}</span>`)
                .join('');
        }
        
        // Avatar styling for female doctors
        if (avatarEl && doctor.gender === 'female') {
            avatarEl.classList.add('doctor-avatar--female');
        }
        
        // Availability badge
        if (availabilityBadge) {
            if (doctor.available) {
                availabilityBadge.className = 'badge badge--success';
                availabilityBadge.innerHTML = `
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    Disponible
                `;
            } else {
                availabilityBadge.className = 'badge badge--warning';
                availabilityBadge.innerHTML = 'Indisponible';
            }
        }
        
        // Hospital info
        if (doctor.hospital) {
            if (hospitalNameEl) hospitalNameEl.textContent = doctor.hospital.name;
            if (hospitalTypeEl) hospitalTypeEl.textContent = doctor.hospital.type;
            if (hospitalAddressEl) {
                hospitalAddressEl.innerHTML = `
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="10" r="3"/>
                        <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z"/>
                    </svg>
                    ${doctor.hospital.address}
                `;
            }
        }
        
        // Update page title
        document.title = `${doctor.fullName} - Docsen Online`;
        
        // Store current doctor in BookingService
        Storage.set('current_doctor', doctor);
        
    } catch (error) {
        console.error('Error loading doctor:', error);
        Toast.error('Erreur lors du chargement des données');
    }
}

/**
 * Show confirmation modal
 * @param {Object} summary - Booking summary from BookingService
 */
function showConfirmationModal(summary) {
    // Update modal content
    const dateTimeEl = DOM.$('#confirmDateTime');
    const doctorEl = DOM.$('#confirmDoctor');
    const specialtyEl = DOM.$('#confirmSpecialty');
    const hospitalEl = DOM.$('#confirmHospital');
    const proceedBtn = DOM.$('#proceedToAuth');
    const authNotice = DOM.$('#authNotice');
    const confirmNotice = DOM.$('#confirmNotice');
    
    if (dateTimeEl) {
        dateTimeEl.textContent = summary.dateTimeFormatted;
    }
    if (doctorEl) {
        doctorEl.textContent = summary.doctorName;
    }
    if (specialtyEl) {
        specialtyEl.textContent = summary.specialty;
    }
    if (hospitalEl) {
        hospitalEl.textContent = summary.hospitalName;
    }
    
    // Check if user is already logged in
    const user = Storage.get('user');
    
    if (proceedBtn) {
        if (user) {
            // User is logged in - show confirm button
            proceedBtn.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                Confirmer le rendez-vous
            `;
            proceedBtn.href = '#';
            proceedBtn.dataset.action = 'confirm';
            
            // Show confirm notice, hide auth notice
            if (authNotice) DOM.hide(authNotice);
            if (confirmNotice) DOM.show(confirmNotice);
        } else {
            // User needs to login - show continue to auth
            proceedBtn.innerHTML = `
                Continuer
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
            `;
            proceedBtn.href = 'auth.html?redirect=doctor&action=booking';
            proceedBtn.dataset.action = 'auth';
            
            // Show auth notice, hide confirm notice
            if (authNotice) DOM.show(authNotice);
            if (confirmNotice) DOM.hide(confirmNotice);
        }
    }
    
    // Open modal
    Modal.open('confirmModal');
}

/**
 * Handle proceed to confirm/auth button click
 * @param {Event} e - Click event
 */
async function handleProceedToConfirm(e) {
    const btn = e.target.closest('#proceedToAuth');
    const action = btn?.dataset.action;
    
    if (action === 'confirm') {
        // User is logged in - complete booking
        e.preventDefault();
        
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner spinner--sm"></span> Confirmation...';
        
        try {
            const result = await BookingService.submit();
            
            if (result.success) {
                Modal.close('confirmModal');
                Toast.success('Rendez-vous confirmé !');
                
                // Show success state or redirect
                setTimeout(() => {
                    // Could redirect to appointment details or show success page
                    window.location.href = 'index.html?booking=success';
                }, 1500);
            } else {
                Toast.error(result.message || 'Erreur lors de la confirmation');
                btn.disabled = false;
                btn.textContent = 'Confirmer le rendez-vous';
            }
        } catch (error) {
            console.error('Booking error:', error);
            Toast.error('Erreur lors de la confirmation');
            btn.disabled = false;
            btn.textContent = 'Confirmer le rendez-vous';
        }
    } else {
        // Redirect to auth - save pending booking first
        BookingService.prepareForAuth();
        // Let the default link behavior handle navigation
    }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Calendar, initDoctorPage };
}
