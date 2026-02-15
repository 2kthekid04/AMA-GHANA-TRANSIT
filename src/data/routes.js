// Ghana bus routes data
export const routes = [
    {
        id: 1,
        from: {
            city: 'Accra',
            code: 'ACC',
            region: 'Greater Accra'
        },
        to: {
            city: 'Kumasi',
            code: 'KSI',
            region: 'Ashanti'
        },
        distance: '250',
        distanceUnit: 'km',
        duration: 240, // minutes
        priceRange: {
            min: 80,
            max: 150
        },
        operatorIds: [1, 2, 3, 4, 5],
        popular: true
    },
    {
        id: 2,
        from: {
            city: 'Accra',
            code: 'ACC',
            region: 'Greater Accra'
        },
        to: {
            city: 'Takoradi',
            code: 'TKD',
            region: 'Western'
        },
        distance: '200',
        distanceUnit: 'km',
        duration: 210, // minutes
        priceRange: {
            min: 60,
            max: 120
        },
        operatorIds: [1, 2, 4],
        popular: true
    },
    {
        id: 3,
        from: {
            city: 'Kumasi',
            code: 'KSI',
            region: 'Ashanti'
        },
        to: {
            city: 'Tamale',
            code: 'TML',
            region: 'Northern'
        },
        distance: '400',
        distanceUnit: 'km',
        duration: 360, // minutes
        priceRange: {
            min: 100,
            max: 180
        },
        operatorIds: [2, 3, 5],
        popular: true
    },
    {
        id: 4,
        from: {
            city: 'Accra',
            code: 'ACC',
            region: 'Greater Accra'
        },
        to: {
            city: 'Cape Coast',
            code: 'CPC',
            region: 'Central'
        },
        distance: '150',
        distanceUnit: 'km',
        duration: 150, // minutes
        priceRange: {
            min: 40,
            max: 80
        },
        operatorIds: [1, 2, 4, 6],
        popular: false
    },
    {
        id: 5,
        from: {
            city: 'Kumasi',
            code: 'KSI',
            region: 'Ashanti'
        },
        to: {
            city: 'Accra',
            code: 'ACC',
            region: 'Greater Accra'
        },
        distance: '250',
        distanceUnit: 'km',
        duration: 240, // minutes
        priceRange: {
            min: 80,
            max: 150
        },
        operatorIds: [1, 2, 3, 4, 5],
        popular: true
    }
];

export const getPopularRoutes = () => {
    return routes.filter(route => route.popular);
};

export default routes;
