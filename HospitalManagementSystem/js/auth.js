// auth.js - Handles Login and Session

document.addEventListener('DOMContentLoaded', () => {
    
    // Signup Logic
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('regName').value.trim();
            const age = document.getElementById('regAge').value.trim();
            const username = document.getElementById('regUsername').value.trim();
            const password = document.getElementById('regPassword').value;
            const confirm = document.getElementById('regConfirm').value;
            const msg = document.getElementById('signupMsg');

            if (password !== confirm) {
                msg.textContent = "Passwords do not match.";
                msg.className = "error-text";
                return;
            }

            const users = getData('hms_users');
            if (users.find(u => u.username === username)) {
                msg.textContent = "Username already exists.";
                msg.className = "error-text";
                return;
            }

            users.push({
                id: generateId(users),
                role: 'patient',
                username: username,
                password: password,
                name: name,
                age: parseInt(age)
            });
            saveData('hms_users', users);
            
            msg.textContent = "Account created successfully! Redirecting to login...";
            msg.className = "success-text";
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        });
    }

    // Login Logic
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const role = document.getElementById('role').value;
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const errorMsg = document.getElementById('loginError');

            const users = getData('hms_users');
            const user = users.find(u => u.username === username && u.password === password && u.role === role);

            if (user) {
                // Successful login
                localStorage.setItem('hms_currentUser', JSON.stringify(user));
                // Redirect
                if (role === 'admin') window.location.href = 'admin.html';
                else if (role === 'doctor') window.location.href = 'doctor.html';
                else if (role === 'patient') window.location.href = 'patient.html';
            } else {
                errorMsg.textContent = "Invalid username, password, or role.";
            }
        });
    }

    // Dashboard Logout Logic & Auth Check
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        // Check if user is logged in
        const currentUser = JSON.parse(localStorage.getItem('hms_currentUser'));
        if (!currentUser) {
            window.location.href = 'login.html';
        }

        // Set Welcome Message
        const welcomeMsg = document.getElementById('welcomeMsg');
        if (welcomeMsg) {
            welcomeMsg.textContent = `Welcome, ${currentUser.name}`;
        }

        // Handle Logout
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('hms_currentUser');
            window.location.href = 'login.html';
        });
    }

});
