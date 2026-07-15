/* ============================================================
   ComputerAcademy — Main Script
   ============================================================ */

(function () {
    'use strict';

    // =====================
    // MOBILE NAV TOGGLE
    // =====================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });

        // Close on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
            });
        });
    }

    // =====================
    // PASSWORD VISIBILITY TOGGLE
    // =====================
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const input = document.getElementById(targetId);
            if (!input) return;

            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            btn.textContent = isPassword ? '🙈' : '👁️';
        });
    });

    // =====================
    // PASSWORD STRENGTH METER
    // =====================
    const regPassword = document.getElementById('regPassword');
    const strengthDiv = document.querySelector('.password-strength');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');

    if (regPassword) {
        regPassword.addEventListener('input', () => {
            const val = regPassword.value;
            if (!val) {
                strengthDiv.hidden = true;
                return;
            }
            strengthDiv.hidden = false;

            const score = getPasswordStrength(val);
            let width, color, label;

            switch (score) {
                case 0:
                case 1:
                    width = '25%';
                    color = '#e17055';
                    label = 'Weak — add more characters';
                    break;
                case 2:
                    width = '50%';
                    color = '#fdcb6e';
                    label = 'Fair — add numbers & symbols';
                    break;
                case 3:
                    width = '75%';
                    color = '#00cec9';
                    label = 'Good — almost there!';
                    break;
                case 4:
                    width = '100%';
                    color = '#00b894';
                    label = 'Strong — great password!';
                    break;
                default:
                    width = '0%';
                    color = '#e17055';
                    label = 'Weak — add more characters';
            }

            strengthFill.style.width = width;
            strengthFill.style.background = color;
            strengthText.textContent = label;
            strengthText.style.color = color;
        });
    }

    function getPasswordStrength(pw) {
        let score = 0;
        if (pw.length >= 8) score++;
        if (pw.length >= 12) score++;
        if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
        if (/\d/.test(pw)) score++;
        if (/[^A-Za-z0-9]/.test(pw)) score++;
        return Math.min(4, Math.floor(score * 0.8)); // clamp 0-4
    }

    // =====================
    // VALIDATION HELPERS
    // =====================
    function showError(fieldId, message) {
        const el = document.getElementById(fieldId);
        const input = document.querySelector(`#${fieldId.replace('Error', '')}, [name="${fieldId.replace('Error', '')}"]`);
        if (el) el.textContent = message;
        if (input) input.classList.add('error');
    }

    function clearError(fieldId) {
        const el = document.getElementById(fieldId);
        if (el) el.textContent = '';
        // Find the associated input
        let inputId = fieldId.replace('Error', '');
        // Map special cases
        const input = document.getElementById(inputId);
        if (input) input.classList.remove('error');
    }

    function clearAllErrors(form) {
        form.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        form.querySelectorAll('input.error').forEach(el => el.classList.remove('error'));
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // =====================
    // LOGIN FORM
    // =====================
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        // Real-time clear on input
        document.getElementById('loginEmail').addEventListener('input', () => clearError('loginEmailError'));
        document.getElementById('loginPassword').addEventListener('input', () => clearError('loginPasswordError'));

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearAllErrors(loginForm);

            let valid = true;
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;

            if (!email) {
                showError('loginEmailError', 'Email is required.');
                valid = false;
            } else if (!isValidEmail(email)) {
                showError('loginEmailError', 'Please enter a valid email address.');
                valid = false;
            }

            if (!password) {
                showError('loginPasswordError', 'Password is required.');
                valid = false;
            } else if (password.length < 6) {
                showError('loginPasswordError', 'Password must be at least 6 characters.');
                valid = false;
            }

            if (!valid) return;

            // Simulate login
            simulateSubmit(loginForm, 'loginSuccess', 'Login');
        });
    }

    // =====================
    // REGISTER FORM
    // =====================
    const registerForm = document.getElementById('registerForm');

    if (registerForm) {
        // Real-time clears
        const regFields = ['regName', 'regEmail', 'regUsername', 'regPassword', 'regConfirmPassword'];
        regFields.forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.addEventListener('input', () => clearError(id + 'Error'));
            }
        });

        // Clear terms error on change
        const regTerms = document.getElementById('regTerms');
        if (regTerms) {
            regTerms.addEventListener('change', () => clearError('regTermsError'));
        }

        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearAllErrors(registerForm);

            let valid = true;
            const name = document.getElementById('regName').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const username = document.getElementById('regUsername').value.trim();
            const password = document.getElementById('regPassword').value;
            const confirm = document.getElementById('regConfirmPassword').value;
            const terms = document.getElementById('regTerms').checked;

            // Name
            if (!name) {
                showError('regNameError', 'Full name is required.');
                valid = false;
            } else if (name.length < 2) {
                showError('regNameError', 'Name must be at least 2 characters.');
                valid = false;
            }

            // Email
            if (!email) {
                showError('regEmailError', 'Email is required.');
                valid = false;
            } else if (!isValidEmail(email)) {
                showError('regEmailError', 'Please enter a valid email address.');
                valid = false;
            }

            // Username
            if (!username) {
                showError('regUsernameError', 'Username is required.');
                valid = false;
            } else if (username.length < 3) {
                showError('regUsernameError', 'Username must be at least 3 characters.');
                valid = false;
            } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
                showError('regUsernameError', 'Only letters, numbers, and underscores allowed.');
                valid = false;
            }

            // Password
            if (!password) {
                showError('regPasswordError', 'Password is required.');
                valid = false;
            } else if (password.length < 8) {
                showError('regPasswordError', 'Password must be at least 8 characters.');
                valid = false;
            } else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
                showError('regPasswordError', 'Password must include both uppercase and lowercase letters.');
                valid = false;
            } else if (!/\d/.test(password)) {
                showError('regPasswordError', 'Password must include at least one number.');
                valid = false;
            }

            // Confirm password
            if (!confirm) {
                showError('regConfirmPasswordError', 'Please confirm your password.');
                valid = false;
            } else if (password !== confirm) {
                showError('regConfirmPasswordError', 'Passwords do not match.');
                valid = false;
            }

            // Terms
            if (!terms) {
                showError('regTermsError', 'You must agree to the Terms of Service.');
                valid = false;
            }

            if (!valid) return;

            // Simulate registration
            simulateSubmit(registerForm, 'registerSuccess', 'Register');
        });
    }

    // =====================
    // SIMULATE FORM SUBMISSION
    // =====================
    function simulateSubmit(form, successId, action) {
        const btn = form.querySelector('button[type="submit"]');
        const btnText = btn.querySelector('.btn-text');
        const btnSpinner = btn.querySelector('.btn-spinner');

        // Show loading
        btn.classList.add('loading');
        btn.disabled = true;

        // Simulate network delay
        setTimeout(() => {
            btn.classList.remove('loading');
            btn.disabled = false;

            // Hide the form, show success
            form.hidden = true;

            const successEl = document.getElementById(successId);
            if (successEl) {
                successEl.hidden = false;
            }

            // Log (in a real app this would be an API call)
            console.log(`[ComputerAcademy] ${action} form submitted successfully.`);
        }, 1500);
    }

    // =====================
    // SMOOTH SCROLL FOR SAFARI
    // =====================
    // (CSS handles most browsers with scroll-behavior: smooth)

    console.log('💻 ComputerAcademy — ready!');
})();
