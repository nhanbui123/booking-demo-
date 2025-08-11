document.addEventListener('DOMContentLoaded', () => {

    // --- CƠ SỞ DỮ LIỆU MẪU ---
    const doctors = [
        { 
            id: 1, 
            name: "BS. Phạm Thu Giang", 
            clinic: "Clinic D, Q.7",
            rating: 4.9,
            services: ["Điều trị sẹo rỗ", "Chăm sóc da sau laser"],
            availableTimes: ["09:00", "10:30", "14:00", "15:30"]
        },
        { 
            id: 2, 
            name: "BS. Lê Minh An", 
            clinic: "Clinic A, Q.1",
            rating: 4.9,
            services: ["Tạo đường nét tự nhiên", "Điều trị nám"],
            availableTimes: ["09:00", "10:30", "17:00"]
        },
        { 
            id: 3, 
            name: "BS. Trần Hoàng Khang", 
            clinic: "Clinic B, Q.3",
            rating: 4.8,
            services: ["Điều trị mụn", "Điều trị sẹo rỗ", "Trẻ hóa da"],
            availableTimes: ["14:00", "15:30", "17:00", "19:00"]
        },
        { 
            id: 4, 
            name: "BS. Nguyễn Thị Mai", 
            clinic: "Clinic C, Q.10",
            rating: 5.0,
            services: ["Tạo đường nét tự nhiên", "Chăm sóc da sau laser", "Điều trị mụn"],
            availableTimes: ["09:00", "10:30", "14:00", "19:00"]
        }
    ];

    // --- LẤY CÁC ELEMENT TỪ HTML ---
    const serviceSelect = document.getElementById('service-select');
    const doctorSelect = document.getElementById('doctor-select');
    const doctorListDiv = document.getElementById('doctor-list');
    const timeSlotSection = document.getElementById('time-slot-section');
    const timeGrid = document.getElementById('time-grid');
    const confirmBtn = document.getElementById('confirm-booking-btn');

    // --- BIẾN LƯU TRẠNG THÁI ---
    let selectedDoctorId = null;
    let selectedTime = null;

    // --- CÁC HÀM KHỞI TẠO VÀ HIỂN THỊ ---

    function populateDropdown(selectElement, items, options = {}) {
        selectElement.innerHTML = `<option value="">${options.placeholder}</option>`;
        items.forEach(item => {
            const option = document.createElement('option');
            option.value = options.valueKey ? item[options.valueKey] : item;
            option.textContent = options.textKey ? item[options.textKey] : item;
            selectElement.appendChild(option);
        });
    }

    function displayDoctors(doctorData) {
        doctorListDiv.innerHTML = '';
        if (doctorData.length === 0) {
            doctorListDiv.innerHTML = '<p>Không tìm thấy bác sĩ phù hợp.</p>';
            return;
        }
        doctorData.forEach(doctor => {
            const card = document.createElement('div');
            card.className = 'doctor-card';
            card.dataset.doctorId = doctor.id;
            if (doctor.id === selectedDoctorId) {
                card.classList.add('selected');
            }
            
            card.innerHTML = `
                <div class="doctor-header">
                    <div class="doctor-avatar"></div>
                    <div class="doctor-info">
                        <h3>${doctor.name} - ⭐ ${doctor.rating}</h3>
                        <p>${doctor.clinic}</p>
                    </div>
                </div>
                <div class="doctor-services">
                    ${doctor.services.map(s => `<span class="service-tag">${s}</span>`).join('')}
                </div>
                <div class="doctor-action">
                    <button class="select-doctor-btn" data-doctor-id="${doctor.id}">Chọn & xem giờ</button>
                </div>
            `;
            doctorListDiv.appendChild(card);
        });
    }

    function displayTimeSlots(doctor) {
        timeGrid.innerHTML = '';
        if (!doctor || !doctor.availableTimes) return;

        doctor.availableTimes.forEach(time => {
            const button = document.createElement('button');
            button.className = 'time-slot-btn';
            button.textContent = time;
            button.dataset.time = time;
            button.addEventListener('click', () => handleTimeSelection(time, button));
            timeGrid.appendChild(button);
        });
        timeSlotSection.classList.remove('hidden');
    }
    
    // --- CÁC HÀM XỬ LÝ SỰ KIỆN ---

    function handleDoctorSelection(doctorId) {
        selectedDoctorId = doctorId;
        selectedTime = null; // Reset giờ đã chọn khi chọn bác sĩ mới

        // Tìm thông tin bác sĩ
        const selectedDoctor = doctors.find(d => d.id === doctorId);

        // Highlight card đã chọn
        document.querySelectorAll('.doctor-card').forEach(c => c.classList.remove('selected'));
        document.querySelector(`.doctor-card[data-doctor-id='${doctorId}']`)?.classList.add('selected');

        // Hiển thị khung giờ
        displayTimeSlots(selectedDoctor);
    }

    function handleTimeSelection(time, button) {
        selectedTime = time;
        // Bỏ chọn tất cả các nút khác
        document.querySelectorAll('.time-slot-btn').forEach(btn => btn.classList.remove('selected'));
        // Chọn nút hiện tại
        button.classList.add('selected');
    }

    function filterAndRender() {
        let filteredDoctors = [...doctors];
        const currentService = serviceSelect.value;
        const currentDoctorId = doctorSelect.value;

        if (currentDoctorId) {
            filteredDoctors = filteredDoctors.filter(d => d.id == currentDoctorId);
        }
        if (currentService) {
            filteredDoctors = filteredDoctors.filter(d => d.services.includes(currentService));
        }
        displayDoctors(filteredDoctors);
    }
    
    // --- HÀM XÁC NHẬN CUỐI CÙNG ---
    confirmBtn.addEventListener('click', () => {
        // Thu thập thông tin người dùng
        const bookingData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            location: document.getElementById('location').value,
            notes: document.getElementById('notes').value,
            service: serviceSelect.value,
            doctor: doctors.find(d => d.id === selectedDoctorId),
            time: selectedTime
        };

        // --- Kiểm tra (Validation) ---
        if (!bookingData.name || !bookingData.phone || !bookingData.email) {
            alert('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Email.');
            return;
        }
        if (!bookingData.service) {
            alert('Vui lòng chọn một dịch vụ.');
            return;
        }
        if (!bookingData.doctor) {
            alert('Vui lòng chọn một bác sĩ và khung giờ.');
            return;
        }
        if (!bookingData.time) {
            alert('Vui lòng chọn một khung giờ.');
            return;
        }

        // --- Xử lý thành công ---
        const confirmationMessage = `
            ĐẶT LỊCH THÀNH CÔNG!
            -------------------------
            Khách hàng: ${bookingData.name}
            Điện thoại: ${bookingData.phone}
            Email: ${bookingData.email}
            Dịch vụ: ${bookingData.service}
            Bác sĩ: ${bookingData.doctor.name}
            Tại: ${bookingData.doctor.clinic}
            Thời gian: ${bookingData.time}
        `;
        
        alert(confirmationMessage);
        console.log("Dữ liệu đặt lịch:", bookingData);

        // Optional: Reset form sau khi thành công
        // location.reload(); 
    });

    // --- GẮN CÁC EVENT LISTENERS BAN ĐẦU ---
    serviceSelect.addEventListener('change', () => {
        doctorSelect.value = ''; // Reset bộ lọc bác sĩ
        filterAndRender();
    });

    doctorSelect.addEventListener('change', () => {
        serviceSelect.value = ''; // Reset bộ lọc dịch vụ
        filterAndRender();
    });

    doctorListDiv.addEventListener('click', (e) => {
        if (e.target.classList.contains('select-doctor-btn')) {
            const doctorId = parseInt(e.target.dataset.doctorId, 10);
            handleDoctorSelection(doctorId);
        }
    });

    // --- KHỞI TẠO TRANG ---
    const allServices = [...new Set(doctors.flatMap(d => d.services))].sort();
    populateDropdown(serviceSelect, allServices, { placeholder: '-- Chọn dịch vụ --' });
    populateDropdown(doctorSelect, doctors, { placeholder: '-- Tất cả bác sĩ --', valueKey: 'id', textKey: 'name' });
    displayDoctors(doctors);
});