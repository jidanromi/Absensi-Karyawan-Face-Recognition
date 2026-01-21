// ===== DATA STORAGE =====
class DataStorage {
    constructor() {
        this.EMPLOYEES_KEY = 'attendance_employees';
        this.ATTENDANCE_KEY = 'attendance_records';
        this.ADMIN_KEY = 'admin_credentials';
        this.initializeData();
    }

    initializeData() {
        // Initialize admin credentials if not exists
        if (!localStorage.getItem(this.ADMIN_KEY)) {
            const defaultAdmin = {
                username: 'admin',
                password: 'admin123'
            };
            localStorage.setItem(this.ADMIN_KEY, JSON.stringify(defaultAdmin));
        }

        // Initialize sample employees if not exists
        if (!localStorage.getItem(this.EMPLOYEES_KEY)) {
            const sampleEmployees = [
                {
                    id: 'EMP001',
                    name: 'Ahmad Fauzi',
                    position: 'Manager IT',
                    email: 'ahmad.fauzi@company.com',
                    phone: '081234567890',
                    photo: null
                },
                {
                    id: 'EMP002',
                    name: 'Siti Nurhaliza',
                    position: 'Staff HRD',
                    email: 'siti.nurhaliza@company.com',
                    phone: '081234567891',
                    photo: null
                },
                {
                    id: 'EMP003',
                    name: 'Budi Santoso',
                    position: 'Staff Finance',
                    email: 'budi.santoso@company.com',
                    phone: '081234567892',
                    photo: null
                }
            ];
            this.saveEmployees(sampleEmployees);
        }

        // Initialize attendance records if not exists
        if (!localStorage.getItem(this.ATTENDANCE_KEY)) {
            localStorage.setItem(this.ATTENDANCE_KEY, JSON.stringify([]));
        }
    }

    // Employee Management
    getEmployees() {
        const data = localStorage.getItem(this.EMPLOYEES_KEY);
        return data ? JSON.parse(data) : [];
    }

    saveEmployees(employees) {
        localStorage.setItem(this.EMPLOYEES_KEY, JSON.stringify(employees));
    }

    addEmployee(employee) {
        const employees = this.getEmployees();
        employees.push(employee);
        this.saveEmployees(employees);
    }

    updateEmployee(employeeId, updates) {
        const employees = this.getEmployees();
        const index = employees.findIndex(emp => emp.id === employeeId);
        if (index !== -1) {
            employees[index] = { ...employees[index], ...updates };
            this.saveEmployees(employees);
        }
    }

    deleteEmployee(employeeId) {
        const employees = this.getEmployees();
        const filtered = employees.filter(emp => emp.id !== employeeId);
        this.saveEmployees(filtered);
    }

    getEmployeeById(employeeId) {
        const employees = this.getEmployees();
        return employees.find(emp => emp.id === employeeId);
    }

    // Attendance Management
    getAttendance() {
        const data = localStorage.getItem(this.ATTENDANCE_KEY);
        return data ? JSON.parse(data) : [];
    }

    saveAttendance(records) {
        localStorage.setItem(this.ATTENDANCE_KEY, JSON.stringify(records));
    }

    addAttendance(record) {
        const records = this.getAttendance();
        records.push(record);
        this.saveAttendance(records);
    }

    // Admin Credentials
    getAdminCredentials() {
        const data = localStorage.getItem(this.ADMIN_KEY);
        return data ? JSON.parse(data) : null;
    }

    // Export/Import
    exportAllData() {
        return {
            employees: this.getEmployees(),
            attendance: this.getAttendance(),
            exportDate: new Date().toISOString()
        };
    }

    importData(data) {
        if (data.employees) this.saveEmployees(data.employees);
        if (data.attendance) this.saveAttendance(data.attendance);
    }
}

const storage = new DataStorage();

// ===== GEOLOCATION =====
class LocationService {
    constructor() {
        this.currentLocation = null;
        this.startTracking();
    }

    startTracking() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.currentLocation = {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    };
                    this.updateLocationDisplay();
                    this.reverseGeocode();
                },
                (error) => {
                    console.error('Geolocation error:', error);
                    this.updateLocationDisplay('Lokasi tidak tersedia');
                }
            );
        } else {
            this.updateLocationDisplay('Browser tidak mendukung geolokasi');
        }
    }

    async reverseGeocode() {
        if (!this.currentLocation) return;

        const { latitude, longitude } = this.currentLocation;

        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();

            const address = data.display_name || `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
            this.updateLocationDisplay(address);
        } catch (error) {
            console.error('Reverse geocoding error:', error);
            this.updateLocationDisplay(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
        }
    }

    updateLocationDisplay(address = null) {
        const locationElement = document.getElementById('currentLocation');
        if (locationElement) {
            if (address) {
                locationElement.textContent = address;
            } else if (this.currentLocation) {
                const { latitude, longitude } = this.currentLocation;
                locationElement.textContent = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
            } else {
                locationElement.textContent = 'Mendeteksi...';
            }
        }
    }

    getLocationString() {
        if (!this.currentLocation) return 'Lokasi tidak tersedia';

        const locationElement = document.getElementById('currentLocation');
        return locationElement ? locationElement.textContent :
            `${this.currentLocation.latitude.toFixed(6)}, ${this.currentLocation.longitude.toFixed(6)}`;
    }

    getCoordinates() {
        if (!this.currentLocation) return null;
        return `${this.currentLocation.latitude.toFixed(6)}, ${this.currentLocation.longitude.toFixed(6)}`;
    }
}

const locationService = new LocationService();

// ===== TIME SERVICE =====
class TimeService {
    constructor() {
        this.updateTime();
        setInterval(() => this.updateTime(), 1000);
    }

    updateTime() {
        const now = new Date();

        const timeElement = document.getElementById('currentTime');
        if (timeElement) {
            timeElement.textContent = now.toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
        }

        const dateElement = document.getElementById('currentDate');
        if (dateElement) {
            dateElement.textContent = now.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
        }
    }

    getCurrentDateTime() {
        const now = new Date();
        return {
            date: now.toLocaleDateString('id-ID'),
            time: now.toLocaleTimeString('id-ID'),
            timestamp: now.toISOString()
        };
    }
}

const timeService = new TimeService();

// ===== CAMERA & FACE DETECTION =====
let cameraStream = null;
let faceDetectionModel = null;
let detectionInterval = null;

async function initCamera() {
    const video = document.getElementById('cameraVideo');
    const statusElement = document.getElementById('faceDetectionStatus');

    try {
        // Request camera access
        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: 'user',
                width: { ideal: 640 },
                height: { ideal: 480 }
            }
        });

        video.srcObject = cameraStream;

        // Load face detection model
        if (statusElement) {
            statusElement.textContent = 'Loading face detection model...';
        }

        // Load BlazeFace model
        faceDetectionModel = await blazeface.load();

        if (statusElement) {
            statusElement.textContent = 'Ready! Position your face in the camera';
        }

        // Start face detection
        startFaceDetection();

    } catch (error) {
        console.error('Camera error:', error);
        alert('Gagal mengakses kamera. Pastikan Anda memberikan izin akses kamera.');
        if (statusElement) {
            statusElement.textContent = 'Camera access denied';
        }
    }
}

async function startFaceDetection() {
    const video = document.getElementById('cameraVideo');
    const statusElement = document.getElementById('faceDetectionStatus');

    if (!faceDetectionModel || !video) return;

    detectionInterval = setInterval(async () => {
        try {
            const predictions = await faceDetectionModel.estimateFaces(video, false);

            if (predictions.length > 0) {
                if (statusElement) {
                    statusElement.textContent = `✓ ${predictions.length} wajah terdeteksi`;
                    statusElement.style.color = 'var(--success)';
                }
            } else {
                if (statusElement) {
                    statusElement.textContent = 'Tidak ada wajah terdeteksi';
                    statusElement.style.color = 'var(--warning)';
                }
            }
        } catch (error) {
            console.error('Face detection error:', error);
        }
    }, 500);
}

function stopCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }

    if (detectionInterval) {
        clearInterval(detectionInterval);
        detectionInterval = null;
    }

    const video = document.getElementById('cameraVideo');
    if (video) {
        video.srcObject = null;
    }
}

async function capturePhoto() {
    const video = document.getElementById('cameraVideo');
    const canvas = document.getElementById('cameraCanvas');

    if (!video || !canvas) return;

    // Set canvas size to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert to base64
    const photoData = canvas.toDataURL('image/jpeg', 0.8);

    // Show employee selection modal
    showEmployeeSelectionModal(photoData);
}

function showEmployeeSelectionModal(photoData) {
    const employees = storage.getEmployees();

    if (employees.length === 0) {
        alert('Belum ada karyawan terdaftar!');
        return;
    }

    // Create modal HTML
    const modalHTML = `
        <div id="employeeSelectionModal" class="modal active">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Pilih Karyawan</h3>
                    <button class="btn-close" onclick="closeEmployeeSelectionModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div style="padding: var(--spacing-lg);">
                    <div class="photo-preview" style="display: block; text-align: center; margin-bottom: var(--spacing-lg);">
                        <img src="${photoData}" alt="Captured Photo" style="max-width: 300px; border-radius: var(--radius-md);">
                    </div>
                    <div class="form-group">
                        <label>Pilih Nama Karyawan</label>
                        <select id="selectedEmployeeId" class="form-control">
                            <option value="">-- Pilih Karyawan --</option>
                            ${employees.map(emp => `<option value="${emp.id}">${emp.name} (${emp.id})</option>`).join('')}
                        </select>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" onclick="closeEmployeeSelectionModal()">Batal</button>
                        <button class="btn btn-primary" onclick="confirmAttendance('${photoData}')">
                            <i class="fas fa-check"></i> Konfirmasi Absensi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Remove existing modal if any
    const existingModal = document.getElementById('employeeSelectionModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closeEmployeeSelectionModal() {
    const modal = document.getElementById('employeeSelectionModal');
    if (modal) {
        modal.remove();
    }
}

function confirmAttendance(photoData) {
    const selectElement = document.getElementById('selectedEmployeeId');
    const employeeId = selectElement.value;

    if (!employeeId) {
        alert('Silakan pilih karyawan terlebih dahulu!');
        return;
    }

    const employee = storage.getEmployeeById(employeeId);

    if (!employee) {
        alert('Karyawan tidak ditemukan!');
        return;
    }

    const dateTime = timeService.getCurrentDateTime();
    const location = locationService.getLocationString();
    const coordinates = locationService.getCoordinates();

    const attendanceRecord = {
        employeeId: employee.id,
        employeeName: employee.name,
        date: dateTime.date,
        time: dateTime.time,
        timestamp: dateTime.timestamp,
        location: location,
        coordinates: coordinates,
        photo: photoData
    };

    storage.addAttendance(attendanceRecord);

    // Close selection modal
    closeEmployeeSelectionModal();

    // Stop camera
    stopCamera();

    // Show success modal
    showSuccessModal(employee, dateTime, location);
}

function showSuccessModal(employee, dateTime, location) {
    const modal = document.getElementById('successModal');
    const title = document.getElementById('successTitle');
    const message = document.getElementById('successMessage');

    title.textContent = 'Absensi Berhasil!';
    message.innerHTML = `
        <p><strong>Nama:</strong> ${employee.name}</p>
        <p><strong>ID:</strong> ${employee.id}</p>
        <p><strong>Jabatan:</strong> ${employee.position}</p>
        <p><strong>Tanggal:</strong> ${dateTime.date}</p>
        <p><strong>Waktu:</strong> ${dateTime.time}</p>
        <p><strong>Lokasi:</strong> ${location}</p>
    `;

    modal.classList.add('active');
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
    showPage('loginPage');
}

// ===== PAGE NAVIGATION =====
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Initialize page-specific features
    if (pageId === 'scanPage') {
        setTimeout(() => initCamera(), 300);
    } else if (pageId === 'adminPage') {
        loadAdminDashboard();
    } else {
        // Stop camera when leaving scan page
        stopCamera();
    }
}

// ===== LOGIN =====
function switchLoginTab(tab) {
    // Update tab buttons
    document.querySelectorAll('.login-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.tab-btn').classList.add('active');

    // Update forms
    document.getElementById('employeeLogin').classList.remove('active');
    document.getElementById('adminLogin').classList.remove('active');

    if (tab === 'employee') {
        document.getElementById('employeeLogin').classList.add('active');
    } else {
        document.getElementById('adminLogin').classList.add('active');
    }
}

function handleAdminLogin(event) {
    event.preventDefault();

    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;

    const credentials = storage.getAdminCredentials();

    if (username === credentials.username && password === credentials.password) {
        showPage('adminPage');
        // Clear form
        document.getElementById('adminUsername').value = '';
        document.getElementById('adminPassword').value = '';
    } else {
        alert('Username atau password salah!');
    }
}

function logout() {
    showPage('loginPage');
}

// ===== ADMIN DASHBOARD =====
function loadAdminDashboard() {
    updateDashboardStats();
    loadEmployeesTable();
    loadAttendanceTable();
    loadEmployeeSelect();
}

function updateDashboardStats() {
    const employees = storage.getEmployees();
    const attendance = storage.getAttendance();

    // Total employees
    document.getElementById('totalEmployees').textContent = employees.length;

    // Today's attendance
    const today = new Date().toLocaleDateString('id-ID');
    const todayAttendance = attendance.filter(record => record.date === today);
    document.getElementById('todayAttendance').textContent = todayAttendance.length;

    // Total attendance
    document.getElementById('totalAttendance').textContent = attendance.length;
}

function switchAdminTab(tab) {
    // Update tab buttons
    document.querySelectorAll('.admin-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.tab-btn').classList.add('active');

    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    if (tab === 'employees') {
        document.getElementById('employeesTab').classList.add('active');
        loadEmployeesTable();
    } else if (tab === 'attendance') {
        document.getElementById('attendanceTab').classList.add('active');
        loadAttendanceTable();
    } else if (tab === 'photo-gallery') {
        document.getElementById('qrGeneratorTab').classList.add('active');
        loadEmployeeSelect();
    }
}

// ===== EMPLOYEE MANAGEMENT =====
function loadEmployeesTable() {
    const employees = storage.getEmployees();
    const tbody = document.getElementById('employeesTableBody');

    tbody.innerHTML = '';

    employees.forEach(employee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.position}</td>
            <td>${employee.email}</td>
            <td>${employee.phone}</td>
            <td>
                <button class="btn btn-danger" onclick="deleteEmployee('${employee.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function showAddEmployeeModal() {
    const modal = document.getElementById('addEmployeeModal');
    modal.classList.add('active');
}

function closeAddEmployeeModal() {
    const modal = document.getElementById('addEmployeeModal');
    modal.classList.remove('active');

    // Clear form
    document.getElementById('empId').value = '';
    document.getElementById('empName').value = '';
    document.getElementById('empPosition').value = '';
    document.getElementById('empEmail').value = '';
    document.getElementById('empPhone').value = '';
    document.getElementById('empPhoto').value = '';

    const photoPreview = document.getElementById('photoPreview');
    if (photoPreview) {
        photoPreview.style.display = 'none';
    }
}

function previewEmployeePhoto(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const preview = document.getElementById('photoPreview');
        const img = document.getElementById('photoPreviewImg');

        img.src = e.target.result;
        preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
}

function handleAddEmployee(event) {
    event.preventDefault();

    const photoInput = document.getElementById('empPhoto');
    const photoPreviewImg = document.getElementById('photoPreviewImg');

    const employee = {
        id: document.getElementById('empId').value,
        name: document.getElementById('empName').value,
        position: document.getElementById('empPosition').value,
        email: document.getElementById('empEmail').value,
        phone: document.getElementById('empPhone').value,
        photo: photoPreviewImg.src || null
    };

    // Check if ID already exists
    const existing = storage.getEmployeeById(employee.id);
    if (existing) {
        alert('ID Karyawan sudah ada!');
        return;
    }

    storage.addEmployee(employee);
    closeAddEmployeeModal();
    loadEmployeesTable();
    updateDashboardStats();

    alert('Karyawan berhasil ditambahkan!');
}

function deleteEmployee(employeeId) {
    if (confirm('Apakah Anda yakin ingin menghapus karyawan ini?')) {
        storage.deleteEmployee(employeeId);
        loadEmployeesTable();
        updateDashboardStats();
    }
}

// ===== ATTENDANCE MANAGEMENT =====
function loadAttendanceTable() {
    const attendance = storage.getAttendance();
    const tbody = document.getElementById('attendanceTableBody');

    tbody.innerHTML = '';

    // Sort by timestamp (newest first)
    const sorted = [...attendance].sort((a, b) =>
        new Date(b.timestamp) - new Date(a.timestamp)
    );

    sorted.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${record.date}</td>
            <td>${record.time}</td>
            <td>${record.employeeId}</td>
            <td>${record.employeeName}</td>
            <td>${record.location}</td>
            <td>${record.coordinates || '-'}</td>
        `;
        tbody.appendChild(row);
    });
}

function filterAttendance() {
    const filterDate = document.getElementById('filterDate').value;

    if (!filterDate) {
        loadAttendanceTable();
        return;
    }

    const attendance = storage.getAttendance();
    const tbody = document.getElementById('attendanceTableBody');

    tbody.innerHTML = '';

    const targetDate = new Date(filterDate).toLocaleDateString('id-ID');

    const filtered = attendance.filter(record => record.date === targetDate);

    filtered.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${record.date}</td>
            <td>${record.time}</td>
            <td>${record.employeeId}</td>
            <td>${record.employeeName}</td>
            <td>${record.location}</td>
            <td>${record.coordinates || '-'}</td>
        `;
        tbody.appendChild(row);
    });
}

// ===== EXCEL EXPORT =====
function exportToExcel() {
    const attendance = storage.getAttendance();

    if (attendance.length === 0) {
        alert('Tidak ada data untuk di-export!');
        return;
    }

    // Prepare data for Excel
    const data = attendance.map(record => ({
        'Tanggal': record.date,
        'Waktu': record.time,
        'ID Karyawan': record.employeeId,
        'Nama': record.employeeName,
        'Lokasi': record.location,
        'Koordinat': record.coordinates || '-'
    }));

    // Create worksheet
    const ws = XLSX.utils.json_to_sheet(data);

    // Create workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Absensi');

    // Generate filename with current date
    const filename = `Absensi_${new Date().toISOString().split('T')[0]}.xlsx`;

    // Download
    XLSX.writeFile(wb, filename);
}

// ===== DATA BACKUP =====
function downloadBackup() {
    const data = storage.exportAllData();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `backup_absensi_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// ===== PHOTO GALLERY =====
function loadEmployeeSelect() {
    const employees = storage.getEmployees();
    const select = document.getElementById('employeeSelect');

    select.innerHTML = '<option value="">-- Pilih Karyawan --</option>';

    employees.forEach(employee => {
        const option = document.createElement('option');
        option.value = employee.id;
        option.textContent = `${employee.id} - ${employee.name}`;
        select.appendChild(option);
    });
}

function loadEmployeePhotos() {
    const select = document.getElementById('employeeSelect');
    const employeeId = select.value;

    const employeePhotoInfo = document.getElementById('employeePhotoInfo');
    const attendancePhotos = document.getElementById('attendancePhotos');

    if (!employeeId) {
        employeePhotoInfo.style.display = 'none';
        attendancePhotos.style.display = 'none';
        return;
    }

    const employee = storage.getEmployeeById(employeeId);
    const attendance = storage.getAttendance().filter(record => record.employeeId === employeeId);

    // Show reference photo
    employeePhotoInfo.style.display = 'block';
    const referencePhoto = document.getElementById('referencePhoto');

    if (employee.photo) {
        referencePhoto.innerHTML = `<img src="${employee.photo}" alt="${employee.name}">`;
    } else {
        referencePhoto.innerHTML = '<p class="placeholder-text">Belum ada foto referensi</p>';
    }

    // Show attendance photos
    attendancePhotos.style.display = 'block';
    const photoGallery = document.getElementById('photoGallery');

    const photosWithImages = attendance.filter(record => record.photo);

    if (photosWithImages.length > 0) {
        photoGallery.innerHTML = '';
        photosWithImages.forEach(record => {
            const item = document.createElement('div');
            item.className = 'photo-gallery-item';
            item.innerHTML = `
                <img src="${record.photo}" alt="${record.employeeName}">
                <div class="photo-info">
                    <div>${record.date}</div>
                    <div>${record.time}</div>
                </div>
            `;
            photoGallery.appendChild(item);
        });
    } else {
        photoGallery.innerHTML = '<p class="placeholder-text">Belum ada foto absensi</p>';
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function () {
    console.log('Aplikasi Absensi Face Recognition dimulai...');

    // Set today's date as default for filter
    const filterDate = document.getElementById('filterDate');
    if (filterDate) {
        filterDate.value = new Date().toISOString().split('T')[0];
    }
});
