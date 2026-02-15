// Helper Functions

/**
 * Format currency in Ghana Cedis
 */
export const formatCurrency = (amount) => {
    return `GH₵${parseFloat(amount).toFixed(2)}`;
};

/**
 * Format date to readable string
 */
export const formatDate = (dateString, options = {}) => {
    const defaultOptions = {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    };
    return new Date(dateString).toLocaleDateString('en-GB', { ...defaultOptions, ...options });
};

/**
 * Format time to 12-hour format
 */
export const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
};

/**
 * Format duration to string
 * @param {Object|Number} duration - Either {hours, minutes} object or total minutes as number
 */
export const formatDuration = (duration) => {
    if (!duration) return '';

    // Handle number format (total minutes)
    if (typeof duration === 'number') {
        const hours = Math.floor(duration / 60);
        const minutes = duration % 60;
        if (hours === 0) return `${minutes}m`;
        if (minutes === 0) return `${hours}h`;
        return `${hours}h ${minutes}m`;
    }

    // Handle object format {hours, minutes}
    const { hours, minutes } = duration;
    if (hours === 0) return `${minutes}m`;
    if (minutes === 0) return `${hours}h`;
    return `${hours}h ${minutes}m`;
};

/**
 * Format phone number
 */
export const formatPhoneNumber = (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length <= 3) return cleaned;
    if (cleaned.length <= 6) return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 10)}`;
};

/**
 * Format card number with spaces
 */
export const formatCardNumber = (number) => {
    const cleaned = number.replace(/\D/g, '');
    const groups = cleaned.match(/.{1,4}/g) || [];
    return groups.join(' ').substr(0, 19);
};

/**
 * Generate a random booking reference
 */
export const generateBookingRef = () => {
    const prefix = 'AGT';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substr(2, 4).toUpperCase();
    return `${prefix}-${timestamp}${random}`;
};

/**
 * Generate seat number from row and column
 */
export const generateSeatNumber = (row, col) => {
    const colLetter = String.fromCharCode(64 + col); // A, B, C, D
    return `${row}${colLetter}`;
};

/**
 * Parse seat number to row and column
 */
export const parseSeatNumber = (seatNumber) => {
    const row = parseInt(seatNumber.slice(0, -1));
    const col = seatNumber.charCodeAt(seatNumber.length - 1) - 64;
    return { row, col };
};

/**
 * Calculate arrival time from departure and duration
 */
export const calculateArrivalTime = (departureTime, duration) => {
    const [depHours, depMinutes] = departureTime.split(':').map(Number);
    const totalMinutes = depHours * 60 + depMinutes + duration.hours * 60 + duration.minutes;
    const arrHours = Math.floor(totalMinutes / 60) % 24;
    const arrMinutes = totalMinutes % 60;
    return `${arrHours.toString().padStart(2, '0')}:${arrMinutes.toString().padStart(2, '0')}`;
};

/**
 * Get today's date in YYYY-MM-DD format
 */
export const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
};

/**
 * Get date X days from now
 */
export const getFutureDate = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
};

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

/**
 * Validate Ghana phone number
 */
export const isValidGhanaPhone = (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    // Ghana numbers: 10 digits starting with 0 or 9 digits without 0
    const regex = /^(0[235][0-9]{8}|[235][0-9]{8})$/;
    return regex.test(cleaned);
};

/**
 * Debounce function
 */
export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * Deep clone object
 */
export const deepClone = (obj) => {
    return JSON.parse(JSON.stringify(obj));
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
};

export default {
    formatCurrency,
    formatDate,
    formatTime,
    formatDuration,
    formatPhoneNumber,
    formatCardNumber,
    generateBookingRef,
    generateSeatNumber,
    parseSeatNumber,
    calculateArrivalTime,
    getTodayDate,
    getFutureDate,
    isValidEmail,
    isValidGhanaPhone,
    debounce,
    deepClone,
    truncateText
};