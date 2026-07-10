// On app load, show splash screen for 3 seconds, then go to Slide-1 (onboarding)
document.addEventListener("DOMContentLoaded", function() {
    setTimeout(() => {
        document.getElementById('splash-screen').classList.remove('active');
        document.getElementById('slide-1').classList.add('active');
    }, 3000);
});

// Navigate between onboarding and login screens
function goToSlide(slideId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    document.getElementById(slideId).classList.add('active');
}

// Show/Hide Password
function togglePass() {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('togglePassword');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye');
    }
}

// Handle Login Button Click
function handleLogin(event) {
    event.preventDefault(); // Prevents page reload
    
    // Alert message for login
    alert("Login Successful! Welcome to Food Flow.");
    
    // Hide all screens in the mobile view
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.style.display = 'none');
    
    // Show Home Page and Bottom Navigation
    document.getElementById('home-page').classList.add('active');
    document.getElementById('bottom-nav').classList.add('active');
    document.getElementById('bottom-nav').style.display = 'flex';
}

// Switch between Main Navigation Pages (Home, Orders, Cards, Profile)
function switchPage(pageId) {
    // Hide all main pages
    const pages = document.querySelectorAll('.main-page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Update active state in bottom nav
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Target the specific clicked link and highlight it
    event.currentTarget.classList.add('active');
}



document.addEventListener("DOMContentLoaded", function() {
    // Basic initialization if custom scroll behavior is needed 
    // Otherwise CSS scroll properties handle the layout.
    console.log("Food Delivery App Loaded");
});







// Navigation logic
function goToPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show the requested page
    document.getElementById(pageId).classList.add('active');
    // Scroll to top
    window.scrollTo(0, 0);
}

// Quantity Management
function increaseQty() {
    let qtyElem = document.getElementById('qty-display');
    let qty = parseInt(qtyElem.innerText);
    qty++;
    qtyElem.innerText = qty;
}

function decreaseQty() {
    let qtyElem = document.getElementById('qty-display');
    let qty = parseInt(qtyElem.innerText);
    if (qty > 1) {
        qty--;
        qtyElem.innerText = qty;
    }
}

function addToCart() {
    alert("Item added to cart!");
    goToPage('cart-page');
}











document.addEventListener("DOMContentLoaded", () => {
    const activeTab = document.getElementById("active-tab");
    const postTab = document.getElementById("post-tab");
    const activeOrders = document.getElementById("active-orders");
    const postOrders = document.getElementById("post-orders");

    // Click handler for Active Tab
    activeTab.addEventListener("click", () => {
        switchTabs(activeTab, postTab, activeOrders, postOrders);
    });

    // Click handler for Post Tab
    postTab.addEventListener("click", () => {
        switchTabs(postTab, activeTab, postOrders, activeOrders);
    });

    // Component Function to Switch Active Views Automatically
    function switchTabs(selectedTab, unselectedTab, showList, hideList) {
        selectedTab.classList.add("active");
        unselectedTab.classList.remove("active");
        showList.classList.add("active");
        hideList.classList.remove("active");
    }
});











function startOrdering() {
    // Action to execute when the button is clicked
    alert("Redirecting to the restaurant menu!");
    // Example: window.location.href = 'menu.html';
}







// Tab Switching Processing Unit
function switchTab(event, tabId) {
    // 1. Remove active assignments across control interfaces
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });

    // 2. Hide visibility arrays across system frames
    const tabPanels = document.querySelectorAll('.tab-panel');
    tabPanels.forEach(panel => {
        panel.classList.remove('active');
    });

    // 3. Mount view updates onto targeted elements
    event.currentTarget.classList.add('active');
    document.getElementById(tabId).classList.add('active');
}

// Global Device Time Engine Initialization
document.addEventListener("DOMContentLoaded", () => {
    const timeElements = document.querySelectorAll('.auto-date');
    const currentTimeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    timeElements.forEach(el => {
        if(el.textContent === "Today" || el.textContent === "Yesterday") {
            el.textContent += ` ${currentTimeString}`;
        }
    });
});

// Logout Event Processor
function logoutAction() {
    alert("Redirecting to Homepage...");
    // window.location.href = "homepage.html"; // Toggle when destination pathing is defined.
}