class Auth {
    constructor() {
        this.currentUser = null;
        this.token = null;
        this.init();
    }

    init() {
        // Check if user is logged in from localStorage
        const savedUser = localStorage.getItem('agrohub_user');
        const savedToken = localStorage.getItem('agrohub_token');
        
        if (savedUser && savedToken) {
            this.currentUser = JSON.parse(savedUser);
            this.token = savedToken;
        }
    }

    login(userData, token) {
        this.currentUser = userData;
        this.token = token;
        
        localStorage.setItem('agrohub_user', JSON.stringify(userData));
        localStorage.setItem('agrohub_token', token);
    }

    logout() {
        this.currentUser = null;
        this.token = null;
        
        localStorage.removeItem('agrohub_user');
        localStorage.removeItem('agrohub_token');
        
        router.navigate('login');
    }

    isLoggedIn() {
        return this.currentUser !== null && this.token !== null;
    }

    getUserType() {
        return this.currentUser ? this.currentUser.type : null;
    }

    updateProfile(profileData) {
        if (this.currentUser) {
            this.currentUser = { ...this.currentUser, ...profileData };
            localStorage.setItem('agrohub_user', JSON.stringify(this.currentUser));
        }
    }
}

const auth = new Auth();