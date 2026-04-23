/* Shogran Heights - Web App Logic */

// Initialize Lucide Icons
lucide.createIcons();

// Constants
const API_BASE_URL = 'http://localhost:5000/api';

// Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Fetch Rooms and Populate UI
async function fetchRooms() {
    const container = document.getElementById('room-container');
    const select = document.getElementById('booking-room-select');
    
    try {
        const response = await fetch(`${API_BASE_URL}/rooms`);
        const rooms = await response.json();
        
        // Clear skeletons
        container.innerHTML = '';
        select.innerHTML = '<option value="" disabled selected>Select a room</option>';
        
        rooms.forEach(room => {
            // Render Room Card
            const card = document.createElement('div');
            card.className = 'room-card';
            card.innerHTML = `
                <div class="room-img">
                    <img src="${room.image}" alt="${room.name}">
                    <span class="badge">${room.badge}</span>
                </div>
                <div class="room-info">
                    <h3>${room.name}</h3>
                    <p>${room.description}</p>
                    <div class="room-meta">
                        <span class="price">PKR ${room.price.toLocaleString()} <small>/night</small></span>
                        <button class="btn btn-outline" style="padding: 0.5rem 1rem;" onclick="scrollToBooking('${room.name}')">Book Now</button>
                    </div>
                </div>
            `;
            container.appendChild(card);
            
            // Add to Select
            const option = document.createElement('option');
            option.value = room.name;
            option.textContent = room.name;
            select.appendChild(option);
        });
        
    } catch (err) {
        console.error('Error fetching rooms:', err);
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">Unable to load rooms. Please check if the server is running.</p>';
    }
}

function scrollToBooking(roomName) {
    const select = document.getElementById('booking-room-select');
    select.value = roomName;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Multi-step Form Logic
let currentStep = 1;

function nextStep(step) {
    if (step > currentStep) {
        // Validation for step 1
        if (currentStep === 1) {
            const room = document.querySelector('[name="room_type"]').value;
            const checkIn = document.querySelector('[name="check_in"]').value;
            const checkOut = document.querySelector('[name="check_out"]').value;
            
            if (!room || !checkIn || !checkOut) {
                alert('Please fill in all details.');
                return;
            }
        }
        
        // Validation for step 2
        if (currentStep === 2) {
            const name = document.querySelector('[name="name"]').value;
            const email = document.querySelector('[name="email"]').value;
            const phone = document.querySelector('[name="phone"]').value;
            
            if (!name || !email || !phone) {
                alert('Please fill in all contact details.');
                return;
            }
            updateSummary();
        }
    }

    // Update UI
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.getElementById(`step-${step}`).classList.add('active');
    
    document.querySelectorAll('.step').forEach(s => {
        const sNum = parseInt(s.getAttribute('data-step'));
        if (sNum <= step) {
            s.classList.add('active');
        } else {
            s.classList.remove('active');
        }
    });

    currentStep = step;
}

function updateSummary() {
    const summary = document.getElementById('booking-summary');
    const roomType = document.querySelector('[name="room_type"]').value;
    const checkIn = document.querySelector('[name="check_in"]').value;
    const checkOut = document.querySelector('[name="check_out"]').value;
    const name = document.querySelector('[name="name"]').value;

    summary.innerHTML = `
        <h4 style="margin-bottom: 1rem; color: var(--color-cedar);">Reservation Summary</h4>
        <p><strong>Guest:</strong> ${name}</p>
        <p><strong>Room:</strong> ${roomType}</p>
        <p><strong>Check-in:</strong> ${checkIn}</p>
        <p><strong>Check-out:</strong> ${checkOut}</p>
    `;
}

// Form Submission
document.getElementById('booking-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('submit-booking');
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Map internal names to schema names
    const bookingData = {
        roomType: data.room_type,
        checkIn: data.check_in,
        checkOut: data.check_out,
        name: data.name,
        email: data.email,
        phone: data.phone,
        requests: data.requests
    };

    try {
        const response = await fetch(`${API_BASE_URL}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });

        if (response.ok) {
            document.getElementById('success-modal').style.display = 'flex';
        } else {
            throw new Error('Booking failed');
        }
    } catch (err) {
        alert('Error submitting booking. Please try again later.');
    } finally {
        submitBtn.textContent = 'Confirm Booking';
        submitBtn.disabled = false;
    }
});

function closeModal() {
    document.getElementById('success-modal').style.display = 'none';
    document.getElementById('booking-form').reset();
    nextStep(1);
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// Smooth scroll for links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Initialization
fetchRooms();
