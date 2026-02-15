// Ghana Cities Data
export const cities = [
    { id: 1, name: "Accra", code: "ACC", region: "Greater Accra", isCapital: true },
    { id: 2, name: "Kumasi", code: "KSI", region: "Ashanti", isCapital: false },
    { id: 3, name: "Tamale", code: "TML", region: "Northern", isCapital: false },
    { id: 4, name: "Takoradi", code: "TKD", region: "Western", isCapital: false },
    { id: 5, name: "Cape Coast", code: "CPC", region: "Central", isCapital: false },
    { id: 6, name: "Sunyani", code: "SNY", region: "Bono", isCapital: false },
    { id: 7, name: "Ho", code: "HO", region: "Volta", isCapital: false },
    { id: 8, name: "Koforidua", code: "KFD", region: "Eastern", isCapital: false },
    { id: 9, name: "Bolgatanga", code: "BLG", region: "Upper East", isCapital: false },
    { id: 10, name: "Wa", code: "WA", region: "Upper West", isCapital: false },
    { id: 11, name: "Techiman", code: "TCH", region: "Bono East", isCapital: false },
    { id: 12, name: "Obuasi", code: "OBS", region: "Ashanti", isCapital: false },
    { id: 13, name: "Tema", code: "TEM", region: "Greater Accra", isCapital: false },
    { id: 14, name: "Sekondi", code: "SKD", region: "Western", isCapital: false },
    { id: 15, name: "Tarkwa", code: "TRK", region: "Western", isCapital: false },
    { id: 16, name: "Nkawkaw", code: "NKW", region: "Eastern", isCapital: false },
    { id: 17, name: "Winneba", code: "WNB", region: "Central", isCapital: false },
    { id: 18, name: "Swedru", code: "SWD", region: "Central", isCapital: false },
    { id: 19, name: "Nsawam", code: "NSW", region: "Eastern", isCapital: false },
    { id: 20, name: "Aflao", code: "AFL", region: "Volta", isCapital: false },
    { id: 21, name: "Hohoe", code: "HOH", region: "Volta", isCapital: false },
    { id: 22, name: "Keta", code: "KET", region: "Volta", isCapital: false },
    { id: 23, name: "Elmina", code: "ELM", region: "Central", isCapital: false },
    { id: 24, name: "Kasoa", code: "KAS", region: "Central", isCapital: false },
    { id: 25, name: "Madina", code: "MAD", region: "Greater Accra", isCapital: false }
];

export const getCityByCode = (code) => cities.find(city => city.code === code);
export const getCityByName = (name) => cities.find(city => city.name.toLowerCase() === name.toLowerCase());
export const getCitiesByRegion = (region) => cities.filter(city => city.region === region);

export default cities;