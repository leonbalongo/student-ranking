// Check if user is logged in before showing the dashboard
async function checkAccess() {
    const response = await fetch('/api/check-session');
    const data = await response.json();
    
    if (!data.loggedIn) {
        window.location.href = 'login.html'; // Kick them back to login
    }
}

checkAccess();

let students = [];

// --- 3. ANIMATION LOGIC (Add this here) ---
function initHeadingAnimation() {
    const heading = document.getElementById('main-heading');
    if (!heading) return;

    // Grab the text already inside the HTML tag
    const text = heading.innerText;
    const words = text.split(' ');
    heading.innerHTML = ''; // Clear the text to rebuild it with spans

    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.textContent = word;
        span.classList.add('blur-word');
        
        // This creates the "Stagger" effect (each word waits 200ms longer)
        span.style.transitionDelay = `${index * 200}ms`;
        
        heading.appendChild(span);
        
        // Add space between words
        if (index < words.length - 1) {
            heading.appendChild(document.createTextNode('\u00A0'));
        }
    });

    // Short timeout ensures the browser has rendered the spans before animating
    setTimeout(() => {
        const spans = heading.querySelectorAll('.blur-word');
        spans.forEach(span => span.classList.add('animate'));
    }, 100);
}

// --- EXISTING FUNCTIONS (fetchStudents, renderTable, etc.) ---
async function fetchStudents() {
    // ... your existing code ...
}

async function fetchStudents() {
    const res = await fetch(`/api/students?search=${document.getElementById('searchInput').value}`);
    students = await res.json();
    students = data;
    renderTable();
}

function triggerSort(criteria, order) {
    createStars();
    students.sort((a, b) => {
        return order === 'asc' ? (a[criteria] > b[criteria] ? 1 : -1) : (b[criteria] > a[criteria] ? 1 : -1);
    });
    renderTable();
}

// Function to add a student
async function addStudent() {
    // Get values from the input fields
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const marks = document.getElementById('marks').value;
    const phone = document.getElementById('phone').value;

    // Validate inputs aren't empty
    if (!name || !email || !marks) {
        alert("Please fill in the required fields");
        return;
    }

    try {
        // FIXED LINE: Replacing { ... } with actual logic
        const response = await fetch('/api/students', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                name: name, 
                marks: parseInt(marks), 
                email: email, 
                phone: phone 
            })
        });

        if (response.ok) {
            console.log("Student saved successfully");
            // Clear inputs
            document.getElementById('name').value = '';
            document.getElementById('email').value = '';
            document.getElementById('marks').value = '';
            document.getElementById('phone').value = '';
            
            // Refresh the list immediately
            fetchStudents();
        } else {
            console.error("Server returned an error");
        }
    } catch (error) {
        console.error("Failed to connect to server:", error);
    }
}

async function fetchStudents() {
    const searchTerm = document.getElementById('searchInput').value;
    // We send the search term to the backend as a query parameter
    const response = await fetch(`/api/students?search=${encodeURIComponent(searchTerm)}`);
    const data = await response.json();
    
    // Refresh the table with filtered data
    renderTable(data);
}


// script.js

function showOverview() {
    // 1. Clear the search input text
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = '';
    }

    // 2. Remove "active" class from other buttons and add to this one
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // 3. Fetch the full list of students (since search is now empty)
    fetchStudents();
    
    // 4. (Optional) Smooth scroll back to the top of the table
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// script.js
async function sendEmail(email, name, marks) {
    // Show a small loading state so the user knows something is happening
    console.log(`Attempting to send email to ${email}...`);
    
    try {
        const response = await fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, name, marks })
        });

        const result = await response.json();

        if (result.success) {
            alert(`✅ Success: Report sent to ${name}`);
        } else {
            alert(`❌ Error: ${result.message}`);
        }
    } catch (error) {
        console.error("Network Error:", error);
        alert("Could not connect to the server.");
    }
}

const typewriterData = {
    element: null,
    messages: [
        "EduMetrics Student Dashboard",
        "Manage Grades Efficiently",
        "Good Evening, Developer" // This can be dynamic based on time!
    ],
    messageIndex: 0,
    charIndex: 0,
    isDeleting: false,
    typeSpeed: 100,
    deleteSpeed: 50,
    waitAfterType: 2000 // How long to stay on the full word
};

function handleTypewriter() {
    const container = document.getElementById('typewriter-text');
    if (!container) return;

   const messages = ["This is what you deserve", "EduMetrics Pro", "Management Simplified"];
let msgIdx = 0;
let charIdx = 0;
let isDeleting = false;

function type() {
    const target = document.getElementById('typewriter-text');
    if (!target) return;

    const fullText = messages[msgIdx];
    
    // Determine if we are adding or removing a letter
    if (isDeleting) {
        charIdx--;
    } else {
        charIdx++;
    }

    // Update the screen
    target.textContent = fullText.substring(0, charIdx);

    // Dynamic Timing
    let typeSpeed = 100;
    if (isDeleting) typeSpeed /= 2; // Delete faster than typing

    if (!isDeleting && charIdx === fullText.length) {
        // Pause at the end of the sentence
        typeSpeed = 2000; 
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        msgIdx = (msgIdx + 1) % messages.length;
        typeSpeed = 500; // Pause before starting new word
    }

    setTimeout(type, typeSpeed);
}

// Start only once
window.onload = type;
    
    if (typewriterData.isDeleting) {
        // Removing characters
        typewriterData.charIndex--;
    } else {
        // Adding characters
        typewriterData.charIndex++;
    }

    container.innerText = currentFullText.substring(0, typewriterData.charIndex);

    let nextTick = typewriterData.isDeleting ? typewriterData.deleteSpeed : typewriterData.typeSpeed;

    // Logic for finishing a word
    if (!typewriterData.isDeleting && typewriterData.charIndex === currentFullText.length) {
        nextTick = typewriterData.waitAfterType;
        typewriterData.isDeleting = true;
    } 
    // Logic for finishing deleting
    else if (typewriterData.isDeleting && typewriterData.charIndex === 0) {
        typewriterData.isDeleting = false;
        typewriterData.messageIndex = (typewriterData.messageIndex + 1) % typewriterData.messages.length;
        nextTick = 500;
    }

    setTimeout(handleTypewriter, nextTick);
}

// Function for your "↺" button
function restartTypewriter() {
    typewriterData.charIndex = 0;
    typewriterData.isDeleting = false;
    // The loop is already running, so this just resets the progress
}

function triggerSort(criteria, order) {
    // 1. Trigger the visual star effect (optional)
    if (typeof createStars === "function") createStars();

    // 2. Perform the sort on our global students array
    students.sort((a, b) => {
        let valA = a[criteria];
        let valB = b[criteria];

        // If sorting by name, make it case-insensitive
        if (criteria === 'name') {
            valA = valA.toLowerCase();
            valB = valB.toLowerCase();
            return order === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }

        // If sorting by numbers (marks)
        return order === 'asc' ? valA - valB : valB - valA;
    });

    // 3. CRITICAL: Re-render the table to show the new order
    renderTable(students);
}


function initHeadingAnimation() {
    const heading = document.getElementById('main-heading');
    if (!heading) return;

    const text = heading.innerText;
    const words = text.split(' ');
    heading.innerHTML = ''; // Clear original text

    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.textContent = word;
        span.classList.add('blur-word');
        
        // Link the stagger delay (200ms per word as in your code)
        span.style.transitionDelay = `${index * 200}ms`;
        
        heading.appendChild(span);
        
        // Add a space after the word (except the last one)
        if (index < words.length - 1) {
            heading.appendChild(document.createTextNode('\u00A0'));
        }
    });

}

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
}

// script.js

function initDynamicWelcome() {
    const messageSpan = document.getElementById('dynamic-message');
    const greetingSpan = document.getElementById('greeting-text');

    // 1. Set initial greeting based on Ubuntu system time
    const hour = new Date().getHours();
    let greeting = "Good Evening";
    if (hour < 12) greeting = "Good Morning";
    else if (hour < 16) greeting = "Good Afternoon";
    
    greetingSpan.innerText = greeting;

    const messages = [
        "Welcome to EduMetrics",
        "Ready to manage students?",
        "Everything is synced",
        "Have a productive session"
    ];

    let index = 0;

    // 2. The Circulation Loop
    setInterval(() => {
        // Step A: Blur out
        messageSpan.classList.add('fade-out');

        // Step B: Wait for blur animation (600ms), then swap text
        setTimeout(() => {
            index = (index + 1) % messages.length;
            messageSpan.innerText = messages[index];
            
            // Step C: Blur back in
            messageSpan.classList.remove('fade-out');
        }, 600); 

    }, 4000); // Repeat every 4 seconds
}

// Call this at the bottom of your window.onload
window.addEventListener('load', () => {
    initHeadingAnimation();
    fetchStudents(); // Your existing function
});






// Helper to draw the table
function renderTable(data) {
    const tbody = document.getElementById('studentTableBody');
    if (!tbody) return;

    tbody.innerHTML = data.map(s => `
        <tr>
            <td><strong>${s.name}</strong></td>
            <td><span class="badge">${s.marks}%</span></td>
            <td>${s.email}<br><small>${s.phone}</small></td>
            <td>
                <button onclick="deleteStudent(${s.id})" title="Delete">🗑️</button>
            </td>
        </tr>
    `).join('');
}

// Load list when page opens
window.onload = fetchStudents;

function createStars() {
    for(let i=0; i<12; i++) {
        const s = document.createElement('div');
        s.className = 'star-particle';
        s.innerHTML = '✦';
        s.style.left = event.clientX + 'px';
        s.style.top = event.clientY + 'px';
        s.style.setProperty('--x', `${(Math.random()-0.5)*200}px`);
        s.style.setProperty('--y', `${(Math.random()-0.5)*200}px`);
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 800);
    }
}

// 5. DELETE - Connects to the server DELETE route
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) return;

    const response = await fetch(`/api/students/${id}`, { method: 'DELETE' });
    if (response.ok) {
        fetchStudents(); // Refresh the list from the database
    }
}

function renderTable() {
    const body = document.getElementById('studentTableBody');
    body.innerHTML = students.map(s => `
        <tr>
            <td><strong>${s.name}</strong></td>
            <td><span class="badge">${s.marks}%</span></td>
            <td>${s.email}<br><small>${s.phone}</small></td>
            <td>
                <button onclick="sendMail('${s.email}', '${s.name}', ${s.marks})">📧</button>
                <button onclick="deleteStu(${s.id})">🗑️</button>
            </td>
        </tr>
    `).join('');
}

// This function runs every time the page loads or a search is performed
async function fetchStudents() {
    const search = document.getElementById('searchInput').value;
    const tbody = document.getElementById('studentTableBody');

    try {
        const response = await fetch(`/api/students?search=${search}`);
        const students = await response.json();

        // Clear existing rows
        tbody.innerHTML = '';

        if (students.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:20px;">No students found</td></tr>';
            return;
        }

        // Build the table rows
        tbody.innerHTML = students.map(s => `
            <tr>
                <td>
                    <div class="student-info">
                        <span class="name-text">${s.name}</span>
                        <span class="id-subtext">ID: #STU-${s.id}</span>
                    </div>
                </td>
                <td><span class="badge">${s.marks}%</span></td>
                <td>
                    <div class="contact-info">
                        <div>${s.email}</div>
                        <small>${s.phone}</small>
                    </div>
                </td>
                <td style="text-align:right">
                    <button class="action-btn" onclick="deleteStudent(${s.id})">🗑️</button>
                    <button class="action-btn" onclick="sendEmail('${s.email}', '${s.name}', ${s.marks})">📧</button>
                </td>
            </tr>
        `).join('');

    } catch (error) {
        console.error("Critical: Could not load directory", error);
    }
}

// Call this immediately when the script loads
fetchStudents();

function toggleTheme() {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
}

fetchStudents();

window.addEventListener('load', () => {
    initHeadingAnimation(); // Trigger the cool blur motion
    fetchStudents(); 
     initDynamicWelcome();
     handleTypewriter();
    initBlurHeading(); 
    setTimeout(fetchStudents, 500); 
    updateAuthUI(false);        // Load your data
}); initDynamicWelcome();