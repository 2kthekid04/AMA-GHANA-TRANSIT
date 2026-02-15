// Payment Providers Data for Ghana
export const paymentProviders = {
    mobileMoney: [
        {
            id: "mtn-momo",
            name: "MTN Mobile Money",
            shortName: "MTN MoMo",
            logo: "MTN",
            color: "#FFCC00",
            textColor: "#000000",
            prefixes: ["024", "054", "055", "059"],
            ussdCode: "*170#",
            icon: "fa-mobile-alt",
            processingTime: "Instant",
            fee: 0
        },
        {
            id: "vodafone-cash",
            name: "Vodafone Cash",
            shortName: "Vodafone Cash",
            logo: "VOD",
            color: "#E60000",
            textColor: "#FFFFFF",
            prefixes: ["020", "050"],
            ussdCode: "*110#",
            icon: "fa-mobile-alt",
            processingTime: "Instant",
            fee: 0
        },
        {
            id: "airteltigo-money",
            name: "AirtelTigo Money",
            shortName: "AT Money",
            logo: "AT",
            color: "#E40046",
            textColor: "#FFFFFF",
            prefixes: ["027", "057", "026", "056"],
            ussdCode: "*500#",
            icon: "fa-mobile-alt",
            processingTime: "Instant",
            fee: 0
        },
        {
            id: "g-money",
            name: "G-Money",
            shortName: "G-Money",
            logo: "G",
            color: "#003366",
            textColor: "#FFFFFF",
            prefixes: [],
            ussdCode: "*422*00#",
            description: "By GCB Bank",
            icon: "fa-mobile-alt",
            processingTime: "Instant",
            fee: 0
        },
        {
            id: "zeepay",
            name: "Zeepay",
            shortName: "Zeepay",
            logo: "ZP",
            color: "#00A651",
            textColor: "#FFFFFF",
            prefixes: [],
            icon: "fa-mobile-alt",
            processingTime: "Instant",
            fee: 0
        }
    ],
    
    bankCards: [
        {
            id: "visa",
            name: "Visa",
            logo: "VISA",
            color: "#1A1F71",
            textColor: "#FFFFFF",
            icon: "fa-cc-visa"
        },
        {
            id: "mastercard",
            name: "Mastercard",
            logo: "MC",
            color: "#EB001B",
            textColor: "#FFFFFF",
            icon: "fa-cc-mastercard"
        },
        {
            id: "verve",
            name: "Verve",
            logo: "VERVE",
            color: "#00425F",
            textColor: "#FFFFFF",
            icon: "fa-credit-card"
        },
        {
            id: "ghipss",
            name: "GhIPSS gh-link",
            logo: "GH",
            color: "#006B3F",
            textColor: "#FFFFFF",
            description: "Ghana Interbank",
            icon: "fa-credit-card"
        },
        {
            id: "amex",
            name: "American Express",
            logo: "AMEX",
            color: "#006FCF",
            textColor: "#FFFFFF",
            icon: "fa-cc-amex"
        }
    ],
    
    banks: [
        { id: "gcb", name: "GCB Bank", code: "040", swiftCode: "GHCBGHAC" },
        { id: "ecobank", name: "Ecobank Ghana", code: "130", swiftCode: "EABORGH1" },
        { id: "stanbic", name: "Stanbic Bank", code: "190", swiftCode: "SBICGHAC" },
        { id: "absa", name: "Absa Bank Ghana", code: "030", swiftCode: "BABORGH1" },
        { id: "fidelity", name: "Fidelity Bank", code: "240", swiftCode: "FIKIAHAC" },
        { id: "calbank", name: "CalBank", code: "140", swiftCode: "ACCBGHAC" },
        { id: "zenith", name: "Zenith Bank", code: "120", swiftCode: "ZEABORGH" },
        { id: "uba", name: "UBA Ghana", code: "060", swiftCode: "UABORGH1" },
        { id: "access", name: "Access Bank", code: "280", swiftCode: "ACABORGH" },
        { id: "gtbank", name: "GTBank Ghana", code: "230", swiftCode: "GTBIGHAC" },
        { id: "societe", name: "Société Générale", code: "090", swiftCode: "SABORGH1" },
        { id: "adb", name: "ADB Bank", code: "080", swiftCode: "ADABORGH" },
        { id: "republic", name: "Republic Bank", code: "050", swiftCode: "HABORGH1" },
        { id: "fnb", name: "FNB Ghana", code: "330", swiftCode: "FIABORGH" },
        { id: "prudential", name: "Prudential Bank", code: "180", swiftCode: "PRUBORGH" },
        { id: "nib", name: "NIB Bank", code: "210", swiftCode: "NLBORGH1" },
        { id: "cbg", name: "Consolidated Bank", code: "300", swiftCode: "CBGHGHAC" },
        { id: "fab", name: "First Atlantic Bank", code: "170", swiftCode: "FARBORGH" }
    ],
    
    digitalWallets: [
        {
            id: "expresspay",
            name: "ExpressPay",
            logo: "EP",
            color: "#FF6B00",
            textColor: "#FFFFFF",
            icon: "fa-wallet"
        },
        {
            id: "hubtel",
            name: "Hubtel",
            logo: "HB",
            color: "#00C853",
            textColor: "#FFFFFF",
            icon: "fa-wallet"
        },
        {
            id: "slydepay",
            name: "Slydepay",
            logo: "SP",
            color: "#2196F3",
            textColor: "#FFFFFF",
            icon: "fa-wallet"
        },
        {
            id: "paystack",
            name: "Paystack",
            logo: "PS",
            color: "#00C3F7",
            textColor: "#FFFFFF",
            icon: "fa-wallet"
        },
        {
            id: "flutterwave",
            name: "Flutterwave",
            logo: "FW",
            color: "#F5A623",
            textColor: "#000000",
            icon: "fa-wallet"
        },
        {
            id: "korba",
            name: "Korba",
            logo: "KB",
            color: "#6B4EE6",
            textColor: "#FFFFFF",
            icon: "fa-wallet"
        },
        {
            id: "interpay",
            name: "InterPay",
            logo: "IP",
            color: "#E91E63",
            textColor: "#FFFFFF",
            icon: "fa-wallet"
        }
    ],
    
    ussdBanking: [
        { id: "gcb-ussd", bank: "GCB Bank", code: "*422#" },
        { id: "ecobank-ussd", bank: "Ecobank", code: "*326#" },
        { id: "stanbic-ussd", bank: "Stanbic Bank", code: "*222#" },
        { id: "fidelity-ussd", bank: "Fidelity Bank", code: "*770#" },
        { id: "calbank-ussd", bank: "CalBank", code: "*771#" },
        { id: "access-ussd", bank: "Access Bank", code: "*901#" },
        { id: "gtbank-ussd", bank: "GTBank", code: "*737#" },
        { id: "uba-ussd", bank: "UBA", code: "*919#" },
        { id: "zenith-ussd", bank: "Zenith Bank", code: "*966#" },
        { id: "absa-ussd", bank: "Absa Bank", code: "*229#" }
    ]
};

export const getMobileMoneyProvider = (id) => paymentProviders.mobileMoney.find(p => p.id === id);
export const getBankById = (id) => paymentProviders.banks.find(b => b.id === id);
export const getCardProvider = (id) => paymentProviders.bankCards.find(c => c.id === id);

export default paymentProviders;