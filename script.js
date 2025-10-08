// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const navLinksItems = document.querySelectorAll('.nav-links a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous errors
            clearErrors();
            
            // Validate form
            let isValid = true;
            
            // Validate first name
            const firstName = document.getElementById('firstName');
            if (!firstName.value.trim() || firstName.value.trim().length < 2) {
                showError('firstNameError', 'First name must be at least 2 characters long');
                isValid = false;
            }
            
            // Validate last name
            const lastName = document.getElementById('lastName');
            if (!lastName.value.trim() || lastName.value.trim().length < 2) {
                showError('lastNameError', 'Last name must be at least 2 characters long');
                isValid = false;
            }
            
            // Validate email
            const email = document.getElementById('email');
            const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
            if (!email.value.trim() || !emailPattern.test(email.value)) {
                showError('emailError', 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate password
            const password = document.getElementById('password');
            const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
            if (!password.value || password.value.length < 8) {
                showError('passwordError', 'Password must be at least 8 characters long');
                isValid = false;
            } else if (!passwordPattern.test(password.value)) {
                showError('passwordError', 'Password must contain uppercase, lowercase, and number');
                isValid = false;
            }
            
            // Validate confirm password
            const confirmPassword = document.getElementById('confirmPassword');
            if (!confirmPassword.value || confirmPassword.value !== password.value) {
                showError('confirmPasswordError', 'Passwords do not match');
                isValid = false;
            }
            
            // If form is valid, redirect to thank you page
            if (isValid) {
                // Get form data
                const formData = new FormData(contactForm);
                const params = new URLSearchParams();
                
                // Add form data to URL parameters
                for (let [key, value] of formData.entries()) {
                    if (key !== 'password' && key !== 'confirmPassword') {
                        params.append(key, value);
                    }
                }
                
                // Redirect to thank you page with form data
                window.location.href = `thankyou.html?${params.toString()}`;
            }
        });
    }
    
    // Real-time validation
    const inputs = document.querySelectorAll('input[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            // Clear error on input
            const errorElement = document.getElementById(this.id + 'Error');
            if (errorElement) {
                errorElement.style.display = 'none';
            }
        });
    });
});

function validateField(field) {
    const fieldId = field.id;
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    switch (fieldId) {
        case 'firstName':
        case 'lastName':
            if (!value || value.length < 2) {
                isValid = false;
                errorMessage = `${fieldId === 'firstName' ? 'First' : 'Last'} name must be at least 2 characters long`;
            }
            break;
            
        case 'email':
            const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
            if (!value || !emailPattern.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
            break;
            
        case 'password':
            if (!value || value.length < 8) {
                isValid = false;
                errorMessage = 'Password must be at least 8 characters long';
            } else {
                const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
                if (!passwordPattern.test(value)) {
                    isValid = false;
                    errorMessage = 'Password must contain uppercase, lowercase, and number';
                }
            }
            break;
            
        case 'confirmPassword':
            const password = document.getElementById('password').value;
            if (!value || value !== password) {
                isValid = false;
                errorMessage = 'Passwords do not match';
            }
            break;
    }
    
    if (!isValid) {
        showError(fieldId + 'Error', errorMessage);
    } else {
        hideError(fieldId + 'Error');
    }
}

function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function hideError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(error => {
        error.style.display = 'none';
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for form submission
function showLoading() {
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    if (submitBtn) {
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
    }
}

// Add CSS for mobile navigation
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-links {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 70px);
            background: white;
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            padding-top: 2rem;
            transition: left 0.3s ease;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        .nav-links.active {
            left: 0;
        }
        
        .nav-links li {
            margin: 1rem 0;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    }
`;
document.head.appendChild(style);
