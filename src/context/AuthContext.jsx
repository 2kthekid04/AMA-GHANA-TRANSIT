import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext(null);

const initialState = {
    user: null,
    userType: null, // 'staff', 'driver', 'passenger'
    isAuthenticated: false,
    isLoading: true,
    error: null,
    token: null
};

const AUTH_ACTIONS = {
    SET_LOADING: 'SET_LOADING',
    LOGIN_SUCCESS: 'LOGIN_SUCCESS',
    LOGIN_FAILURE: 'LOGIN_FAILURE',
    LOGOUT: 'LOGOUT',
    CLEAR_ERROR: 'CLEAR_ERROR',
    UPDATE_USER: 'UPDATE_USER'
};

function authReducer(state, action) {
    switch (action.type) {
        case AUTH_ACTIONS.SET_LOADING:
            return { ...state, isLoading: action.payload };
            
        case AUTH_ACTIONS.LOGIN_SUCCESS:
            return {
                ...state,
                user: action.payload.user,
                userType: action.payload.userType,
                token: action.payload.token,
                isAuthenticated: true,
                isLoading: false,
                error: null
            };
            
        case AUTH_ACTIONS.LOGIN_FAILURE:
            return {
                ...state,
                user: null,
                userType: null,
                token: null,
                isAuthenticated: false,
                isLoading: false,
                error: action.payload
            };
            
        case AUTH_ACTIONS.LOGOUT:
            return {
                ...initialState,
                isLoading: false
            };
            
        case AUTH_ACTIONS.CLEAR_ERROR:
            return { ...state, error: null };
            
        case AUTH_ACTIONS.UPDATE_USER:
            return { ...state, user: { ...state.user, ...action.payload } };
            
        default:
            return state;
    }
}

// Mock users database
const mockUsers = {
    staff: [
        {
            id: 'STF001',
            email: 'admin@amaghana.com',
            password: 'admin123',
            firstName: 'Ama',
            lastName: 'Serwaa',
            phone: '+233 24 000 0001',
            role: 'Station Manager',
            station: 'Accra Circle Station',
            permissions: ['all']
        },
        {
            id: 'STF002',
            email: 'manager@amaghana.com',
            password: 'manager123',
            firstName: 'Kofi',
            lastName: 'Mensah',
            phone: '+233 24 000 0002',
            role: 'Operations Manager',
            station: 'Kumasi Kejetia Station',
            permissions: ['trips', 'drivers', 'bookings']
        }
    ],
    driver: [
        {
            id: 'DRV001',
            email: 'kwame@amaghana.com',
            password: 'driver123',
            firstName: 'Kwame',
            lastName: 'Asante',
            phone: '+233 24 123 4567',
            license: 'GH-DL-2023-001234',
            busAssigned: 'VIP-2045',
            rating: 4.8,
            totalTrips: 1250,
            status: 'available'
        },
        {
            id: 'DRV002',
            email: 'yaw@amaghana.com',
            password: 'driver123',
            firstName: 'Yaw',
            lastName: 'Boateng',
            phone: '+233 24 234 5678',
            license: 'GH-DL-2022-005678',
            busAssigned: 'STC-1022',
            rating: 4.6,
            totalTrips: 980,
            status: 'on-trip'
        }
    ],
    passenger: [
        {
            id: 'PSG001',
            email: 'passenger@example.com',
            password: 'pass123',
            firstName: 'Akua',
            lastName: 'Mensah',
            phone: '+233 24 345 6789',
            totalTrips: 15,
            loyaltyPoints: 250
        }
    ]
};

export function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(authReducer, initialState);
    
    // Check for stored session on mount
    useEffect(() => {
        const checkAuth = () => {
            try {
                const storedUser = localStorage.getItem('ama_user');
                const storedType = localStorage.getItem('ama_user_type');
                const storedToken = localStorage.getItem('ama_token');
                
                if (storedUser && storedType && storedToken) {
                    dispatch({
                        type: AUTH_ACTIONS.LOGIN_SUCCESS,
                        payload: {
                            user: JSON.parse(storedUser),
                            userType: storedType,
                            token: storedToken
                        }
                    });
                } else {
                    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
                }
            } catch (error) {
                dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
            }
        };
        
        checkAuth();
    }, []);
    
    // Login function
    const login = async (email, password, userType) => {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const users = mockUsers[userType];
            const user = users?.find(u => u.email === email && u.password === password);
            
            if (!user) {
                throw new Error('Invalid email or password');
            }
            
            const token = `${userType}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            
            // Store in localStorage
            localStorage.setItem('ama_user', JSON.stringify(user));
            localStorage.setItem('ama_user_type', userType);
            localStorage.setItem('ama_token', token);
            
            dispatch({
                type: AUTH_ACTIONS.LOGIN_SUCCESS,
                payload: { user, userType, token }
            });
            
            return { success: true, userType };
        } catch (error) {
            dispatch({
                type: AUTH_ACTIONS.LOGIN_FAILURE,
                payload: error.message
            });
            return { success: false, error: error.message };
        }
    };
    
    // Register function
    const register = async (userData, userType) => {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
        
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Check if email already exists
            const existingUser = mockUsers[userType]?.find(u => u.email === userData.email);
            if (existingUser) {
                throw new Error('Email already registered');
            }
            
            // Create new user
            const newUser = {
                id: `${userType.toUpperCase().substr(0, 3)}${Date.now()}`,
                ...userData,
                ...(userType === 'passenger' && { totalTrips: 0, loyaltyPoints: 0 }),
                ...(userType === 'driver' && { rating: 0, totalTrips: 0, status: 'pending' }),
                ...(userType === 'staff' && { permissions: ['basic'] })
            };
            
            const token = `${userType}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            
            localStorage.setItem('ama_user', JSON.stringify(newUser));
            localStorage.setItem('ama_user_type', userType);
            localStorage.setItem('ama_token', token);
            
            dispatch({
                type: AUTH_ACTIONS.LOGIN_SUCCESS,
                payload: { user: newUser, userType, token }
            });
            
            return { success: true, userType };
        } catch (error) {
            dispatch({
                type: AUTH_ACTIONS.LOGIN_FAILURE,
                payload: error.message
            });
            return { success: false, error: error.message };
        }
    };
    
    // Logout function
    const logout = () => {
        localStorage.removeItem('ama_user');
        localStorage.removeItem('ama_user_type');
        localStorage.removeItem('ama_token');
        dispatch({ type: AUTH_ACTIONS.LOGOUT });
    };
    
    // Clear error
    const clearError = () => {
        dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
    };
    
    // Update user profile
    const updateProfile = (userData) => {
        const updatedUser = { ...state.user, ...userData };
        localStorage.setItem('ama_user', JSON.stringify(updatedUser));
        dispatch({ type: AUTH_ACTIONS.UPDATE_USER, payload: userData });
    };
    
    return (
        <AuthContext.Provider value={{
            ...state,
            login,
            register,
            logout,
            clearError,
            updateProfile
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;