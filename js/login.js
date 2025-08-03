// Login JavaScript file for TMEHS Student Portal
// Handles student authentication and login functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('TMEHS Login page loaded');
    
    // Initialize login form
    initializeLoginForm();
    
    // Check for existing session
    checkExistingSession();
});

// Initialize login form handling
function initializeLoginForm() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Hide any existing messages
            hideMessages();
            
            // Get form data
            const studentId = document.getElementById('studentId').value.trim();
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('remember-me').checked;
            
            // Basic validation
            if (!studentId || !password) {
                showError('Please fill in all required fields.');
                return;
            }
            
            // Validate student ID format (TMEHS followed by numbers)
            const studentIdRegex = /^TMEHS\d{3,}$/;
            if (!studentIdRegex.test(studentId)) {
                showError('Please enter a valid Student ID (e.g., TMEHS001).');
                return;
            }
            
            // Simulate authentication (in real implementation, this would call an API)
            authenticateStudent(studentId, password, rememberMe);
        });
    }
}

// Authenticate student (simulated)
function authenticateStudent(studentId, password, rememberMe) {
    // Show loading state
    const submitButton = document.querySelector('#loginForm button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Signing in...';
    submitButton.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // Mock authentication logic
        // In real implementation, this would validate against a database
        const mockStudents = {
            'TMEHS001': { password: 'password123', name: 'Rahul Sharma', class: '10', section: 'A' },
            'TMEHS002': { password: 'password123', name: 'Priya Patel', class: '9', section: 'B' },
            'TMEHS003': { password: 'password123', name: 'Amit Kumar', class: '8', section: 'C' }
        };
        
        const student = mockStudents[studentId];
        
        if (student && student.password === password) {
            // Authentication successful
            showSuccess('Login successful! Redirecting to dashboard...');
            
            // Store session data
            const sessionData = {
                studentId: studentId,
                name: student.name,
                class: student.class,
                section: student.section,
                loginTime: new Date().toISOString()
            };
            
            if (rememberMe) {
                localStorage.setItem('tmehs_session', JSON.stringify(sessionData));
            } else {
                sessionStorage.setItem('tmehs_session', JSON.stringify(sessionData));
            }
            
            // Redirect to dashboard after a short delay
            setTimeout(() => {
                window.location.href = '/dashboard/dashboard.html';
            }, 1500);
            
        } else {
            // Authentication failed
            showError('Invalid Student ID or Password. Please try again.');
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    }, 1000);
}

// Check for existing session
function checkExistingSession() {
    const sessionData = localStorage.getItem('tmehs_session') || sessionStorage.getItem('tmehs_session');
    
    if (sessionData) {
        try {
            const session = JSON.parse(sessionData);
            const loginTime = new Date(session.loginTime);
            const now = new Date();
            
            // Check if session is still valid (24 hours)
            const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
            
            if (hoursDiff < 24) {
                // Session is still valid, redirect to dashboard
                window.location.href = '/dashboard/dashboard.html';
            } else {
                // Session expired, clear it
                localStorage.removeItem('tmehs_session');
                sessionStorage.removeItem('tmehs_session');
            }
        } catch (error) {
            console.error('Error parsing session data:', error);
            // Clear invalid session data
            localStorage.removeItem('tmehs_session');
            sessionStorage.removeItem('tmehs_session');
        }
    }
}

// Show error message
function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
    }
}

// Show success message
function showSuccess(message) {
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.textContent = message;
        successMessage.classList.remove('hidden');
    }
}

// Hide all messages
function hideMessages() {
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    
    if (errorMessage) errorMessage.classList.add('hidden');
    if (successMessage) successMessage.classList.add('hidden');
}

// Utility function to validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Utility function to validate phone number format
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone);
}

// Export functions for testing
window.TMEHSLogin = {
    authenticateStudent,
    checkExistingSession,
    showError,
    showSuccess,
    hideMessages,
    isValidEmail,
    isValidPhone
};