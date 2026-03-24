// patient.js - Patient Dashboard Logic

document.addEventListener('DOMContentLoaded', () => {
    const currentUser = JSON.parse(localStorage.getItem('hms_currentUser'));
    if (!currentUser || currentUser.role !== 'patient') return;

    // Navigation
    const navProfile = document.getElementById('nav-profile');
    const navBook = document.getElementById('nav-book');
    const navHistory = document.getElementById('nav-history');

    const profileSec = document.getElementById('profile-section');
    const bookSec = document.getElementById('book-section');
    const historySec = document.getElementById('history-section');

    function switchTab(activeNav, activeSec) {
        [navProfile, navBook, navHistory].forEach(nav => nav.classList.remove('active'));
        [profileSec, bookSec, historySec].forEach(sec => sec.style.display = 'none');
        activeNav.classList.add('active');
        activeSec.style.display = 'block';
    }

    navProfile.addEventListener('click', (e) => { e.preventDefault(); switchTab(navProfile, profileSec); renderProfile(); });
    navBook.addEventListener('click', (e) => { e.preventDefault(); switchTab(navBook, bookSec); renderDoctorSelect(); });
    navHistory.addEventListener('click', (e) => { e.preventDefault(); switchTab(navHistory, historySec); renderHistory(); });

    // Render Profile
    function renderProfile() {
        const profileDiv = document.getElementById('profile-details');
        profileDiv.innerHTML = `
            <p><strong>Name:</strong> ${currentUser.name}</p>
            <p><strong>Username:</strong> ${currentUser.username}</p>
            <p><strong>Age:</strong> ${currentUser.age || 'N/A'}</p>
        `;
    }

    // Book Appointment
    function renderDoctorSelect() {
        const users = getData('hms_users');
        const doctors = users.filter(u => u.role === 'doctor');
        const select = document.getElementById('doctorSelect');
        select.innerHTML = '<option value="">Select a Doctor</option>';
        doctors.forEach(doc => {
            select.innerHTML += `<option value="${doc.id}">${doc.name} - ${doc.specialty}</option>`;
        });
    }

    const bookForm = document.getElementById('bookAppointmentForm');
    if (bookForm) {
        bookForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const docSelect = document.getElementById('doctorSelect');
            const doctorId = parseInt(docSelect.value);
            const doctorName = docSelect.options[docSelect.selectedIndex].text.split(' - ')[0];
            const date = document.getElementById('appointmentDate').value;
            const time = document.getElementById('appointmentTime').value;
            const reason = document.getElementById('reason').value.trim();

            if (!doctorId || !date || !time || !reason) {
                alert("Please fill all fields."); return;
            }

            const appointments = getData('hms_appointments');
            const newAppt = {
                id: generateId(appointments),
                patientId: currentUser.id,
                patientName: currentUser.name,
                doctorId: doctorId,
                doctorName: doctorName,
                date: date,
                time: time,
                reason: reason,
                status: 'Scheduled',
                prescription: ''
            };

            appointments.push(newAppt);
            saveData('hms_appointments', appointments);

            const msg = document.getElementById('bookingMsg');
            msg.textContent = "Appointment booked successfully!";
            bookForm.reset();
            setTimeout(() => msg.textContent = '', 3000);
        });
    }

    // Render History
    function renderHistory() {
        const appointments = getData('hms_appointments');
        const myAppts = appointments.filter(a => a.patientId === currentUser.id);
        const tbody = document.getElementById('appointmentsBody');
        tbody.innerHTML = '';
        
        if (myAppts.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5">No appointments found.</td></tr>';
            return;
        }

        myAppts.forEach(appt => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${appt.doctorName}</td>
                <td>${appt.date}</td>
                <td>${appt.time}</td>
                <td><span class="${appt.status === 'Completed' ? 'success-text' : (appt.status === 'Cancelled' ? 'error-text' : '')}">
                    ${appt.status}</span></td>
                <td>${appt.prescription || '-'}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    // Initial load
    renderProfile();
});
