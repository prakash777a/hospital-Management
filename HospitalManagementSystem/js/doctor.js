// doctor.js - Doctor Dashboard Logic

document.addEventListener('DOMContentLoaded', () => {
    const currentUser = JSON.parse(localStorage.getItem('hms_currentUser'));
    if (!currentUser || currentUser.role !== 'doctor') return;

    function renderAppointments() {
        const appointments = getData('hms_appointments');
        const myAppts = appointments.filter(a => a.doctorId === currentUser.id);
        const tbody = document.getElementById('doctorAppointmentsBody');
        tbody.innerHTML = '';

        if (myAppts.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6">No appointments found.</td></tr>';
            return;
        }

        myAppts.forEach(appt => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${appt.patientName}</td>
                <td>${appt.date}</td>
                <td>${appt.time}</td>
                <td>${appt.reason}</td>
                <td>${appt.status}</td>
                <td style="display: flex; gap: 0.5rem;">
                    <button class="btn btn-secondary history-btn" data-patientid="${appt.patientId}" data-patientname="${appt.patientName}">History</button>
                    <button class="btn btn-primary update-btn" data-id="${appt.id}" 
                            data-status="${appt.status}" data-presc="${appt.prescription}">
                        Update
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        // Attach event listeners to all update buttons
        document.querySelectorAll('.update-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                openModal(this.dataset.id, this.dataset.status, this.dataset.presc);
            });
        });

        // Attach event listeners to history buttons
        document.querySelectorAll('.history-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                openHistoryModal(this.dataset.patientid, this.dataset.patientname);
            });
        });
    }

    // Modals
    const modal = document.getElementById("prescriptionModal");
    const historyModal = document.getElementById("historyModal");
    const closeBtn = document.querySelector(".close");
    const closeHistoryBtn = document.querySelector(".close-history");
    
    if(closeBtn) closeBtn.onclick = () => modal.style.display = "none";
    if(closeHistoryBtn) closeHistoryBtn.onclick = () => historyModal.style.display = "none";

    window.onclick = function(event) {
        if (event.target == modal) modal.style.display = "none";
        if (event.target == historyModal) historyModal.style.display = "none";
    }

    function openHistoryModal(patientIdStr, patientName) {
        const pId = parseInt(patientIdStr);
        document.getElementById('historyPatientName').textContent = `Medical History: ${patientName}`;
        
        const allAppointments = getData('hms_appointments');
        // Get all completed appointments for this patient
        const patientHistory = allAppointments.filter(a => a.patientId === pId && a.status === 'Completed');
        
        const historyBody = document.getElementById('historyBody');
        historyBody.innerHTML = '';
        
        if (patientHistory.length === 0) {
            historyBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No previous medical history found.</td></tr>';
        } else {
            patientHistory.forEach(h => {
                historyBody.innerHTML += `
                    <tr>
                        <td>${h.date}</td>
                        <td>${h.doctorName}</td>
                        <td>${h.reason}</td>
                        <td>${h.prescription || '-'}</td>
                        <td><span class="success-text">${h.status}</span></td>
                    </tr>
                `;
            });
        }
        historyModal.style.display = "block";
    }

    function openModal(id, status, prescription) {
        document.getElementById('appId').value = id;
        document.getElementById('appStatus').value = status;
        document.getElementById('prescriptionNotes').value = prescription === 'undefined' ? '' : prescription;
        modal.style.display = "block";
    }

    // Form Subject Modal
    const pForm = document.getElementById('prescriptionForm');
    if (pForm) {
        pForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const appId = parseInt(document.getElementById('appId').value);
            const status = document.getElementById('appStatus').value;
            const presc = document.getElementById('prescriptionNotes').value.trim();

            const appointments = getData('hms_appointments');
            const index = appointments.findIndex(a => a.id === appId);
            if (index !== -1) {
                appointments[index].status = status;
                appointments[index].prescription = presc;
                saveData('hms_appointments', appointments);
                alert("Appointment updated successfully!");
                modal.style.display = "none";
                renderAppointments();
            }
        });
    }

    // Initial Load
    renderAppointments();
});
