let students = [];
let selectedCard = null;
let galleryIndex = 0;
const visibleCards = 3;

function saveStudentsToStorage() {
    localStorage.setItem("students_data", JSON.stringify(students));
}

function loadStudentsFromStorage() {
    const raw = localStorage.getItem("students_data");
    if (raw) {
        try {
            students = JSON.parse(raw);
        } catch (err) {
            console.error("Failed to parse students_data:", err);
            students = [];
        }
    }
}

function renderStudents() {
    const grid = document.getElementById("profile-grid");
    if (!grid) return;
    grid.innerHTML = "";

    students.forEach((s, idx) => {
        const card = document.createElement("div");
        card.className = "card";
        card.dataset.index = idx;
        card.dataset.course = s.course || "";
        card.dataset.studentNumber = s.student_number || "";

        card.innerHTML = `
            <img src="${s.img || ''}" alt="${s.name || ''}">
            <div class="pad">
                <h3 class="title">${s.name || ""}</h3>
                <p class="meta">Age: ${s.age || ""} | ${s.year || ""}</p>
                <p>Course: ${s.course || ""}</p>
            </div>
        `;

        card.addEventListener("click", () => openDetailModal(card));

        grid.appendChild(card);
    });
}

function searchStudents() {
    const searchInput = document.getElementById('search-bar');
    if (!searchInput) return; 
    const query = searchInput.value.toLowerCase();

    document.querySelectorAll('#profile-grid .card').forEach(card => {
        const name = card.querySelector('.title')?.innerText.toLowerCase() || '';
        card.style.display = name.includes(query) ? 'block' : 'none';
    });
}

function toggleAddForm() {
    const form = document.getElementById("add-student");
    if (!form) return;

    if (form.classList.contains("show")) {
        form.classList.remove("show");
        setTimeout(() => { form.style.display = "none"; }, 250);
    } else {
        form.style.display = "block";
        setTimeout(() => form.classList.add("show"), 10);
        form.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function addStudent() {
    const careerChoices = Array.from(
        document.querySelectorAll('.career-options input[type="checkbox"]:checked')
    ).map(cb => cb.value);

    const newStud = {
        name: document.getElementById('new-name').value,
        student_number: document.getElementById('new-student-number').value,
        age: document.getElementById('new-age').value,
        year: document.getElementById('new-year').value,
        course: document.getElementById('new-course').value,
        dob: document.getElementById('new-dob').value,
        gender: document.getElementById('new-gender').value,
        contact: document.getElementById('new-contact').value,
        email: document.getElementById('new-email').value,
        address: document.getElementById('new-address').value,
        skills: document.getElementById('new-skills').value,
        hobbies: document.getElementById('new-hobbies').value,
        achievements: document.getElementById('new-achievements').value,
        motto: document.getElementById('new-motto').value,
        img: document.getElementById('new-img').value,
        education: {
            elementary: document.getElementById('new-elementary').value,
            junior: document.getElementById('new-junior').value,
            senior: document.getElementById('new-senior').value,
            college: document.getElementById('new-college').value
        },
        reason: document.getElementById('new-reason').value,
        careerInterests: careerChoices
    };

    students.push(newStud);
    saveStudentsToStorage();
    renderStudents();
    toggleAddForm();

    document.querySelectorAll('#add-student input, #add-student textarea').forEach(el => el.value = '');
    document.querySelectorAll('.career-options input[type="checkbox"]').forEach(cb => cb.checked = false);

    fetch('add_student.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStud)
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert(`Student ${data.name} added successfully!`);
        } else {
            alert("Failed to add student: " + (data.message || "Unknown error"));
        }
    })
    .catch(err => {
        console.error("Fetch error:", err);
        alert("Error connecting to server.");
    });
}


function openDetailModal(card) {
    selectedCard = card;
    const idx = parseInt(card.dataset.index, 10);
    const s = students[idx];

    document.getElementById('view-name').innerText = s.name || "";
    document.getElementById('view-img').src = s.img || "";
    document.getElementById('view-student-number').innerText = s.student_number || "";
    document.getElementById('view-age').innerText = s.age || "";
    document.getElementById('view-year').innerText = s.year || "";
    document.getElementById('view-course').innerText = s.course || "";
    document.getElementById('view-dob').innerText = s.dob || "";
    document.getElementById('view-gender').innerText = s.gender || "";
    document.getElementById('view-contact').innerText = s.contact || "";
    document.getElementById('view-email').innerText = s.email || "";
    document.getElementById('view-address').innerText = s.address || "";
    document.getElementById('view-skills').innerText = s.skills || "";
    document.getElementById('view-hobbies').innerText = s.hobbies || "";
    document.getElementById('view-achievements').innerText = s.achievements || "";
    document.getElementById('view-motto').innerText = s.motto || "";
    document.getElementById('view-reason').innerText = s.reason || "";
    document.getElementById("view-career").textContent = (s.careerInterests || []).join(", ");
    document.getElementById('view-elementary').innerText = s.education.elementary || "";
    document.getElementById('view-junior').innerText = s.education.junior || "";
    document.getElementById('view-senior').innerText = s.education.senior || "";
    document.getElementById('view-college').innerText = s.education.college || "";

    document.getElementById('student-view').style.display = "block";
    document.getElementById('student-edit').style.display = "none";
    document.getElementById('student-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('student-modal').style.display = "none";
}

function switchToEdit() {
    document.getElementById("student-view").style.display = "none";
    document.getElementById("student-edit").style.display = "block";

    const idx = parseInt(selectedCard.dataset.index, 10);
    const s = students[idx];

    document.getElementById('edit-name').value = s.name || "";
    document.getElementById('edit-student-number').value = s.student_number || "";
    document.getElementById('edit-age').value = s.age || "";
    document.getElementById('edit-year').value = s.year || "";
    document.getElementById('edit-course').value = s.course || "";
    document.getElementById('edit-dob').value = s.dob || "";
    document.getElementById('edit-gender').value = s.gender || "";
    document.getElementById('edit-contact').value = s.contact || "";
    document.getElementById('edit-email').value = s.email || "";
    document.getElementById('edit-address').value = s.address || "";
    document.getElementById('edit-skills').value = s.skills || "";
    document.getElementById('edit-hobbies').value = s.hobbies || "";
    document.getElementById('edit-achievements').value = s.achievements || "";
    document.getElementById('edit-motto').value = s.motto || "";
    document.getElementById('edit-img').value = s.img || "";
    document.getElementById('edit-elementary').value = s.education.elementary || "";
    document.getElementById('edit-junior').value = s.education.junior || "";
    document.getElementById('edit-senior').value = s.education.senior || "";
    document.getElementById('edit-college').value = s.education.college || "";
    document.getElementById('edit-reason').value = s.reason || "";

    document.querySelectorAll('.career-options-edit input[type="checkbox"]').forEach(cb => {
        cb.checked = (s.careerInterests || []).includes(cb.value);
    });
}

function cancelEdit() {
    document.getElementById("student-edit").style.display = "none";
    document.getElementById("student-view").style.display = "block";
}

document.getElementById('student-edit')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    const idx = parseInt(selectedCard.dataset.index, 10);
    const s = students[idx];

    s.name = document.getElementById('edit-name').value;
    s.student_number = document.getElementById('edit-student-number').value;
    s.age = document.getElementById('edit-age').value;
    s.year = document.getElementById('edit-year').value;
    s.course = document.getElementById('edit-course').value;
    s.dob = document.getElementById('edit-dob').value;
    s.gender = document.getElementById('edit-gender').value;
    s.contact = document.getElementById('edit-contact').value;
    s.email = document.getElementById('edit-email').value;
    s.address = document.getElementById('edit-address').value;
    s.skills = document.getElementById('edit-skills').value;
    s.hobbies = document.getElementById('edit-hobbies').value;
    s.achievements = document.getElementById('edit-achievements').value;
    s.motto = document.getElementById('edit-motto').value;
    s.img = document.getElementById('edit-img').value;
    s.education = {
        elementary: document.getElementById('edit-elementary').value,
        junior: document.getElementById('edit-junior').value,
        senior: document.getElementById('edit-senior').value,
        college: document.getElementById('edit-college').value
    };
    s.reason = document.getElementById('edit-reason').value;
    s.careerInterests = Array.from(
        document.querySelectorAll('.career-options-edit input[type="checkbox"]:checked')
    ).map(cb => cb.value);

    saveStudentsToStorage();
    renderStudents();

    try {
        const res = await fetch("update_student.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(s)
        });
        const data = await res.json();
        alert(data.success ? data.message : "Update failed: " + data.message);
        openDetailModal(document.querySelector(`[data-index="${idx}"]`));
    } catch (err) {
        console.error(err);
        alert("Error connecting to server.");
    }
});

async function deleteStudent() {
    if (!selectedCard) return;
    const idx = parseInt(selectedCard.dataset.index, 10);
    const s = students[idx];

    if (!confirm(`Are you sure you want to delete ${s.name}?`)) return;

    try {
        const res = await fetch("delete_student.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ student_number: s.student_number })
        });
        const data = await res.json();

        if (data.success) {
            students.splice(idx, 1);
            saveStudentsToStorage();
            renderStudents();
            closeModal();
            alert(`${s.name} deleted successfully.`);
        } else {
            alert("Delete failed: " + data.message);
        }
    } catch (err) {
        console.error(err);
        alert("Error connecting to server.");
    }
}

function showGallerySlide(index) {
  const track = document.querySelector(".gallery-track");
  const cards = document.querySelectorAll(".gallery-card");
  const cardsPerView = 3;

  if (!track || cards.length === 0) return;

  const maxIndex = Math.ceil(cards.length / cardsPerView) - 1;

  if (index < 0) galleryIndex = 0;
  else if (index > maxIndex) galleryIndex = maxIndex;
  else galleryIndex = index;

  const slideWidth = cards[0].offsetWidth + 20; // 20 = gap
  const offset = galleryIndex * slideWidth * cardsPerView;

  track.style.transform = `translateX(-${offset}px)`;
}

document.querySelector(".gallery-arrow.left")?.addEventListener("click", () => {
  showGallerySlide(galleryIndex - 1);
});

document.querySelector(".gallery-arrow.right")?.addEventListener("click", () => {
  showGallerySlide(galleryIndex + 1);
});

function openPopup(element) {
  const popup = document.getElementById("popup");
  const popupImg = document.getElementById("popup-img");
  popup.style.display = "flex";
  popupImg.src = element.src;
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function filterProfiles(course, event) {
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const cards = document.querySelectorAll('#profile-grid .card');
    cards.forEach(card => {
        const cardCourse = card.dataset.course ? card.dataset.course.toLowerCase() : "";

        if (course === 'all' || cardCourse === course.toLowerCase()) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}




function initializeData() {
    loadStudentsFromStorage();
    renderStudents();
    const searchInput = document.getElementById('search-bar');
    if (searchInput) searchInput.addEventListener('keyup', searchStudents);

}

document.addEventListener("DOMContentLoaded", () => {
    initializeData();
});



