// Schedules Data
export const schedules = [
    // Accra to Kumasi
    { id: 1, routeId: 1, operatorId: 1, departureTime: "05:00", arrivalTime: "09:30", price: 120, seatsTotal: 45, seatsAvailable: 12, busType: "Executive Coach", date: "2026-01-30" },
    { id: 2, routeId: 1, operatorId: 1, departureTime: "06:30", arrivalTime: "11:00", price: 120, seatsTotal: 45, seatsAvailable: 28, busType: "Executive Coach", date: "2026-01-30" },
    { id: 3, routeId: 1, operatorId: 1, departureTime: "08:00", arrivalTime: "12:30", price: 120, seatsTotal: 45, seatsAvailable: 8, busType: "Executive Coach", date: "2026-01-30" },
    { id: 4, routeId: 1, operatorId: 2, departureTime: "05:30", arrivalTime: "10:00", price: 100, seatsTotal: 50, seatsAvailable: 35, busType: "Standard Coach", date: "2026-01-30" },
    { id: 5, routeId: 1, operatorId: 2, departureTime: "07:00", arrivalTime: "11:30", price: 100, seatsTotal: 50, seatsAvailable: 22, busType: "Standard Coach", date: "2026-01-30" },
    { id: 6, routeId: 1, operatorId: 4, departureTime: "06:00", arrivalTime: "10:30", price: 110, seatsTotal: 40, seatsAvailable: 15, busType: "Executive Coach", date: "2026-01-30" },
    { id: 7, routeId: 1, operatorId: 5, departureTime: "07:30", arrivalTime: "12:00", price: 150, seatsTotal: 35, seatsAvailable: 5, busType: "Ultra Luxury Coach", date: "2026-01-30" },
    { id: 8, routeId: 1, operatorId: 5, departureTime: "09:00", arrivalTime: "13:30", price: 150, seatsTotal: 35, seatsAvailable: 18, busType: "Ultra Luxury Coach", date: "2026-01-30" },

    // Accra to Tamale (Sync to Route 3: Kumasi to Tamale)
    { id: 9, routeId: 3, operatorId: 1, departureTime: "05:00", arrivalTime: "14:00", price: 200, seatsTotal: 45, seatsAvailable: 20, busType: "Executive Coach", date: "2026-01-30" },
    { id: 10, routeId: 3, operatorId: 2, departureTime: "06:00", arrivalTime: "15:00", price: 180, seatsTotal: 50, seatsAvailable: 30, busType: "Standard Coach", date: "2026-01-30" },
    { id: 11, routeId: 3, operatorId: 6, departureTime: "07:00", arrivalTime: "16:00", price: 170, seatsTotal: 45, seatsAvailable: 25, busType: "Executive Coach", date: "2026-01-30" },

    // Accra to Cape Coast (Sync to Route 4: Accra to Cape Coast)
    { id: 12, routeId: 4, operatorId: 2, departureTime: "06:00", arrivalTime: "08:30", price: 70, seatsTotal: 50, seatsAvailable: 40, busType: "Standard Coach", date: "2026-01-30" },
    { id: 13, routeId: 4, operatorId: 2, departureTime: "08:00", arrivalTime: "10:30", price: 70, seatsTotal: 50, seatsAvailable: 32, busType: "Standard Coach", date: "2026-01-30" },
    { id: 14, routeId: 4, operatorId: 3, departureTime: "07:00", arrivalTime: "09:30", price: 50, seatsTotal: 60, seatsAvailable: 45, busType: "Standard Bus", date: "2026-01-30" },
    { id: 15, routeId: 4, operatorId: 8, departureTime: "09:00", arrivalTime: "11:30", price: 65, seatsTotal: 45, seatsAvailable: 28, busType: "Standard Coach", date: "2026-01-30" },

    // Accra to Takoradi (Sync to Route 2: Accra to Takoradi)
    { id: 16, routeId: 2, operatorId: 1, departureTime: "06:00", arrivalTime: "09:45", price: 100, seatsTotal: 45, seatsAvailable: 18, busType: "Executive Coach", date: "2026-01-30" },
    { id: 17, routeId: 2, operatorId: 2, departureTime: "07:00", arrivalTime: "10:45", price: 85, seatsTotal: 50, seatsAvailable: 35, busType: "Standard Coach", date: "2026-01-30" },
    { id: 18, routeId: 2, operatorId: 7, departureTime: "08:00", arrivalTime: "11:45", price: 80, seatsTotal: 45, seatsAvailable: 22, busType: "Standard Coach", date: "2026-01-30" },
];

export const getScheduleById = (id) => schedules.find(s => s.id === parseInt(id));
export const getSchedulesByRoute = (routeId) => schedules.filter(s => s.routeId === parseInt(routeId));
export const getSchedulesByOperator = (operatorId) => schedules.filter(s => s.operatorId === parseInt(operatorId));
export const searchSchedules = (routeId, date) => {
    return schedules.filter(s => s.routeId === parseInt(routeId) && s.date === date);
};

export default schedules;