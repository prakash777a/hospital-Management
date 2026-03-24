// data.js - Handles localStorage initialization and basic DB structure

const initialData = {
    users: [
        { id: 1, role: 'admin', username: 'admin', password: 'admin123', name: 'Super Admin' },
        { id: 2, role: 'doctor', username: 'doctor1', password: 'pass123', name: 'Dr. John Smith', specialty: 'Cardiologist' },
        { id: 3, role: 'doctor', username: 'doctor2', password: 'pass123', name: 'Dr. Sarah Lee', specialty: 'Pediatrician' },
        { id: 4, role: 'patient', username: 'patient1', password: 'pass123', name: 'Alice Brown', age: 30 },
        { id: 5, role: 'patient', username: 'patient2', password: 'pass123', name: 'Bob White', age: 45 }
    ],
    appointments: [
        { id: 1, patientId: 4, patientName: 'Alice Brown', doctorId: 2, doctorName: 'Dr. John Smith', date: '2026-03-30', time: '10:00', reason: 'Regular checkup', status: 'Scheduled', prescription: '' },
        { id: 2, patientId: 5, patientName: 'Bob White', doctorId: 3, doctorName: 'Dr. Sarah Lee', date: '2026-04-02', time: '14:30', reason: 'Fever', status: 'Completed', prescription: 'Take Paracetamol' },
        { id: 3, patientId: 4, patientName: 'Alice Brown', doctorId: 2, doctorName: 'Dr. John Smith', date: '2025-11-15', time: '09:00', reason: 'High Blood Pressure Check', status: 'Completed', prescription: 'Lisinopril 10mg daily' },
        { id: 4, patientId: 4, patientName: 'Alice Brown', doctorId: 2, doctorName: 'Dr. John Smith', date: '2025-12-20', time: '11:15', reason: 'Chest pain follow-up', status: 'Completed', prescription: 'Aspirin, rest and avoid stress' },
        { id: 5, patientId: 5, patientName: 'Bob White', doctorId: 3, doctorName: 'Dr. Sarah Lee', date: '2026-01-10', time: '13:00', reason: 'Routine vaccination', status: 'Completed', prescription: 'Flu vaccine administered' }
    ]
};

// Initialize DB if not exists
function initDB() {
    if (!localStorage.getItem('hms_users') || !localStorage.getItem('v2_seeded')) {
        localStorage.setItem('hms_users', JSON.stringify(initialData.users));
        localStorage.setItem('hms_appointments', JSON.stringify(initialData.appointments));
        localStorage.setItem('v2_seeded', 'true');
    }
}

// Helper to get Data
function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

// Helper to save Data
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Generate new ID
function generateId(dataArray) {
    return dataArray.length > 0 ? Math.max(...dataArray.map(item => item.id)) + 1 : 1;
}

// Run init on load
initDB();
