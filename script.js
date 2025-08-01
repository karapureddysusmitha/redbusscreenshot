// Function to swap From and To locations
function swapLocations() {
    const fromInput = document.getElementById('from-input');
    const toInput = document.getElementById('to-input');
    
    const fromValue = fromInput.value;
    const toValue = toInput.value;
    
    fromInput.value = toValue;
    toInput.value = fromValue;
    
    // Add rotation animation
    const swapArrows = document.querySelector('.swap-arrows');
    swapArrows.classList.add('rotating');
    
    setTimeout(() => {
        swapArrows.classList.remove('rotating');
    }, 300);
}

// Function to select date (Today/Tomorrow)
function selectDate(dateType) {
    const dateButtons = document.querySelectorAll('.date-btn');
    const dateInput = document.getElementById('date-input');
    
    // Remove active class from all buttons
    dateButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Update date input based on selection
    const today = new Date();
    let selectedDate;
    
    if (dateType === 'today') {
        selectedDate = today;
    } else if (dateType === 'tomorrow') {
        selectedDate = new Date(today);
        selectedDate.setDate(today.getDate() + 1);
    }
    
    // Format date for HTML date input (YYYY-MM-DD)
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const day = String(selectedDate.getDate()).padStart(2, '0');
    
    dateInput.value = `${year}-${month}-${day}`;
}

// Function to handle search buses
function searchBuses() {
    const fromInput = document.getElementById('from-input');
    const toInput = document.getElementById('to-input');
    const dateInput = document.getElementById('date-input');
    const womenToggle = document.getElementById('women-toggle');
    
    // Validate inputs
    if (!fromInput.value.trim()) {
        alert('Please enter departure location');
        fromInput.focus();
        return;
    }
    
    if (!toInput.value.trim()) {
        alert('Please enter destination location');
        toInput.focus();
        return;
    }
    
    // Collect search data
    const searchData = {
        from: fromInput.value,
        to: toInput.value,
        date: dateInput.value,
        womenOnly: womenToggle.checked
    };
    
    console.log('Searching buses with:', searchData);
    
    // Simulate search process
    const searchBtn = document.querySelector('.search-btn');
    const originalText = searchBtn.innerHTML;
    
    searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
    searchBtn.disabled = true;
    
    setTimeout(() => {
        searchBtn.innerHTML = originalText;
        searchBtn.disabled = false;
        alert(`Searching for buses from ${searchData.from} to ${searchData.to} on ${searchData.date}${searchData.womenOnly ? ' (Women only)' : ''}`);
    }, 2000);
}

// Function to handle navigation clicks
function handleNavigation(navType) {
    const navItems = document.querySelectorAll('.nav-item');
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    
    // Remove active class from all navigation items
    navItems.forEach(item => item.classList.remove('active'));
    bottomNavItems.forEach(item => item.classList.remove('active'));
    
    // Add active class to clicked item
    if (navType === 'bottom') {
        event.currentTarget.classList.add('active');
    }
    
    console.log('Navigation clicked:', navType);
}

// Add event listeners for navigation
document.addEventListener('DOMContentLoaded', function() {
    // Top navigation click handlers
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Bottom navigation click handlers
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    bottomNavItems.forEach(item => {
        item.addEventListener('click', function() {
            bottomNavItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Add focus effects to form inputs
    const formInputs = document.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('.form-card, .women-booking-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Update time in status bar
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
        document.querySelector('.status-left').textContent = timeString;
    }
    
    updateTime();
    setInterval(updateTime, 60000); // Update every minute
    
    // Add some sample data for demonstration
    const fromInput = document.getElementById('from-input');
    const toInput = document.getElementById('to-input');
    
    // Add placeholder suggestions
    fromInput.addEventListener('focus', function() {
        if (!this.value) {
            this.placeholder = 'e.g., Mumbai, Delhi, Bangalore';
        }
    });
    
    fromInput.addEventListener('blur', function() {
        if (!this.value) {
            this.placeholder = 'From';
        }
    });
    
    toInput.addEventListener('focus', function() {
        if (!this.value) {
            this.placeholder = 'e.g., Mumbai, Delhi, Bangalore';
        }
    });
    
    toInput.addEventListener('blur', function() {
        if (!this.value) {
            this.placeholder = 'To';
        }
    });
});

// Add smooth scrolling for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll to top when clicking on main title
    const mainTitle = document.querySelector('.main-title');
    mainTitle.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add loading animation for search button
    const searchBtn = document.querySelector('.search-btn');
    searchBtn.addEventListener('click', function(e) {
        if (this.disabled) {
            e.preventDefault();
            return;
        }
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to search
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        searchBuses();
    }
    
    // Escape to clear form
    if (e.key === 'Escape') {
        const formInputs = document.querySelectorAll('.form-input');
        formInputs.forEach(input => {
            if (input.placeholder !== 'From' && input.placeholder !== 'To') {
                input.value = '';
            }
        });
    }
});

// Initialize the page with today's date
document.addEventListener('DOMContentLoaded', function() {
    // Set today's date as default
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    
    const dateInput = document.getElementById('date-input');
    dateInput.value = `${year}-${month}-${day}`;
}); 