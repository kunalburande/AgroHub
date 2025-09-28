// Storage facility data and functions
class StorageService {
    static getStorageFacilities() {
        return [
            {
                id: 1,
                name: "Green Valley Cold Storage",
                location: "Ludhiana, Punjab",
                distance: "5 km",
                capacity: "1000 tons",
                available: "350 tons",
                rating: 4.5,
                contact: "+91 98765 43210",
                services: ["Cold Storage", "Warehousing", "Quality Check"],
                price: "₹50/kg/month"
            },
            {
                id: 2,
                name: "Punjab Agro Storage",
                location: "Amritsar, Punjab",
                distance: "12 km",
                capacity: "2000 tons",
                available: "800 tons",
                rating: 4.2,
                contact: "+91 98765 43211",
                services: ["Cold Storage", "Transport", "Fumigation"],
                price: "₹45/kg/month"
            },
            {
                id: 3,
                name: "Haryana Food Storage",
                location: "Karnal, Haryana",
                distance: "25 km",
                capacity: "1500 tons",
                available: "200 tons",
                rating: 4.7,
                contact: "+91 98765 43212",
                services: ["Cold Storage", "Packaging", "Quality Certification"],
                price: "₹55/kg/month"
            }
        ];
    }

    static getStorageNotifications() {
        return [
            {
                id: 1,
                type: "price_alert",
                title: "Wheat Price Increased",
                message: "Current wheat price reached ₹2200/qt. Consider selling your stored produce.",
                storage: "Green Valley Cold Storage",
                time: "2 hours ago",
                read: false
            },
            {
                id: 2,
                type: "quality_check",
                title: "Quality Inspection Completed",
                message: "Your wheat stock quality maintained at 95%. No issues found.",
                storage: "Punjab Agro Storage",
                time: "1 day ago",
                read: false
            },
            {
                id: 3,
                type: "sell_offer",
                title: "Buyer Offer Received",
                message: "Local mill offering ₹2150/qt for your wheat. Expires in 24 hours.",
                storage: "Haryana Food Storage",
                time: "2 days ago",
                read: true
            }
        ];
    }

    static getStorageOrders() {
        return [
            {
                id: 1001,
                farmer: "Rajesh Kumar",
                product: "Wheat",
                quantity: "50 tons",
                storagePeriod: "3 months",
                status: "stored",
                entryDate: "2024-01-10",
                expectedExit: "2024-04-10",
                location: "Ludhiana, Punjab"
            },
            {
                id: 1002,
                farmer: "Priya Sharma",
                product: "Rice",
                quantity: "30 tons",
                storagePeriod: "2 months",
                status: "pending",
                entryDate: "2024-01-15",
                expectedExit: "2024-03-15",
                location: "Amritsar, Punjab"
            },
            {
                id: 1003,
                farmer: "Amit Patel",
                product: "Maize",
                quantity: "20 tons",
                storagePeriod: "1 month",
                status: "completed",
                entryDate: "2023-12-10",
                exitDate: "2024-01-10",
                location: "Karnal, Haryana"
            }
        ];
    }
}