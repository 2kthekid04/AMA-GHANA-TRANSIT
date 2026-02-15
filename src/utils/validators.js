// Validation Functions

export const validators = {
    required: (value) => {
        if (!value || (typeof value === 'string' && !value.trim())) {
            return 'This field is required';
        }
        return null;
    },
    
    email: (value) => {
        if (!value) return null;
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(value)) {
            return 'Please enter a valid email address';
        }
        return null;
    },
    
    phone: (value) => {
        if (!value) return null;
        const cleaned = value.replace(/\D/g, '');
        if (cleaned.length < 10) {
            return 'Phone number must be at least 10 digits';
        }
        return null;
    },
    
    ghanaPhone: (value) => {
        if (!value) return null;
        const cleaned = value.replace(/\D/g, '');
        const regex = /^(0[235][0-9]{8}|[235][0-9]{8})$/;
        if (!regex.test(cleaned)) {
            return 'Please enter a valid Ghana phone number';
        }
        return null;
    },
    
    minLength: (min) => (value) => {
        if (!value) return null;
        if (value.length < min) {
            return `Must be at least ${min} characters`;
        }
        return null;
    },
    
    maxLength: (max) => (value) => {
        if (!value) return null;
        if (value.length > max) {
            return `Must be no more than ${max} characters`;
        }
        return null;
    },
    
    cardNumber: (value) => {
        if (!value) return null;
        const cleaned = value.replace(/\D/g, '');
        if (cleaned.length < 13 || cleaned.length > 19) {
            return 'Please enter a valid card number';
        }
        // Luhn algorithm validation
        let sum = 0;
        let isEven = false;
        for (let i = cleaned.length - 1; i >= 0; i--) {
            let digit = parseInt(cleaned.charAt(i), 10);
            if (isEven) {
                digit *= 2;
                if (digit > 9) digit -= 9;
            }
            sum += digit;
            isEven = !isEven;
        }
        if (sum % 10 !== 0) {
            return 'Please enter a valid card number';
        }
        return null;
    },
    
    expiryDate: (value) => {
        if (!value) return null;
        const regex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
        if (!regex.test(value)) {
            return 'Please enter a valid expiry date (MM/YY)';
        }
        const [month, year] = value.split('/');
        const expiry = new Date(2000 + parseInt(year), parseInt(month) - 1);
        if (expiry < new Date()) {
            return 'Card has expired';
        }
        return null;
    },
    
    cvv: (value) => {
        if (!value) return null;
        const regex = /^[0-9]{3,4}$/;
        if (!regex.test(value)) {
            return 'Please enter a valid CVV';
        }
        return null;
    },
    
    ghanaCard: (value) => {
        if (!value) return null;
        // Ghana Card format: GHA-XXXXXXXXX-X
        const regex = /^GHA-[0-9]{9}-[0-9]$/i;
        if (!regex.test(value)) {
            return 'Please enter a valid Ghana Card number (GHA-XXXXXXXXX-X)';
        }
        return null;
    },
    
    password: (value) => {
        if (!value) return null;
        if (value.length < 8) {
            return 'Password must be at least 8 characters';
        }
        if (!/[A-Z]/.test(value)) {
            return 'Password must contain at least one uppercase letter';
        }
        if (!/[a-z]/.test(value)) {
            return 'Password must contain at least one lowercase letter';
        }
        if (!/[0-9]/.test(value)) {
            return 'Password must contain at least one number';
        }
        return null;
    },
    
    confirmPassword: (password) => (value) => {
        if (!value) return null;
        if (value !== password) {
            return 'Passwords do not match';
        }
        return null;
    }
};

// Validate form fields
export const validateForm = (values, rules) => {
    const errors = {};
    
    Object.keys(rules).forEach(field => {
        const fieldRules = rules[field];
        const value = values[field];
        
        for (const rule of fieldRules) {
            const error = rule(value);
            if (error) {
                errors[field] = error;
                break;
            }
        }
    });
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

export default validators;