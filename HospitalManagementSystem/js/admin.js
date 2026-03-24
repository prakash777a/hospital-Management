// admin.js - Admin Dashboard Logic

document.addEventListener('DOMContentLoaded', () => {
    const currentUser = JSON.parse(localStorage.getItem('hms_currentUser'));
    if (!currentUser || currentUser.role !== 'admin') return;

    // Navigation
    const navOverview = document.getElementById('nav-dashboard');
    const navDoctors = document.getElementById('nav-doctors');
    const navPatients = document.getElementById('nav-patients');
    const navAppointments = document.getElementById('nav-appointments');

    const secOverview = document.getElementById('overview-section');
    const secDoctors = document.getElementById('doctors-section');
    const secPatients = document.getElementById('patients-section');
    const secAppointments = document.getElementById('appointments-section');

    function switchTab(activeNav, activeSec) {
        [navOverview, navDoctors, navPatients, navAppointments].forEach(nav => nav.classList.remove('active'));
        [secOverview, secDoctors, secPatients, secAppointments].forEach(sec => sec.style.display = 'none');
        activeNav.classList.add('active');
        activeSec.style.display = 'block';
    }

    navOverview.addEventListener('click', (e) => { e.preventDefault(); switchTab(navOverview, secOverview); loadOverview(); });
    navDoctors.addEventListener('click', (e) => { e.preventDefault(); switchTab(navDoctors, secDoctors); renderDoctors(); });
    navPatients.addEventListener('click', (e) => { e.preventDefault(); switchTab(navPatients, secPatients); renderPatients(); });
    navAppointments.addEventListener('click', (e) => { e.preventDefault(); switchTab(navAppointments, secAppointments); renderAppointments(); });

    // Overview stats
    function loadOverview() {
        const users = getData('hms_users');
        const appointments = getData('hms_appointments');
        
        document.getElementById('totalDoctors').textContent = users.filter(u => u.role === 'doctor').length;
        document.getElementById('totalPatients').textContent = users.filter(u => u.role === 'patient').length;
        document.getElementById('totalAppointments').textContent = appointments.length;
    }

    // Doctors Section
    function renderDoctors() {
        const users = getData('hms_users');
        const doctors = users.filter(u => u.role === 'doctor');
        const tbody = document.getElementById('adminDoctorsBody');
        tbody.innerHTML = '';
        
        doctors.forEach(doc => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${doc.name}</td>
                <td>${doc.specialty}</td>
                <td>${doc.username}</td>
                <td><button class="btn btn-danger delete-user" data-id="${doc.id}">Delete</button></td>
            `;
            tbody.appendChild(tr);
        });

        attachDeleteUserListeners(renderDoctors);
    }

    // Add Doctor form
    const addDoctorForm = document.getElementById('addDoctorForm');
    if (addDoctorForm) {
        addDoctorForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('docName').value.trim();
            const specialty = document.getElementById('docSpecialty').value.trim();
            const username = document.getElementById('docUsername').value.trim();
            const password = document.getElementById('docPassword').value;

            const users = getData('hms_users');
            if (users.find(u => u.username === username)) {
                alert("Username already exists!"); return;
            }

            users.push({
                id: generateId(users),
                role: 'doctor',
                username, password, name, specialty
            });
            saveData('hms_users', users);
            alert("Doctor added successfully!");
            addDoctorForm.reset();
            renderDoctors();
            loadOverview();
        });
    }

    // Patients Section
    function renderPatients() {
        const users = getData('hms_users');
        const patients = users.filter(u => u.role === 'patient');
        const tbody = document.getElementById('adminPatientsBody');
        tbody.innerHTML = '';
        
        patients.forEach(pat => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${pat.name}</td>
                <td>${pat.age || '-'}</td>
                <td>${pat.username}</td>
                <td><button class="btn btn-danger delete-user" data-id="${pat.id}">Delete</button></td>
            `;
            tbody.appendChild(tr);
        });

        attachDeleteUserListeners(renderPatients);
    }

    function attachDeleteUserListeners(callback) {
        document.querySelectorAll('.delete-user').forEach(btn => {
            btn.addEventListener('click', function() {
                if(confirm("Are you sure you want to delete this user?")) {
                    const id = parseInt(this.dataset.id);
                    let users = getData('hms_users');
                    users = users.filter(u => u.id !== id);
                    saveData('hms_users', users);
                    callback();
                    loadOverview();
                }
            });
        });
    }

    // Appointments Section
    function renderAppointments() {
        const appointments = getData('hms_appointments');
        const tbody = document.getElementById('adminAppointmentsBody');
        tbody.innerHTML = '';

        if(appointments.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5">No appointments.</td></tr>';
            return;
        }
        
        appointments.forEach(appt => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${appt.patientName}</td>
                <td>${appt.doctorName}</td>
                <td>${appt.date} at ${appt.time}</td>
                <td>${appt.status}</td>
                <td><button class="btn btn-danger delete-appt" data-id="${appt.id}">Delete</button></td>
            `;
            tbody.appendChild(tr);
        });

        document.querySelectorAll('.delete-appt').forEach(btn => {
            btn.addEventListener('click', function() {
                if(confirm("Are you sure you want to delete this appointment?")) {
                    const id = parseInt(this.dataset.id);
                    let apps = getData('hms_appointments');
                    apps = apps.filter(a => a.id !== id);
                    saveData('hms_appointments', apps);
                    renderAppointments();
                    loadOverview();
                }
            });
        });
    }

    // Initial Load
    loadOverview();
});
