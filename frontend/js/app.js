
const API_URL = 'http://localhost:5001/api/students';

// Form elements
const form = document.getElementById('student-form');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

const studentIdInput = document.getElementById('student-id');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const courseInput = document.getElementById('course');
const allowanceInput = document.getElementById('allowance');
const yearInput = document.getElementById('year');
const ageInput = document.getElementById('age');
const gpaInput = document.getElementById('gpa');

const tbody = document.getElementById('students-tbody');
const noStudentsMsg = document.getElementById('no-students');

let isEditing = false;

// Load students on page load
document.addEventListener('DOMContentLoaded', fetchStudents);
form.addEventListener('submit', handleSubmit);
cancelBtn.addEventListener('click', resetForm);

// Fetch all students
async function fetchStudents() {
  try {
    const response = await fetch(API_URL);
    const students = await response.json();
    renderStudents(students);
  } catch (error) {
    console.error('Error fetching students:', error);
  }
}

// Render table
function renderStudents(students) {
  tbody.innerHTML = '';
  if (students.length === 0) {
    noStudentsMsg.classList.remove('hidden');
    return;
  }
  noStudentsMsg.classList.add('hidden');

  students.forEach(student => {
    // Failsafes for missing data
    const allowance = student.allowance !== undefined ? student.allowance : 0;
    const year = student.year !== undefined ? student.year : 1;
    const age = student.age !== undefined ? student.age : 18;
    const gpa = student.gpa !== undefined ? student.gpa : 0;
    const status = student.status || "Active"; 

    const badgeClass = status === "Active" ? "status-active" : "status-inactive";

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${escapeHtml(student.name)}</td>
      <td>${escapeHtml(student.email)}</td>
      <td>${escapeHtml(student.course)}</td>
      <td>${escapeHtml(allowance.toString())}</td>
      <td>${escapeHtml(year.toString())}</td>
      <td>${escapeHtml(age.toString())}</td>
      <td>${escapeHtml(gpa.toString())}</td>
      
      <td><span class="status-badge ${badgeClass}">${escapeHtml(status)}</span></td>
      
      <td>
        <button class="btn-edit" onclick="editStudent('${student._id}')" title="Edit">
          <i class="fas fa-edit"></i>
        </button>
        <button class="btn-delete" onclick="deleteStudent('${student._id}')" title="Delete">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Form submit
async function handleSubmit(e) {
  e.preventDefault();
  const studentData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    course: courseInput.value.trim(),
    allowance: Number(allowanceInput.value),
    year: Number(yearInput.value),
    age: Number(ageInput.value),
    gpa: Number(gpaInput.value)
  };

  try {
    let response;
    if (isEditing) {
      response = await fetch(`${API_URL}/${studentIdInput.value}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
    } else {
      response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
    }

    // CHECK FOR ERRORS FROM THE BACKEND
    if (!response.ok) {
      const errorData = await response.json();
      alert('Database Error: ' + errorData.message);
      return; 
    }

    resetForm();
    fetchStudents();
  } catch (error) {
    console.error('Error saving student:', error);
    alert('Network error. Is your Node server running?');
  }
}

// Edit student
async function editStudent(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const student = await response.json();

    studentIdInput.value = student._id;
    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;
    allowanceInput.value = student.allowance !== undefined ? student.allowance : 0;
    yearInput.value = student.year !== undefined ? student.year : 1;
    ageInput.value = student.age !== undefined ? student.age : 18;
    gpaInput.value = student.gpa !== undefined ? student.gpa : 0;

    isEditing = true;
    formTitle.textContent = 'Edit Student';
    submitBtn.textContent = 'Update Student';
    cancelBtn.classList.remove('hidden');

    nameInput.focus();
  } catch (error) {
    console.error('Error fetching student:', error);
  }
}

// Delete student
async function deleteStudent(id) {
  if (!confirm('Are you sure you want to delete this student?')) return;
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchStudents();
  } catch (error) {
    console.error('Error deleting student:', error);
  }
}

// Reset form
function resetForm() {
  form.reset();
  studentIdInput.value = '';
  isEditing = false;
  formTitle.textContent = 'Add New Student';
  submitBtn.textContent = 'Add Student';
  cancelBtn.classList.add('hidden');
}