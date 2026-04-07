// Import Firebase modules
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js';
import { getFirestore, doc, getDoc, setDoc } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js';

// Firebase config - Dev environment
const firebaseConfigDev = {
    apiKey: "AIzaSyDbEJcp5rgCeor5s1w7kP7y1ESXBx1hhtQ",
    authDomain: "rental-30241.firebaseapp.com",
    projectId: "rental-30241",
    storageBucket: "rental-30241.firebasestorage.app",
    messagingSenderId: "166749861478",
    appId: "1:166749861478:web:0cda3df79e2c478cd1dfa7",
    measurementId: "G-QMBLMLSWY0"
};

// Firebase config - Prod environment (REPLACE WITH YOUR PROD CONFIG)
const firebaseConfigProd = {
  apiKey: "AIzaSyA8lam42mpe7xMJN_ul5jnQtlULeM0Og2w",
  authDomain: "rentalprod.firebaseapp.com",
  projectId: "rentalprod",
  storageBucket: "rentalprod.firebasestorage.app",
  messagingSenderId: "88372442129",
  appId: "1:88372442129:web:74ef40b625654d7c7aadb0",
  measurementId: "G-FMJGVEFKVQ"
};


// Determine environment based on hostname
const isProd = window.location.hostname !== 'localhost' && !window.location.hostname.includes('127.0.0.1') && !window.location.hostname.includes('github.io');
const firebaseConfig = isProd ? firebaseConfigProd : firebaseConfigDev;

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const members = ["hani", "Shafeeque", "yassin", "najeeb", "baduru", "fahid", "siyad", "basil", "kuttu", "shuhab", "mishal", "fawaz", "bavutty", "babu", "chuttu", "shamsu", "iqbal", "nihal", "muhammed", "Irfad", "Salman"];
const rentAmount = 100;

// Toast notification function
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.style.display = 'block';
    toast.style.background = type === 'error' ? 'rgba(255, 122, 122, 0.1)' : 'var(--surface-strong)';
    toast.style.borderColor = type === 'error' ? 'var(--danger)' : 'var(--border)';
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    const loginDiv = document.getElementById('login');
    const dashboardDiv = document.getElementById('dashboard');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const yearSelect = document.getElementById('yearSelect');
    const monthSelect = document.getElementById('monthSelect');
    const membersList = document.getElementById('membersList');
    const totalNeeded = document.getElementById('totalNeeded');
    const peoplePaid = document.getElementById('peoplePaid');
    const collected = document.getElementById('collected');
    const dashboardMessage = document.getElementById('dashboardMessage');
    const periodInfo = document.getElementById('periodInfo');

    // Check if logged in
    if (localStorage.getItem('loggedIn') === 'true') {
        showDashboard();
    }

    loginBtn.addEventListener('click', () => {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username === 'admin' && password === 'legends') {
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('userRole', 'admin');
            showDashboard();
        } else if (username === 'legends' && password === 'legends') {
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('userRole', 'viewer');
            showDashboard();
        } else {
            showToast('Invalid credentials', 'error');
        }
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('userRole');
        dashboardDiv.style.display = 'none';
        loginDiv.style.display = 'block';
    });

    yearSelect.addEventListener('change', () => {
        localStorage.setItem('selectedYear', yearSelect.value);
        loadMonthData();
    });
    monthSelect.addEventListener('change', () => {
        localStorage.setItem('selectedMonth', monthSelect.value);
        loadMonthData();
    });

    async function showDashboard() {
        loginDiv.style.display = 'none';
        dashboardDiv.style.display = 'block';
        const role = localStorage.getItem('userRole') || 'admin';
        setAccessState(role);
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.toLocaleString('default', { month: 'long' });

        const savedYear = localStorage.getItem('selectedYear');
        const savedMonth = localStorage.getItem('selectedMonth');

        yearSelect.value = currentYear;
        monthSelect.value = currentMonth;
        await loadMonthData(role);
    }

    async function loadMonthData(role) {
        role = role || localStorage.getItem('userRole') || 'admin';
        const year = yearSelect.value;
        const month = monthSelect.value;
        const key = `${year}-${month}`;
        const docRef = doc(db, 'rentData', 'data');

        try {
            const docSnap = await getDoc(docRef);
            let data = {};
            if (docSnap.exists()) {
                data = docSnap.data();
            }

            if (!data[key]) {
                data[key] = {};
                members.forEach(member => {
                    data[key][member] = false;
                });
                await setDoc(docRef, data);
            }

            membersList.innerHTML = '';
            members.forEach(member => {
                const isPaid = data[key][member] || false;
                const div = document.createElement('div');
                div.className = `member ${isPaid ? 'paid' : 'unpaid'}`;
                div.innerHTML = `
                    <span class="member-name">${member}</span>
                    <div class="status">
                        <span class="status-text">${isPaid ? 'Paid' : 'Unpaid'}</span>
                        <input type="checkbox" ${isPaid ? 'checked' : ''} data-member="${member}" ${role === 'viewer' ? 'disabled' : ''}>
                    </div>
                `;
                membersList.appendChild(div);
            });

            updateSummary(data[key]);
        } catch (error) {
            console.error('Error loading month data:', error);
            showToast('Error loading data. Please check your connection.', 'error');
            // Fallback: show members with default unpaid status
            membersList.innerHTML = '';
            members.forEach(member => {
                const div = document.createElement('div');
                div.className = 'member unpaid';
                div.innerHTML = `
                    <span class="member-name">${member}</span>
                    <div class="status">
                        <span class="status-text">Unpaid</span>
                        <input type="checkbox" data-member="${member}" ${role === 'viewer' ? 'disabled' : ''}>
                    </div>
                `;
                membersList.appendChild(div);
            });
            updateSummary({});
        }
    }

    function updateSummary(monthData) {
        const paid = Object.values(monthData).filter(paid => paid).length;
        totalNeeded.textContent = members.length * rentAmount;
        peoplePaid.textContent = paid;
        collected.textContent = paid * rentAmount;
        periodInfo.textContent = `${monthSelect.value} ${yearSelect.value}`;
    }

    membersList.addEventListener('change', async (e) => {
        if (e.target.type === 'checkbox') {
            const role = localStorage.getItem('userRole') || 'admin';
            if (role === 'viewer') {
                return;
            }
            const member = e.target.dataset.member;
            const year = yearSelect.value;
            const month = monthSelect.value;
            const key = `${year}-${month}`;
            const docRef = doc(db, 'rentData', 'data');

            try {
                const docSnap = await getDoc(docRef);
                let data = docSnap.data();
                data[key][member] = e.target.checked;
                await setDoc(docRef, data);

                const row = e.target.closest('.member');
                if (row) {
                    row.className = `member ${e.target.checked ? 'paid' : 'unpaid'}`;
                    const statusText = row.querySelector('.status-text');
                    if (statusText) {
                        statusText.textContent = e.target.checked ? 'Paid' : 'Unpaid';
                    }
                }

                updateSummary(data[key]);
            } catch (error) {
                console.error('Error saving data:', error);
                showToast('Error saving data. Please check your connection.', 'error');
                // Revert the checkbox
                e.target.checked = !e.target.checked;
            }
        }
    });

    function setAccessState(role) {
        if (role === 'viewer') {
            dashboardMessage.textContent = 'Read-only view: you can see who paid, but cannot edit payment status.';
            // saveBtn.disabled = true;
            // saveBtn.classList.add('disabled-button');
            // saveBtn.textContent = 'View Only';
            monthSelect.disabled = false;
        } else {
            dashboardMessage.textContent = 'Select a month and update paid members.';
            // saveBtn.disabled = false;
            // saveBtn.classList.remove('disabled-button');
        //  saveBtn.textContent = 'Save Changes';
            monthSelect.disabled = false;
        }
    }
});