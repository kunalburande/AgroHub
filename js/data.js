// Sample Indian agricultural data
const sampleData = {
    products: [
        {
            id: 1,
            name: "Organic Tomatoes",
            price: 40,
            unit: "kg",
            category: "vegetables",
            farmer: "Rajesh Kumar",
            location: "Punjab",
            image: "tomato.jpg",
            description: "Fresh organic tomatoes from Punjab farms",
            rating: 4.5,
            stock: 150,
            dateAdded: "2024-01-15"
        },
        {
            id: 2,
            name: "Basmati Rice",
            price: 80,
            unit: "kg",
            category: "grains",
            farmer: "Priya Sharma",
            location: "Haryana",
            image: "rice.jpg",
            description: "Premium quality basmati rice",
            rating: 4.8,
            stock: 500,
            dateAdded: "2024-01-14"
        },
        {
            id: 3,
            name: "Wheat Flour",
            price: 35,
            unit: "kg",
            category: "grains",
            farmer: "Amit Patel",
            location: "Madhya Pradesh",
            image: "wheat.jpg",
            description: "Freshly milled wheat flour",
            rating: 4.3,
            stock: 300,
            dateAdded: "2024-01-13"
        },
        {
            id: 4,
            name: "Fresh Potatoes",
            price: 25,
            unit: "kg",
            category: "vegetables",
            farmer: "Suresh Reddy",
            location: "Uttar Pradesh",
            image: "potato.jpg",
            description: "Fresh potatoes from UP farms",
            rating: 4.2,
            stock: 200,
            dateAdded: "2024-01-12"
        },
        {
            id: 5,
            name: "Alphonso Mangoes",
            price: 120,
            unit: "dozen",
            category: "fruits",
            farmer: "Anita Desai",
            location: "Maharashtra",
            image: "mango.jpg",
            description: "Sweet alphonso mangoes",
            rating: 4.9,
            stock: 50,
            dateAdded: "2024-01-11"
        }
    ],

    orders: [
        {
            id: 1001,
            productId: 1,
            productName: "Organic Tomatoes",
            quantity: 10,
            totalPrice: 400,
            customer: "Rahul Verma",
            status: "pending",
            orderDate: "2024-01-15",
            expectedDelivery: "2024-01-18"
        },
        {
            id: 1002,
            productId: 2,
            productName: "Basmati Rice",
            quantity: 5,
            totalPrice: 400,
            customer: "Priya Singh",
            status: "accepted",
            orderDate: "2024-01-14",
            expectedDelivery: "2024-01-17"
        }
    ],

    farmers: [
        {
            id: 1,
            name: "Rajesh Kumar",
            location: "Punjab",
            rating: 4.5,
            productsCount: 12,
            joinedDate: "2023-05-15"
        },
        {
            id: 2,
            name: "Priya Sharma",
            location: "Haryana",
            rating: 4.8,
            productsCount: 8,
            joinedDate: "2023-06-20"
        }
    ],

    categories: [
        { id: 1, name: "Vegetables", icon: "🥦" },
        { id: 2, name: "Fruits", icon: "🍎" },
        { id: 3, name: "Grains", icon: "🌾" },
        { id: 4, name: "Dairy", icon: "🥛" },
        { id: 5, name: "Spices", icon: "🌶️" }
    ]
};

// Data management functions
class DataService {
    static getProducts() {
        return JSON.parse(localStorage.getItem('agrohub_products')) || sampleData.products;
    }

    static saveProducts(products) {
        localStorage.setItem('agrohub_products', JSON.stringify(products));
    }

    static getOrders() {
        return JSON.parse(localStorage.getItem('agrohub_orders')) || sampleData.orders;
    }

    static saveOrders(orders) {
        localStorage.setItem('agrohub_orders', JSON.stringify(orders));
    }

    static addProduct(product) {
        const products = this.getProducts();
        product.id = Date.now();
        product.dateAdded = new Date().toISOString().split('T')[0];
        products.push(product);
        this.saveProducts(products);
        return product;
    }

    static updateProduct(id, updatedProduct) {
        const products = this.getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products[index] = { ...products[index], ...updatedProduct };
            this.saveProducts(products);
            return products[index];
        }
        return null;
    }

    static deleteProduct(id) {
        const products = this.getProducts();
        const filtered = products.filter(p => p.id !== id);
        this.saveProducts(filtered);
        return filtered;
    }
}