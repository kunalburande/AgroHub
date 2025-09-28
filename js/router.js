class Router {
    constructor() {
        // Initialize routes with all available pages
        this.routes = {
            // Core pages
            'welcome': 'pages/welcome.html',
            'login': 'pages/login.html',
            'register': 'pages/register.html',
            'otp-verify': 'pages/otp-verify.html',
            'profile': 'pages/profile.html',
            
            // Farmer pages
            'farmer-home': 'pages/farmer-home.html',
            'farmer-dashboard': 'pages/farmer-dashboard.html',
            'add-product': 'pages/add-product.html',
            'edit-product': 'pages/edit-product.html',
            
            // Consumer pages
            'consumer-home': 'pages/consumer-home.html',
            'consumer-products': 'pages/consumer-products.html',
            'product-detail': 'pages/product-detail.html',
            'checkout': 'pages/checkout.html',
            'order-history': 'pages/order-history.html',
            'order-tracking': 'pages/order-tracking.html',
            'guest-browse': 'pages/guest-browse.html',
            
            // Storage pages
            'storage-dashboard': 'pages/storage-dashboard.html',
            'storage-orders': 'pages/storage-orders.html',
            'storage-search': 'pages/storage-search.html',
            
            // Notification
            'notification-center': 'pages/notification-center.html'
        };
        
        // Dynamically add any missing pages from the pages folder
        this.discoverPages();
        this.init();
    }

    init() {
        window.addEventListener('popstate', (event) => {
            this.loadPage(location.hash.slice(1) || 'welcome');
        });
    }
    
    // Method to discover all pages in the pages directory
    discoverPages() {
        // List of all pages in the pages folder
        const allPages = [
            'add-product',
            'checkout',
            'consumer-home',
            'consumer-products',
            'edit-product',
            'farmer-dashboard',
            'farmer-home',
            'guest-browse',
            'login',
            'notification-center',
            'order-history',
            'order-tracking',
            'otp-verify',
            'product-detail',
            'profile',
            'register',
            'storage-dashboard',
            'storage-orders',
            'storage-search',
            'welcome'
        ];
        
        // Add all pages to routes if not already there
        allPages.forEach(page => {
            if (!this.routes[page]) {
                this.routes[page] = `pages/${page}.html`;
                console.log(`Added page: ${page}`);
            }
        });
    }

    async navigate(page) {
        // Check if this is the first visit or direct navigation
        if (!page || page === '') {
            page = 'welcome';
        }
        
        // Define protected pages that require authentication
        const protectedPages = [
            'farmer-home', 'farmer-dashboard', 'storage-search', 'notification-center',
            'profile', 'order-history', 'storage-dashboard', 'storage-orders',
            'add-product', 'edit-product', 'checkout'
        ];
        
        // Define semi-protected pages that can be viewed in guest mode with limited functionality
        const semiProtectedPages = [
            'consumer-home', 'consumer-products', 'product-detail'
        ];
        
        // Handle protected pages
        if (protectedPages.includes(page) && !auth.isLoggedIn()) {
            // Redirect to login with return URL
            window.history.pushState(null, null, `#login?returnTo=${page}`);
            await this.loadPage('login', { returnTo: page });
            return;
        }
        
        // Handle semi-protected pages for guest users
        if (semiProtectedPages.includes(page) && !auth.isLoggedIn()) {
            // Add a guest parameter to indicate guest browsing mode
            window.history.pushState(null, null, `#${page}?guest=true`);
            await this.loadPage(page, { guest: true });
            return;
        }

        // Redirect to appropriate home based on user type
        if (page === 'home') {
            if (auth.isLoggedIn()) {
                const userType = auth.getUserType();
                if (userType === 'farmer') page = 'farmer-home';
                else if (userType === 'consumer') page = 'consumer-home';
                else if (userType === 'storage') page = 'storage-dashboard';
            } else {
                // For non-logged in users, go to welcome page
                page = 'welcome';
            }
        }

        window.history.pushState(null, null, `#${page}`);
        await this.loadPage(page);
    }

    async loadPage(page, params = {}) {
        const contentDiv = document.getElementById('app-content');
        let route = this.routes[page];

        // If route is not found, try to load it directly from pages folder
        if (!route) {
            route = `pages/${page}.html`;
            // Add it to routes for future use
            this.routes[page] = route;
            console.log(`Dynamically added route: ${page}`);
        }

        try {
            const response = await fetch(route);
            
            if (!response.ok) {
                throw new Error(`Page not found: ${page}`);
            }
            
            const html = await response.text();
            contentDiv.innerHTML = html;
            
            // Pass any parameters to the page initialization
            if (window.initPage && typeof window.initPage === 'function') {
                window.initPage(params);
            }
            
            this.updateNavigation(page);
            
            // Handle URL parameters for login page
            if (page === 'login' && params.returnTo) {
                const returnToInput = document.getElementById('returnTo');
                if (returnToInput) returnToInput.value = params.returnTo;
            }
        } catch (error) {
            console.error(`Error loading page ${page}:`, error);
            contentDiv.innerHTML = `<div class="text-center py-20">
                <p class="text-red-600">Error loading page: ${page}</p>
                <p class="text-gray-500 mt-2">${error.message}</p>
                <button onclick="router.navigate('welcome')" class="mt-4 bg-green-600 text-white px-4 py-2 rounded">
                    Return to Home
                </button>
            </div>`;
        }
    }

    updateNavigation(currentPage) {
        const navButtons = document.querySelectorAll('nav button');
        if (!navButtons || navButtons.length === 0) return;
        
        navButtons.forEach(btn => {
            btn.classList.remove('text-green-600');
            btn.classList.add('text-gray-500');
        });

        // Update navigation based on current page
        if (currentPage === 'farmer-home' || currentPage === 'farmer-dashboard') {
            navButtons[0].classList.add('text-green-600');
            navButtons[0].classList.remove('text-gray-500');
        } else if (currentPage === 'consumer-home' || currentPage === 'consumer-products' || 
                  currentPage === 'guest-browse' || currentPage === 'product-detail') {
            navButtons[1].classList.add('text-green-600');
            navButtons[1].classList.remove('text-gray-500');
        } else if (currentPage === 'profile') {
            navButtons[2].classList.add('text-green-600');
            navButtons[2].classList.remove('text-gray-500');
        }
    }
}