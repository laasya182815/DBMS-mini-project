// =====================================================================
// Student Achievement Tracking Portal - Client Controller & Mock DB Engine
// Simulates relational schema operations (DDL, DML, triggers, views, stored procedures)
// in localStorage for instant web-browser execution, while mapping directly
// to the provided PHP/MySQL source files.
// =====================================================================

// Initialize Mock Databases in LocalStorage if not present
const defaultDepartments = [
  { dept_id: 1, dept_name: "Computer Science & Engineering", dept_code: "CSE" },
  { dept_id: 2, dept_name: "Information Science & Engineering", dept_code: "ISE" },
  { dept_id: 3, dept_name: "Electronics & Communication Engineering", dept_code: "ECE" },
  { dept_id: 4, dept_name: "Mechanical Engineering", dept_code: "ME" }
];

const defaultCategories = [
  { category_id: 1, category_name: "Academic", base_points: 100 },
  { category_id: 2, category_name: "Technical & Hackathons", base_points: 150 },
  { category_id: 3, category_name: "Research & Publications", base_points: 200 },
  { category_id: 4, category_name: "Sports & Athletics", base_points: 80 },
  { category_id: 5, category_name: "Cultural & Arts", base_points: 50 }
];

const defaultFaculty = [
  { faculty_id: 1, faculty_code: "F_ADMIN01", first_name: "Dr. Rajesh", last_name: "Kumar", email: "admin@college.edu", password: "password123", dept_id: 1, role: "Admin" },
  { faculty_id: 2, faculty_code: "F_CSE01", first_name: "Dr. Amit", last_name: "Sharma", email: "amit.cse@college.edu", password: "password123", dept_id: 1, role: "Faculty" },
  { faculty_id: 3, faculty_code: "F_ISE01", first_name: "Prof. Priya", last_name: "Rao", email: "priya.ise@college.edu", password: "password123", dept_id: 2, role: "Faculty" }
];

const defaultStudents = [
  { student_id: 1, roll_no: "1MS22CS001", first_name: "Laasya", last_name: "Reddy", email: "laasya@college.edu", password: "password123", dept_id: 1, current_year: 4, created_at: "2026-06-01T10:00:00" },
  { student_id: 2, roll_no: "1MS22CS002", first_name: "Rohan", last_name: "Verma", email: "rohan@college.edu", password: "password123", dept_id: 1, current_year: 4, created_at: "2026-06-02T11:00:00" },
  { student_id: 3, roll_no: "1MS22IS015", first_name: "Sneha", last_name: "Murthy", email: "sneha@college.edu", password: "password123", dept_id: 2, current_year: 3, created_at: "2026-06-03T12:00:00" },
  { student_id: 4, roll_no: "1MS22EC045", first_name: "Vikram", last_name: "Singh", email: "vikram@college.edu", password: "password123", dept_id: 3, current_year: 4, created_at: "2026-06-04T09:00:00" }
];

const defaultAchievements = [
  // 2024 records
  { achievement_id: 1, student_id: 1, category_id: 2, title: "Smart India Hackathon 2024 Winner", description: "Won the 1st prize in the national-level hackathon for developing a smart irrigation system.", achievement_date: "2024-03-15", submission_date: "2024-03-16", academic_year: 2024, status: "Approved", points_awarded: 150, created_at: "2024-03-16T10:00:00" },
  { achievement_id: 2, student_id: 1, category_id: 3, title: "IEEE Research Paper Publication", description: "Published a paper titled 'Machine Learning in Edge Computing' in IEEE Explorer.", achievement_date: "2024-05-10", submission_date: "2024-05-11", academic_year: 2024, status: "Pending", points_awarded: 0, created_at: "2024-05-11T12:00:00" },
  { achievement_id: 3, student_id: 2, category_id: 4, title: "VTU Zonal Basketball Tournament Silver Medal", description: "Represented the college team and secured the 2nd place in zonal basketball.", achievement_date: "2024-02-20", submission_date: "2024-02-21", academic_year: 2024, status: "Approved", points_awarded: 80, created_at: "2024-02-21T09:00:00" },
  { achievement_id: 4, student_id: 2, category_id: 2, title: "Google Summer of Code Internship", description: "Selected as a student developer for Apache Software Foundation.", achievement_date: "2024-05-01", submission_date: "2024-05-02", academic_year: 2024, status: "Approved", points_awarded: 150, created_at: "2024-05-02T10:00:00" },
  { achievement_id: 5, student_id: 3, category_id: 5, title: "Inter-College Solo Dance Competition First Prize", description: "Secured first place in the annual cultural fest solo dance category.", achievement_date: "2024-04-05", submission_date: "2024-04-06", academic_year: 2024, status: "Approved", points_awarded: 50, created_at: "2024-04-06T15:00:00" },
  // 2025 records
  { achievement_id: 6, student_id: 1, category_id: 1, title: "Dean's List Academic Excellence Award", description: "Recognized for maintaining a perfect CGPA during the academic year 2024-25.", achievement_date: "2025-01-10", submission_date: "2025-01-12", academic_year: 2025, status: "Approved", points_awarded: 100, created_at: "2025-01-12T10:00:00" },
  { achievement_id: 7, student_id: 2, category_id: 3, title: "Springer Journal Research Publication", description: "Published research paper on blockchain scalability in peer-reviewed Springer Journal.", achievement_date: "2025-07-22", submission_date: "2025-07-25", academic_year: 2025, status: "Approved", points_awarded: 200, created_at: "2025-07-25T14:30:00" },
  { achievement_id: 8, student_id: 3, category_id: 2, title: "National Level Hackfest Runner Up", description: "Placed second out of 100 teams in the Bangalore Hackfest 2025.", achievement_date: "2025-09-05", submission_date: "2025-09-06", academic_year: 2025, status: "Approved", points_awarded: 150, created_at: "2025-09-06T11:00:00" },
  { achievement_id: 9, student_id: 4, category_id: 4, title: "VTU State Level Badminton Tournament Gold Medal", description: "Won gold medal in state level university sports meet representing ECE.", achievement_date: "2025-11-12", submission_date: "2025-11-15", academic_year: 2025, status: "Approved", points_awarded: 80, created_at: "2025-11-15T16:00:00" },
  // 2026 records
  { achievement_id: 10, student_id: 1, category_id: 2, title: "ETH Global Hackathon First Place", description: "Won first prize in the Web3 track for building decentralized social media tools.", achievement_date: "2026-02-18", submission_date: "2026-02-20", academic_year: 2026, status: "Approved", points_awarded: 150, created_at: "2026-02-20T09:15:00" },
  { achievement_id: 11, student_id: 3, category_id: 1, title: "University Academic Topper Certificate", description: "Ranked 1st in the university semester-end rankings.", achievement_date: "2026-05-15", submission_date: "2026-05-16", academic_year: 2026, status: "Pending", points_awarded: 0, created_at: "2026-05-16T12:00:00" },
  { achievement_id: 12, student_id: 4, category_id: 5, title: "Inter-College Drama Festival Best Actor", description: "Awarded best male lead actor in theatre performance.", achievement_date: "2026-04-10", submission_date: "2026-04-12", academic_year: 2026, status: "Rejected", points_awarded: 0, created_at: "2026-04-12T15:00:00" }
];

const defaultCertificates = [
  { certificate_id: 1, achievement_id: 1, file_path: "mock_sih_cert.png", file_name: "sih_cert_laasya.png" },
  { certificate_id: 2, achievement_id: 2, file_path: "mock_ieee_cert.png", file_name: "ieee_paper_laasya.pdf" },
  { certificate_id: 3, achievement_id: 3, file_path: "mock_vtu_sports.png", file_name: "vtu_sports_rohan.png" },
  { certificate_id: 4, achievement_id: 4, file_path: "mock_gsoc_cert.png", file_name: "gsoc_apache_rohan.pdf" },
  { certificate_id: 5, achievement_id: 5, file_path: "mock_dance_cert.png", file_name: "dance_sneha.png" },
  { certificate_id: 6, achievement_id: 6, file_path: "mock_deans_list.png", file_name: "deans_list_laasya.pdf" },
  { certificate_id: 7, achievement_id: 7, file_path: "mock_springer.png", file_name: "springer_rohan.pdf" },
  { certificate_id: 8, achievement_id: 8, file_path: "mock_hackfest.png", file_name: "hackfest_sneha.pdf" },
  { certificate_id: 9, achievement_id: 9, file_path: "mock_badminton.png", file_name: "badminton_vikram.pdf" },
  { certificate_id: 10, achievement_id: 10, file_path: "mock_eth.png", file_name: "eth_laasya.pdf" },
  { certificate_id: 11, achievement_id: 11, file_path: "mock_topper.png", file_name: "topper_sneha.pdf" },
  { certificate_id: 12, achievement_id: 12, file_path: "mock_drama.png", file_name: "drama_vikram.pdf" }
];

const defaultCompetitions = [
  { competition_id: 1, achievement_id: 1, comp_name: "Smart India Hackathon", organized_by: "Ministry of Education, India", comp_date: "2024-03-15", comp_level: "National" },
  { competition_id: 2, achievement_id: 3, comp_name: "VTU Zonal Basketball Tournament", organized_by: "Visvesvaraya Technological University", comp_date: "2024-02-20", comp_level: "College" },
  { competition_id: 3, achievement_id: 8, comp_name: "Bangalore Hackfest 2025", organized_by: "State IT Cell", comp_date: "2025-09-05", comp_level: "National" },
  { competition_id: 4, achievement_id: 9, comp_name: "VTU State Level Badminton Tournament", organized_by: "Visvesvaraya Technological University", comp_date: "2025-11-12", comp_level: "National" },
  { competition_id: 5, achievement_id: 10, comp_name: "ETH Global", organized_by: "Ethereum Foundation", comp_date: "2026-02-18", comp_level: "International" }
];

const defaultInternships = [
  { internship_id: 1, achievement_id: 4, company_name: "Apache Software Foundation", duration_months: 3, role: "GSoC Contributor", stipend: 3000.00 }
];

const defaultAwards = [
  { award_id: 1, achievement_id: 1, award_type: "1st Place Winner Trophy", cash_prize_amount: 100000.00, sponsor: "ISRO & AICTE" },
  { award_id: 2, achievement_id: 6, award_type: "Dean's List Certificate", cash_prize_amount: 5000.00, sponsor: "College Management" },
  { award_id: 3, achievement_id: 10, award_type: "1st Place Hackathon Winner", cash_prize_amount: 250000.00, sponsor: "Ethereum Foundation" }
];

const defaultVerifications = [
  { verification_id: 1, achievement_id: 1, faculty_id: 2, verification_date: "2024-03-20T14:30:00", remarks: "Excellent project and verified national certificate.", status_updated: "Approved" },
  { verification_id: 2, achievement_id: 3, faculty_id: 3, verification_date: "2024-02-25T11:00:00", remarks: "Authentic zonal sports certificate.", status_updated: "Approved" },
  { verification_id: 3, achievement_id: 4, faculty_id: 2, verification_date: "2024-05-05T10:15:00", remarks: "Verified GSoC project dashboard and email receipt.", status_updated: "Approved" },
  { verification_id: 4, achievement_id: 5, faculty_id: 3, verification_date: "2024-04-10T16:00:00", remarks: "Cultural achievement verified from certificate.", status_updated: "Approved" },
  { verification_id: 5, achievement_id: 6, faculty_id: 2, verification_date: "2025-01-15T10:00:00", remarks: "Verified academic results and CGPA credentials.", status_updated: "Approved" },
  { verification_id: 6, achievement_id: 7, faculty_id: 2, verification_date: "2025-07-30T14:30:00", remarks: "Springer Journal publication verified.", status_updated: "Approved" },
  { verification_id: 7, achievement_id: 8, faculty_id: 3, verification_date: "2025-09-10T11:00:00", remarks: "Verified state hackathon runner up certificate.", status_updated: "Approved" },
  { verification_id: 8, achievement_id: 9, faculty_id: 3, verification_date: "2025-11-20T16:00:00", remarks: "Verified sports certificate with state sports log.", status_updated: "Approved" },
  { verification_id: 9, achievement_id: 10, faculty_id: 2, verification_date: "2026-02-25T09:15:00", remarks: "Excellent global blockchain winner verified.", status_updated: "Approved" },
  { verification_id: 10, achievement_id: 12, faculty_id: 3, verification_date: "2026-04-15T15:00:00", remarks: "Could not verify actor standing from certificate data.", status_updated: "Rejected" }
];

// Helper to get from localstorage or initialize
function getDBTable(tableName, defaults) {
  const data = localStorage.getItem(`db_${tableName}`);
  // Auto reset if old schema data (5 achievements or less) is found, to seed historical 2024-2026 data
  if (tableName === 'achievements' && data && JSON.parse(data).length <= 5) {
    localStorage.setItem(`db_achievements`, JSON.stringify(defaults));
    localStorage.setItem(`db_certificates`, JSON.stringify(defaultCertificates));
    localStorage.setItem(`db_verifications`, JSON.stringify(defaultVerifications));
    localStorage.setItem(`db_competitions`, JSON.stringify(defaultCompetitions));
    localStorage.setItem(`db_awards`, JSON.stringify(defaultAwards));
    localStorage.setItem(`db_internships`, JSON.stringify(defaultInternships));
    return defaults;
  }
  if (!data) {
    localStorage.setItem(`db_${tableName}`, JSON.stringify(defaults));
    return defaults;
  }
  return JSON.parse(data);
}

function saveDBTable(tableName, data) {
  localStorage.setItem(`db_${tableName}`, JSON.stringify(data));
}

// Relational Tables Load
let db = {
  departments: getDBTable('departments', defaultDepartments),
  categories: getDBTable('categories', defaultCategories),
  faculty: getDBTable('faculty', defaultFaculty),
  students: getDBTable('students', defaultStudents),
  achievements: getDBTable('achievements', defaultAchievements),
  certificates: getDBTable('certificates', defaultCertificates),
  competitions: getDBTable('competitions', defaultCompetitions),
  internships: getDBTable('internships', defaultInternships),
  awards: getDBTable('awards', defaultAwards),
  verifications: getDBTable('verifications', defaultVerifications)
};

// Global App State
let currentUser = null;
let currentRole = null; // 'Student', 'Faculty', 'Admin'
let selectedFileBase64 = null;
let selectedFileName = null;
let categoryChartObj = null;

// =====================================================================
// INITIALIZATION AND ROUTING
// =====================================================================

document.addEventListener("DOMContentLoaded", () => {
  populateDropdowns();
  checkSession();
  setupDragAndDrop();
});

// Check if user is logged in
function checkSession() {
  const sessionUser = sessionStorage.getItem("active_user");
  const sessionRole = sessionStorage.getItem("active_role");

  if (sessionUser && sessionRole) {
    currentUser = JSON.parse(sessionUser);
    currentRole = sessionRole;
    document.getElementById("authOverlay").style.display = "none";
    updateSidebarProfile();
    configureRoleUI();
    showView('dashboard');
  } else {
    document.getElementById("authOverlay").style.display = "flex";
  }
}

// Populate UI Form Selection Options
function populateDropdowns() {
  // Populate registration departments
  const regDept = document.getElementById("regDept");
  if (regDept) regDept.innerHTML = db.departments.map(d => `<option value="${d.dept_id}">${d.dept_code} - ${d.dept_name}</option>`).join('');

  // Populate report departments
  const reportDept = document.getElementById("reportDept");
  if (reportDept) reportDept.innerHTML = '<option value="">All Departments</option>' + db.departments.map(d => `<option value="${d.dept_code}">${d.dept_code}</option>`).join('');

  // Populate achievement category choices
  const achCategory = document.getElementById("achCategory");
  if (achCategory) achCategory.innerHTML = '<option value="" disabled selected>Select Category</option>' + 
    db.categories.map(c => `<option value="${c.category_id}">${c.category_name}</option>`).join('');

  // Populate reports & filters category choices
  const filterCat = document.getElementById("filterCategory");
  if (filterCat) filterCat.innerHTML = '<option value="">All Categories</option>' + 
    db.categories.map(c => `<option value="${c.category_id}">${c.category_name}</option>`).join('');

  const reportCat = document.getElementById("reportCategory");
  if (reportCat) reportCat.innerHTML = '<option value="">All Categories</option>' + 
    db.categories.map(c => `<option value="${c.category_name}">${c.category_name}</option>`).join('');

  // Populate reports student selector
  const reportStudent = document.getElementById("reportStudent");
  if (reportStudent) {
    reportStudent.innerHTML = '<option value="0">All Students</option>' + 
      db.students.map(s => `<option value="${s.student_id}">${s.first_name} ${s.last_name} (${s.roll_no})</option>`).join('');
  }
}

// Adjust prefilled credentials in sign in form for easier demo testing
function adjustLoginCredentials(val) {
  const emailInput = document.getElementById("loginEmail");
  if (val === 'student') {
    emailInput.value = "laasya@college.edu";
  } else if (val === 'faculty') {
    emailInput.value = "amit.cse@college.edu";
  } else {
    emailInput.value = "admin@college.edu";
  }
}

// =====================================================================
// AUTHENTICATION LOGIC (MOCK SQL INSERT / SELECT)
// =====================================================================

function switchAuthTab(tab) {
  document.getElementById("tabLogin").classList.toggle("active", tab === 'login');
  document.getElementById("tabRegister").classList.toggle("active", tab === 'register');
  document.getElementById("loginForm").classList.toggle("active", tab === 'login');
  document.getElementById("registerForm").classList.toggle("active", tab === 'register');
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const portal = document.getElementById("loginPortal").value;
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (portal === 'student') {
    // SELECT * FROM students JOIN departments ON ... WHERE email = ? AND password = ?
    const student = db.students.find(s => s.email.toLowerCase() === email.toLowerCase());
    if (student && student.password === password) {
      const dept = db.departments.find(d => d.dept_id === student.dept_id);
      currentUser = { ...student, dept_code: dept.dept_code, dept_name: dept.dept_name };
      currentRole = 'Student';
    }
  } else {
    // SELECT * FROM faculty JOIN departments ON ... WHERE email = ? AND password = ?
    const facultyUser = db.faculty.find(f => f.email.toLowerCase() === email.toLowerCase());
    if (facultyUser && facultyUser.password === password) {
      const dept = db.departments.find(d => d.dept_id === facultyUser.dept_id);
      currentUser = { ...facultyUser, dept_code: dept.dept_code, dept_name: dept.dept_name };
      currentRole = facultyUser.role; // 'Faculty' or 'Admin'
    }
  }

  if (currentUser) {
    sessionStorage.setItem("active_user", JSON.stringify(currentUser));
    sessionStorage.setItem("active_role", currentRole);
    document.getElementById("authOverlay").style.display = "none";
    showToast(`Welcome back, ${currentUser.first_name}!`, "success");
    
    // Set Active role switcher button matching the logged in user
    updateRoleSwitcherButtons(currentRole);
    updateSidebarProfile();
    configureRoleUI();
    showView('dashboard');
  } else {
    showToast("Invalid credentials. Try again.", "error");
  }
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  
  const roll_no = document.getElementById("regRollNo").value.trim().toUpperCase();
  const year = parseInt(document.getElementById("regYear").value);
  const first_name = document.getElementById("regFirstName").value.trim();
  const last_name = document.getElementById("regLastName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const dept_id = parseInt(document.getElementById("regDept").value);
  const password = document.getElementById("regPassword").value;

  // Enforce Unique Constraints (SQL UNIQUE check)
  const existsEmail = db.students.some(s => s.email.toLowerCase() === email.toLowerCase());
  const existsRoll = db.students.some(s => s.roll_no === roll_no);

  if (existsEmail || existsRoll) {
    showToast("Email or Roll number already registered.", "error");
    return;
  }

  // INSERT INTO students VALUES (...)
  const newStudent = {
    student_id: db.students.length + 1,
    roll_no: roll_no,
    first_name: first_name,
    last_name: last_name,
    email: email,
    password: password,
    dept_id: dept_id,
    current_year: year,
    created_at: new Date().toISOString()
  };

  db.students.push(newStudent);
  saveDBTable('students', db.students);

  showToast("Account created successfully! Please sign in.", "success");
  document.getElementById("registerForm").reset();
  switchAuthTab('login');
}

function handleLogout() {
  sessionStorage.clear();
  currentUser = null;
  currentRole = null;
  document.getElementById("authOverlay").style.display = "flex";
}

// Role Switcher for Demo Validation
function switchDemoSession(role) {
  if (role === 'student') {
    const student = db.students[0]; // Laasya
    const dept = db.departments.find(d => d.dept_id === student.dept_id);
    currentUser = { ...student, dept_code: dept.dept_code, dept_name: dept.dept_name };
    currentRole = 'Student';
  } else if (role === 'faculty') {
    const facultyUser = db.faculty.find(f => f.role === 'Faculty'); // Dr. Amit Sharma
    const dept = db.departments.find(d => d.dept_id === facultyUser.dept_id);
    currentUser = { ...facultyUser, dept_code: dept.dept_code, dept_name: dept.dept_name };
    currentRole = 'Faculty';
  } else if (role === 'admin') {
    const adminUser = db.faculty.find(f => f.role === 'Admin'); // Dr. Rajesh Kumar
    const dept = db.departments.find(d => d.dept_id === adminUser.dept_id);
    currentUser = { ...adminUser, dept_code: dept.dept_code, dept_name: dept.dept_name };
    currentRole = 'Admin';
  }

  sessionStorage.setItem("active_user", JSON.stringify(currentUser));
  sessionStorage.setItem("active_role", currentRole);
  updateRoleSwitcherButtons(currentRole);
  updateSidebarProfile();
  configureRoleUI();
  showView('dashboard');
  showToast(`Switched to demo role: ${currentRole}`, "warning");
}

function updateRoleSwitcherButtons(role) {
  const btns = document.querySelectorAll(".role-btn");
  btns.forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-role") === role.toLowerCase());
  });
}

function updateSidebarProfile() {
  if (!currentUser) return;
  document.getElementById("userInitials").textContent = `${currentUser.first_name[0]}${currentUser.last_name[0]}`;
  document.getElementById("userName").textContent = `${currentUser.first_name} ${currentUser.last_name}`;
  document.getElementById("userRoleBadge").textContent = `${currentRole} (${currentUser.dept_code})`;
}

// Restructure visible menus depending on student or verifier/admin roles
function configureRoleUI() {
  const menuVerify = document.getElementById("menu-verify");
  const menuSubmit = document.getElementById("menu-submit");
  const menuMyAchievements = document.getElementById("menu-achievements");
  
  const adminFilters = document.getElementById("admin-dashboard-filters");
  const adminChartsGrid = document.getElementById("admin-charts-grid");
  const standardGrid = document.getElementById("standard-dashboard-grid");
  
  if (currentRole === 'Student') {
    menuVerify.style.display = "none";
    menuSubmit.style.display = "block";
    menuMyAchievements.style.display = "block";
    menuMyAchievements.querySelector("a").innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 6H2v14a2 2 0 0 0 2 2h14v-2H4V6zm16-4H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 14H8V4h12v12z"/></svg> My Submissions`;
    
    if (adminFilters) adminFilters.style.display = "none";
    if (adminChartsGrid) adminChartsGrid.style.display = "none";
    if (standardGrid) standardGrid.style.display = "grid";
  } else {
    menuVerify.style.display = "block";
    menuSubmit.style.display = "none";
    menuMyAchievements.style.display = "block";
    menuMyAchievements.querySelector("a").innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 6H2v14a2 2 0 0 0 2 2h14v-2H4V6zm16-4H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 14H8V4h12v12z"/></svg> All Submissions`;
    const verifierDeptName = document.getElementById("verifierDeptName");
    if (verifierDeptName) verifierDeptName.textContent = currentUser.dept_code;
    
    if (currentRole === 'Admin') {
      if (adminFilters) adminFilters.style.display = "flex";
      if (adminChartsGrid) adminChartsGrid.style.display = "grid";
      if (standardGrid) standardGrid.style.display = "none";
    } else {
      if (adminFilters) adminFilters.style.display = "none";
      if (adminChartsGrid) adminChartsGrid.style.display = "none";
      if (standardGrid) standardGrid.style.display = "grid";
    }
  }
}

// =====================================================================
// ROUTING VIEWS IN SINGLE PAGE APPLICATION
// =====================================================================

function showView(viewId) {
  // Remove active state from all views and menus
  document.querySelectorAll(".view-container").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".sidebar-menu .menu-item").forEach(m => m.classList.remove("active"));
  
  // Set active
  document.getElementById(`view-${viewId}`).classList.add("active");
  const menuItem = document.getElementById(`menu-${viewId}`);
  if (menuItem) menuItem.classList.add("active");

  // Format Header title
  const titles = {
    dashboard: "Dashboard Overview",
    submit: "Submit Achievement Details",
    achievements: currentRole === 'Student' ? "My Achievements Submissions" : "Department Achievement Audit Trail",
    verify: "Faculty Verification Center",
    leaderboard: "Dynamic Leaderboard Ranks",
    reports: "Reports & Aggregate Analytics",
    dbview: "DBMS Architecture & SQL Schemas"
  };
  
  document.getElementById("currentViewTitle").textContent = titles[viewId] || "Achievements Hub";

  // Trigger loading triggers for sections
  if (viewId === 'dashboard') {
    loadDashboardStats();
  } else if (viewId === 'achievements') {
    loadSubmissionsTable();
  } else if (viewId === 'verify') {
    loadPendingVerificationsTable();
  } else if (viewId === 'leaderboard') {
    loadLeaderboard();
  } else if (viewId === 'reports') {
    generateFilteredReport();
  }
}

// =====================================================================
// DRAG AND DROP FILE UPLOAD PREVIEW
// =====================================================================

function setupDragAndDrop() {
  const box = document.getElementById("fileUploadBox");
  if (!box) return;

  ['dragenter', 'dragover'].forEach(name => {
    box.addEventListener(name, (e) => {
      e.preventDefault();
      box.classList.add("dragover");
    }, false);
  });

  ['dragleave', 'drop'].forEach(name => {
    box.addEventListener(name, (e) => {
      e.preventDefault();
      box.classList.remove("dragover");
    }, false);
  });

  box.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files.length) {
      document.getElementById("achCertificate").files = files;
      handleFile(files[0]);
    }
  }, false);
}

function handleFileSelect(e) {
  const files = e.target.files;
  if (files.length) {
    handleFile(files[0]);
  }
}

function handleFile(file) {
  const reader = new FileReader();
  selectedFileName = file.name;

  reader.onload = function(e) {
    selectedFileBase64 = e.target.result;
    document.getElementById("fileUploadBox").style.display = "none";
    document.getElementById("filePreviewName").textContent = selectedFileName;
    document.getElementById("filePreviewBox").style.display = "flex";
  };
  reader.readAsDataURL(file);
}

function removeSelectedFile() {
  selectedFileBase64 = null;
  selectedFileName = null;
  document.getElementById("achCertificate").value = "";
  document.getElementById("filePreviewBox").style.display = "none";
  document.getElementById("fileUploadBox").style.display = "flex";
}

// Trigger specialization inputs depending on categories
function toggleSpecializationForm(categoryId) {
  // Category IDs: 1: Academic, 2: Technical/Hackathons, 3: Research, 4: Sports, 5: Cultural
  document.getElementById("spec-internship").classList.remove("active");
  document.getElementById("spec-competition").classList.remove("active");
  document.getElementById("spec-award").classList.remove("active");

  const cat = db.categories.find(c => c.category_id == categoryId);
  if (!cat) return;

  if (cat.category_name === 'Technical & Hackathons') {
    // Show either internship or competition options
    document.getElementById("spec-competition").classList.add("active");
  } else if (cat.category_name === 'Research & Publications') {
    document.getElementById("spec-competition").classList.add("active");
  } else if (cat.category_name === 'Sports & Athletics') {
    document.getElementById("spec-competition").classList.add("active");
    document.getElementById("spec-award").classList.add("active");
  } else if (cat.category_name === 'Cultural & Arts') {
    document.getElementById("spec-competition").classList.add("active");
  }
}

// =====================================================================
// CORE WORKFLOW: SUBMISSION & MOCK DATABASE INSERTS
// =====================================================================

function handleAchievementSubmit(e) {
  e.preventDefault();

  const category_id = parseInt(document.getElementById("achCategory").value);
  const date = document.getElementById("achDate").value;
  const title = document.getElementById("achTitle").value.trim();
  const desc = document.getElementById("achDescription").value.trim();
  const academic_year = parseInt(document.getElementById("achAcademicYear").value) || new Date(date).getFullYear() || 2026;

  if (!selectedFileBase64) {
    showToast("Please upload a certificate.", "error");
    return;
  }

  // INSERT INTO achievements
  const achievement_id = db.achievements.length + 1;
  const newAch = {
    achievement_id: achievement_id,
    student_id: currentUser.student_id,
    category_id: category_id,
    title: title,
    description: desc,
    achievement_date: date,
    submission_date: new Date().toISOString().slice(0, 10),
    academic_year: academic_year,
    status: 'Pending',
    points_awarded: 0,
    created_at: new Date().toISOString()
  };

  db.achievements.push(newAch);
  saveDBTable('achievements', db.achievements);

  // INSERT INTO certificates
  const newCert = {
    certificate_id: db.certificates.length + 1,
    achievement_id: achievement_id,
    file_path: selectedFileBase64, // Store base64 data for visual inspection
    file_name: selectedFileName
  };
  db.certificates.push(newCert);
  saveDBTable('certificates', db.certificates);

  // Insert into specialization tables if active
  const cat = db.categories.find(c => c.category_id == category_id);
  
  if (cat.category_name === 'Technical & Hackathons' || cat.category_name === 'Research & Publications' || cat.category_name === 'Sports & Athletics' || cat.category_name === 'Cultural & Arts') {
    const comp_name = document.getElementById("specCompOrganizer").value.trim() ? title : "";
    const organizer = document.getElementById("specCompOrganizer").value.trim();
    const level = document.getElementById("specCompLevel").value;

    if (organizer) {
      db.competitions.push({
        competition_id: db.competitions.length + 1,
        achievement_id: achievement_id,
        comp_name: title,
        organized_by: organizer,
        comp_date: date,
        comp_level: level
      });
      saveDBTable('competitions', db.competitions);
    }
  }

  // If sports or others also have award cash prizes
  if (document.getElementById("spec-award").classList.contains("active")) {
    const award_type = document.getElementById("specAwardType").value.trim();
    const amount = parseFloat(document.getElementById("specAwardCash").value) || 0.00;
    const sponsor = document.getElementById("specAwardSponsor").value.trim();

    if (award_type) {
      db.awards.push({
        award_id: db.awards.length + 1,
        achievement_id: achievement_id,
        award_type: award_type,
        cash_prize_amount: amount,
        sponsor: sponsor || "College Management"
      });
      saveDBTable('awards', db.awards);
    }
  }

  showToast("Achievement submitted successfully! Pending verification.", "success");
  
  // Reset fields
  document.getElementById("submitAchievementForm").reset();
  removeSelectedFile();
  toggleSpecializationForm(0);
  
  showView('dashboard');
}

// =====================================================================
// DATA LOADING AND RENDERERS (SQL VIEW / JOIN SIMULATIONS)
// =====================================================================

function loadDashboardStats() {
  const currentStudentsList = db.students;
  const currentAchievements = db.achievements;
  const currentCategories = db.categories;

  // Retrieve dashboard filter values
  let yearFilter = 0;
  let yearType = 'Academic';
  const filterYearEl = document.getElementById("dashFilterYear");
  const filterYearTypeEl = document.getElementById("dashFilterYearType");
  if (filterYearEl) yearFilter = parseInt(filterYearEl.value) || 0;
  if (filterYearTypeEl) yearType = filterYearTypeEl.value || 'Academic';

  let list = [];
  if (currentRole === 'Student') {
    // Only student's own stats
    list = currentAchievements.filter(a => a.student_id === currentUser.student_id);
  } else if (currentRole === 'Faculty') {
    // Faculty sees stats for their department only
    const deptStudents = currentStudentsList.filter(s => s.dept_id === currentUser.dept_id).map(s => s.student_id);
    list = currentAchievements.filter(a => deptStudents.includes(a.student_id));
  } else {
    // Admin sees all
    list = currentAchievements;
  }

  // Apply dashboard filters
  if (yearFilter > 0) {
    list = list.filter(a => {
      if (yearType === 'Academic') {
        return a.academic_year === yearFilter;
      } else {
        const subDate = a.submission_date || a.created_at;
        return subDate && new Date(subDate).getFullYear() === yearFilter;
      }
    });
  }

  const approved = list.filter(a => a.status === 'Approved');
  const pending = list.filter(a => a.status === 'Pending');
  const rejected = list.filter(a => a.status === 'Rejected');

  // Sum points: SUM(points_awarded)
  const totalPoints = approved.reduce((sum, a) => sum + a.points_awarded, 0);

  document.getElementById("stat-points").textContent = totalPoints;
  document.getElementById("stat-approved").textContent = approved.length;
  document.getElementById("stat-pending").textContent = pending.length;
  document.getElementById("stat-rejected").textContent = rejected.length;

  const totalAchEl = document.getElementById("stat-total");
  if (totalAchEl) totalAchEl.textContent = list.length;

  const dashCountText = document.getElementById("dashTotalCountText");
  if (dashCountText) dashCountText.textContent = list.length;

  // Render recent submissions
  const recent = [...list].sort((a,b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 5);
  const recentTable = document.getElementById("dashboardRecentTable");
  
  if (recent.length === 0) {
    recentTable.innerHTML = `<tr><td colspan="6" style="text-align:center; color: var(--text-muted);">No records found.</td></tr>`;
  } else {
    recentTable.innerHTML = recent.map(r => {
      const cat = currentCategories.find(c => c.category_id === r.category_id);
      const cert = db.certificates.find(c => c.achievement_id === r.achievement_id);
      return `
        <tr>
          <td><strong style="color:var(--text-primary)">${r.title}</strong></td>
          <td>${cat ? cat.category_name : 'General'}</td>
          <td>${r.achievement_date}</td>
          <td><span class="badge ${r.status.toLowerCase()}">${r.status}</span></td>
          <td><strong style="color: var(--accent-success)">+${r.points_awarded}</strong></td>
          <td>
            ${cert ? `<button class="action-btn view" onclick="previewCertificate(${r.achievement_id})">👁️</button>` : '-'}
          </td>
        </tr>
      `;
    }).join('');
  }

  // Update Charts
  if (currentRole === 'Admin') {
    renderAdminCharts(list);
  } else {
    renderCategoryChart(approved);
  }
}

let yearlyGrowthChartObj = null;
let deptComparisonChartObj = null;
let categoryDistChartObj = null;
let topStudentsChartObj = null;

function renderAdminCharts(filteredList) {
  // 1. Year-wise Growth (Line Chart)
  // We want to show trends of all years, so we use db.achievements (all records)
  const growthCtx = document.getElementById("chartYearlyGrowth").getContext("2d");
  const years = [2024, 2025, 2026];
  const growthData = years.map(y => {
    return db.achievements.filter(a => a.status === 'Approved' && a.academic_year === y).length;
  });
  
  if (yearlyGrowthChartObj) yearlyGrowthChartObj.destroy();
  yearlyGrowthChartObj = new Chart(growthCtx, {
    type: 'line',
    data: {
      labels: years.map(y => `AY ${y}`),
      datasets: [{
        label: 'Approved Achievements',
        data: growthData,
        borderColor: '#ec4899',
        backgroundColor: 'rgba(236, 72, 153, 0.15)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#ec4899',
        pointRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', stepSize: 1 } },
        x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
      },
      plugins: { legend: { display: false } }
    }
  });

  // 2. Department-wise Comparison (Bar Chart)
  const deptCtx = document.getElementById("chartDeptComparison").getContext("2d");
  const deptLabels = db.departments.map(d => d.dept_code);
  const deptCounts = db.departments.map(d => {
    const deptStudentIds = db.students.filter(s => s.dept_id === d.dept_id).map(s => s.student_id);
    return filteredList.filter(a => deptStudentIds.includes(a.student_id)).length;
  });

  if (deptComparisonChartObj) deptComparisonChartObj.destroy();
  deptComparisonChartObj = new Chart(deptCtx, {
    type: 'bar',
    data: {
      labels: deptLabels,
      datasets: [{
        label: 'Achievements Count',
        data: deptCounts,
        backgroundColor: 'rgba(6, 182, 212, 0.45)',
        borderColor: '#06b6d4',
        borderWidth: 2,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', stepSize: 1 } },
        x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
      },
      plugins: { legend: { display: false } }
    }
  });

  // 3. Category-wise Distribution (Doughnut Chart)
  const catDistCtx = document.getElementById("chartCategoryDist").getContext("2d");
  const catLabels = db.categories.map(c => c.category_name);
  const catCounts = db.categories.map(c => {
    return filteredList.filter(a => a.category_id === c.category_id).length;
  });

  if (categoryDistChartObj) categoryDistChartObj.destroy();
  categoryDistChartObj = new Chart(catDistCtx, {
    type: 'doughnut',
    data: {
      labels: catLabels,
      datasets: [{
        data: catCounts,
        backgroundColor: [
          'rgba(139, 92, 246, 0.55)',
          'rgba(6, 182, 212, 0.55)',
          'rgba(236, 72, 153, 0.55)',
          'rgba(16, 185, 129, 0.55)',
          'rgba(245, 158, 11, 0.55)'
        ],
        borderColor: '#0f1524',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: { color: '#94a3b8', font: { size: 10 } }
        }
      }
    }
  });

  // 4. Top Performing Students (Horizontal Bar Chart)
  const topCtx = document.getElementById("chartTopStudents").getContext("2d");
  const studentPoints = db.students.map(s => {
    const studentAchs = filteredList.filter(a => a.student_id === s.student_id && a.status === 'Approved');
    const points = studentAchs.reduce((sum, a) => sum + a.points_awarded, 0);
    return { name: `${s.first_name} ${s.last_name.slice(0,1)}. (${s.roll_no})`, points };
  });
  
  // Sort and take top 5
  studentPoints.sort((a, b) => b.points - a.points);
  const topStudents = studentPoints.slice(0, 5).filter(s => s.points > 0);
  
  // Empty state handling
  const finalLabels = topStudents.length > 0 ? topStudents.map(s => s.name) : ['No points'];
  const finalData = topStudents.length > 0 ? topStudents.map(s => s.points) : [0];

  if (topStudentsChartObj) topStudentsChartObj.destroy();
  topStudentsChartObj = new Chart(topCtx, {
    type: 'bar',
    data: {
      labels: finalLabels,
      datasets: [{
        label: 'Approved Points',
        data: finalData,
        backgroundColor: 'rgba(16, 185, 129, 0.45)',
        borderColor: '#10b981',
        borderWidth: 2,
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
        y: { grid: { display: false }, ticks: { color: '#94a3b8' } }
      },
      plugins: { legend: { display: false } }
    }
  });
}

function renderCategoryChart(approvedAchievements) {
  const categoriesMap = {};
  db.categories.forEach(c => {
    categoriesMap[c.category_name] = 0;
  });

  approvedAchievements.forEach(a => {
    const cat = db.categories.find(c => c.category_id === a.category_id);
    if (cat) {
      categoriesMap[cat.category_name] += a.points_awarded;
    }
  });

  const labels = Object.keys(categoriesMap);
  const data = Object.values(categoriesMap);

  const ctx = document.getElementById("chartCategories").getContext("2d");
  
  if (categoryChartObj) {
    categoryChartObj.destroy();
  }

  categoryChartObj = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Approved Points',
        data: data,
        backgroundColor: [
          'rgba(139, 92, 246, 0.45)', // Violet
          'rgba(6, 182, 212, 0.45)',  // Cyan
          'rgba(236, 72, 153, 0.45)', // Pink
          'rgba(16, 185, 129, 0.45)', // Emerald
          'rgba(245, 158, 11, 0.45)'  // Amber
        ],
        borderColor: [
          '#8b5cf6', '#06b6d4', '#ec4899', '#10b981', '#f59e0b'
        ],
        borderWidth: 2,
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#94a3b8' }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#94a3b8' }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function loadSubmissionsTable() {
  const tbody = document.getElementById("achievementsTableBody");
  applyAchievementsFilter();
}

function applyAchievementsFilter() {
  const search = document.getElementById("filterSearch").value.toLowerCase();
  const categoryId = document.getElementById("filterCategory").value;
  const status = document.getElementById("filterStatus").value;
  const tbody = document.getElementById("achievementsTableBody");

  // Simulate SQL filter logic
  let filtered = db.achievements.map(a => {
    const student = db.students.find(s => s.student_id === a.student_id);
    const category = db.categories.find(c => c.category_id === a.category_id);
    return { ...a, student, category };
  });

  // Role restriction
  if (currentRole === 'Student') {
    filtered = filtered.filter(a => a.student_id === currentUser.student_id);
  } else if (currentRole === 'Faculty') {
    // Only see achievements of students from their department
    filtered = filtered.filter(a => a.student.dept_id === currentUser.dept_id);
  }

  // Filter conditions
  if (categoryId) {
    filtered = filtered.filter(a => a.category_id == categoryId);
  }
  if (status) {
    filtered = filtered.filter(a => a.status === status);
  }
  if (search) {
    filtered = filtered.filter(a => 
      a.title.toLowerCase().includes(search) || 
      a.description.toLowerCase().includes(search) ||
      `${a.student.first_name} ${a.student.last_name}`.toLowerCase().includes(search)
    );
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color: var(--text-muted);">No records match criteria.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(a => {
    const isVerifier = currentRole === 'Faculty' || currentRole === 'Admin';
    const isPending = a.status === 'Pending';
    return `
      <tr>
        <td>
          <div style="font-weight:700;">${a.student.first_name} ${a.student.last_name}</div>
          <div style="font-size:0.75rem; color:var(--text-secondary);">${a.student.roll_no}</div>
        </td>
        <td><strong style="color:var(--text-primary);">${a.title}</strong></td>
        <td>${a.category ? a.category.category_name : 'General'}</td>
        <td>${a.achievement_date}</td>
        <td><span class="badge ${a.status.toLowerCase()}">${a.status}</span></td>
        <td><strong style="color:var(--accent-success)">+${a.points_awarded}</strong></td>
        <td>
          <div style="display:flex; gap:8px;">
            <button class="action-btn view" onclick="previewCertificate(${a.achievement_id})" title="Preview Certificate">👁️</button>
            ${isVerifier && isPending ? `<button class="action-btn verify" onclick="openVerifyAudit(${a.achievement_id})" title="Verify / Audit">📝</button>` : ''}
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// Load Pending achievements for verification view
function loadPendingVerificationsTable() {
  const tbody = document.getElementById("verifyTableBody");

  // Get achievements where status = 'Pending' AND student department matches faculty department
  let pendingList = db.achievements.filter(a => a.status === 'Pending').map(a => {
    const student = db.students.find(s => s.student_id === a.student_id);
    const category = db.categories.find(c => c.category_id === a.category_id);
    return { ...a, student, category };
  });

  if (currentRole === 'Faculty') {
    pendingList = pendingList.filter(a => a.student.dept_id === currentUser.dept_id);
  }

  if (pendingList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color: var(--text-muted); padding:30px;">No pending achievements to audit. All clean! 🎉</td></tr>`;
    return;
  }

  tbody.innerHTML = pendingList.map(a => `
    <tr>
      <td><strong style="font-family: monospace;">${a.student.roll_no}</strong></td>
      <td>${a.student.first_name} ${a.student.last_name}</td>
      <td><strong style="color:var(--text-primary)">${a.title}</strong></td>
      <td>${a.category.category_name}</td>
      <td>${a.achievement_date}</td>
      <td>
        <div style="display:flex; gap:8px;">
          <button class="action-btn view" onclick="previewCertificate(${a.achievement_id})" title="View Certificate">👁️</button>
          <button class="action-btn verify" onclick="openVerifyAudit(${a.achievement_id})" title="Audit Decision">📝</button>
        </div>
      </td>
    </tr>
  `).join('');
}

// =====================================================================
// SYSTEM AUDIT & MYSQL TRIGGERS SIMULATION
// =====================================================================

function openVerifyAudit(achievementId) {
  const ach = db.achievements.find(a => a.achievement_id === achievementId);
  if (!ach) return;

  document.getElementById("auditAchievementId").value = achievementId;
  document.getElementById("auditTitleText").textContent = ach.title;
  document.getElementById("auditRemarks").value = "";
  
  document.getElementById("verifyAuditModal").style.display = "flex";
}

function closeVerifyModal() {
  document.getElementById("verifyAuditModal").style.display = "none";
}

function submitVerifyAudit(e) {
  e.preventDefault();
  
  const achId = parseInt(document.getElementById("auditAchievementId").value);
  const status = document.getElementById("auditStatus").value; // 'Approved' or 'Rejected'
  const remarks = document.getElementById("auditRemarks").value.trim();

  // 1. INSERT INTO verifications
  const verification_id = db.verifications.length + 1;
  const newVerification = {
    verification_id: verification_id,
    achievement_id: achId,
    faculty_id: currentUser.faculty_id || 1, // Default to Rajesh Kumar if Admin
    verification_date: new Date().toISOString(),
    remarks: remarks,
    status_updated: status
  };

  db.verifications.push(newVerification);
  saveDBTable('verifications', db.verifications);

  // 2. SIMULATE TRIGGER: after_verification_insert
  // Retrieve the base points for category
  const ach = db.achievements.find(a => a.achievement_id === achId);
  const cat = db.categories.find(c => c.category_id === ach.category_id);
  const basePoints = cat ? cat.base_points : 50;

  if (status === 'Approved') {
    ach.status = 'Approved';
    ach.points_awarded = basePoints;
  } else {
    ach.status = 'Rejected';
    ach.points_awarded = 0;
  }

  // Update achievements database
  saveDBTable('achievements', db.achievements);

  showToast(`Verification committed. Trigger executed successfully (+${ach.points_awarded} pts).`, "success");
  closeVerifyModal();

  // Refresh active view
  const activeView = document.querySelector(".view-container.active").id.replace("view-", "");
  showView(activeView);
}

// =====================================================================
// STORED PROCEDURE & LEADERBOARD SIMULATION
// =====================================================================

function loadLeaderboard() {
  const tbody = document.getElementById("leaderboardTableBody");

  // Read interactive filters
  const yearFilter = parseInt(document.getElementById("leaderboardYear").value) || 0;
  const yearType = document.getElementById("leaderboardYearType").value || 'Academic';
  const deptFilter = document.getElementById("leaderboardDept").value || '0';

  // Call simulated GetStudentLeaderboard() with year and department filters
  const leaderboardData = db.students.map(student => {
    const dept = db.departments.find(d => d.dept_id === student.dept_id);
    
    // Filter achievements based on status and year criteria
    let approvedAchs = db.achievements.filter(a => a.student_id === student.student_id && a.status === 'Approved');
    
    if (yearFilter > 0) {
      approvedAchs = approvedAchs.filter(a => {
        if (yearType === 'Academic') {
          return a.academic_year === yearFilter;
        } else {
          const subDate = a.submission_date || a.created_at;
          return subDate && new Date(subDate).getFullYear() === yearFilter;
        }
      });
    }

    const totalPoints = approvedAchs.reduce((sum, a) => sum + a.points_awarded, 0);
    
    return {
      student_id: student.student_id,
      roll_no: student.roll_no,
      name: `${student.first_name} ${student.last_name}`,
      dept_id: student.dept_id,
      dept_code: dept ? dept.dept_code : 'N/A',
      year: student.current_year,
      approved_count: approvedAchs.length,
      total_points: totalPoints
    };
  });

  // Filter department-wise
  let filteredLeaderboard = leaderboardData;
  if (deptFilter !== '0') {
    filteredLeaderboard = leaderboardData.filter(s => s.dept_code === deptFilter);
  }

  // Rank sorting (DENSE_RANK)
  filteredLeaderboard.sort((a, b) => b.total_points - a.total_points);

  let rank = 1;
  tbody.innerHTML = filteredLeaderboard.map((s, idx) => {
    if (idx > 0 && s.total_points < filteredLeaderboard[idx - 1].total_points) {
      rank = idx + 1;
    }
    
    let rankBadge = `<span class="rank-badge rank-other">${rank}</span>`;
    if (rank === 1) rankBadge = `<span class="rank-badge rank-1">🥇</span>`;
    else if (rank === 2) rankBadge = `<span class="rank-badge rank-2">🥈</span>`;
    else if (rank === 3) rankBadge = `<span class="rank-badge rank-3">🥉</span>`;

    return `
      <tr>
        <td style="text-align: center;">${rankBadge}</td>
        <td><strong style="font-family: monospace;">${s.roll_no}</strong></td>
        <td><strong>${s.name}</strong></td>
        <td>${s.dept_code}</td>
        <td>${s.year} Year</td>
        <td>${s.approved_count} Approved</td>
        <td><strong style="color: var(--accent-success); font-size:1.05rem;">${s.total_points} Pts</strong></td>
      </tr>
    `;
  }).join('');
}

// =====================================================================
// REPORTS GENERATION (SQL VIEW JOIN SIMULATION & CSV EXPORT)
// =====================================================================

let filteredReportData = [];

function generateFilteredReport() {
  const deptFilter = document.getElementById("reportDept").value;
  const catFilter = document.getElementById("reportCategory").value;
  const studYearFilter = parseInt(document.getElementById("reportStudentYear").value) || 0;
  const studentIdFilter = parseInt(document.getElementById("reportStudent").value) || 0;
  const yearFilter = parseInt(document.getElementById("reportYear").value) || 0;
  const yearType = document.getElementById("reportYearType").value || 'Academic';
  const statusFilter = document.getElementById("reportStatus").value;
  const tbody = document.getElementById("reportsTableBody");

  // Querying simulated data (directly from achievements instead of view, to support all statuses!)
  const viewData = db.achievements.map(a => {
    const student = db.students.find(s => s.student_id === a.student_id);
    const dept = db.departments.find(d => d.dept_id === student.dept_id);
    const cat = db.categories.find(c => c.category_id === a.category_id);
    return {
      roll_no: student.roll_no,
      student_name: `${student.first_name} ${student.last_name}`,
      dept_code: dept ? dept.dept_code : '',
      category_name: cat ? cat.category_name : '',
      title: a.title,
      description: a.description,
      achievement_date: a.achievement_date,
      submission_date: a.submission_date || a.created_at,
      academic_year: a.academic_year,
      status: a.status,
      points: a.points_awarded,
      student_id: a.student_id,
      student_year: student.current_year
    };
  });

  filteredReportData = viewData.filter(r => {
    if (deptFilter && r.dept_code !== deptFilter) return false;
    if (catFilter && r.category_name !== catFilter) return false;
    if (studYearFilter > 0 && r.student_year !== studYearFilter) return false;
    if (studentIdFilter > 0 && r.student_id !== studentIdFilter) return false;
    if (statusFilter && r.status !== statusFilter) return false;
    if (yearFilter > 0) {
      if (yearType === 'Academic') {
        if (r.academic_year !== yearFilter) return false;
      } else {
        const subYear = new Date(r.submission_date).getFullYear();
        if (subYear !== yearFilter) return false;
      }
    }
    return true;
  });

  if (filteredReportData.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color: var(--text-muted);">No records found. Adjust filters.</td></tr>`;
    return;
  }

  tbody.innerHTML = filteredReportData.map(r => `
    <tr>
      <td><strong style="font-family: monospace;">${r.roll_no}</strong></td>
      <td>${r.student_name}</td>
      <td>${r.dept_code}</td>
      <td>${r.category_name}</td>
      <td><strong style="color:var(--text-primary)">${r.title}</strong></td>
      <td>${r.achievement_date}</td>
      <td><span class="badge ${r.status.toLowerCase()}">${r.status}</span></td>
      <td><strong style="color: var(--accent-success)">+${r.points}</strong></td>
    </tr>
  `).join('');
}

function exportReport(type) {
  if (filteredReportData.length === 0) {
    showToast("No data to export.", "error");
    return;
  }

  if (type === 'excel') {
    const csvRows = [];
    // Headers
    csvRows.push(['Roll No', 'Student Name', 'Department', 'Category', 'Title', 'Date', 'Submission Date', 'Academic Year', 'Status', 'Points Awarded'].join(','));

    // Content
    filteredReportData.forEach(r => {
      const row = [
        `"${r.roll_no}"`,
        `"${r.student_name}"`,
        `"${r.dept_code}"`,
        `"${r.category_name}"`,
        `"${r.title.replace(/"/g, '""')}"`,
        `"${r.achievement_date}"`,
        `"${r.submission_date.slice(0, 10)}"`,
        r.academic_year,
        `"${r.status}"`,
        r.points
      ];
      csvRows.push(row.join(','));
    });

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `Achievements_Report_${new Date().toISOString().slice(0,10)}.csv`);
    a.click();
    showToast("Excel/CSV report downloaded.", "success");
  } else if (type === 'pdf') {
    // Create printable document in a new window
    const printWindow = window.open('', '_blank');
    const deptFilter = document.getElementById("reportDept").value || 'All';
    const catFilter = document.getElementById("reportCategory").value || 'All';
    const statusFilter = document.getElementById("reportStatus").value || 'All';
    const yearFilter = document.getElementById("reportYear").value;
    const yearType = document.getElementById("reportYearType").value;

    let yearStr = 'All Years';
    if (yearFilter !== '0') {
      yearStr = `${yearFilter} (${yearType} Year)`;
    }

    let rowsHtml = filteredReportData.map(r => `
      <tr>
        <td><strong>${r.roll_no}</strong></td>
        <td>${r.student_name}</td>
        <td>${r.dept_code}</td>
        <td>${r.category_name}</td>
        <td>${r.title}</td>
        <td>${r.achievement_date}</td>
        <td>${r.submission_date.slice(0, 10)}</td>
        <td>${r.academic_year}</td>
        <td><span class="badge ${r.status.toLowerCase()}">${r.status}</span></td>
        <td><strong>+${r.points}</strong></td>
      </tr>
    `).join('');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Student Achievements - Multi-Year Report</title>
        <style>
          body { font-family: 'Outfit', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1e293b; margin: 40px; }
          .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #8b5cf6; padding-bottom: 15px; margin-bottom: 25px; }
          .title { font-size: 24px; font-weight: 800; color: #1e1b4b; }
          .meta { font-size: 13px; color: #64748b; line-height: 1.5; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #e2e8f0; padding: 12px; text-align: left; font-size: 12px; }
          th { background-color: #f8fafc; color: #475569; font-weight: 700; }
          tr:nth-child(even) { background-color: #f8fafc; }
          .badge { padding: 4px 8px; border-radius: 4px; font-weight: 600; font-size: 10px; text-transform: uppercase; }
          .badge.approved { background-color: #d1fae5; color: #065f46; }
          .badge.pending { background-color: #fef3c7; color: #92400e; }
          .badge.rejected { background-color: #fee2e2; color: #991b1b; }
          .footer { margin-top: 50px; display: flex; justify-content: space-between; font-size: 12px; color: #64748b; }
          .signature-line { border-top: 1px solid #cbd5e1; width: 200px; margin-top: 40px; text-align: center; padding-top: 5px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="title">Student Achievement Tracking Portal</div>
            <div class="meta">Multi-Year Academic Report (Simulated Client Environment)</div>
          </div>
          <div class="meta" style="text-align: right;">
            Report Date: ${new Date().toISOString().slice(0, 10)} ${new Date().toTimeString().slice(0, 5)}<br>
            Total Records: ${filteredReportData.length}
          </div>
        </div>
        
        <div class="meta">
          <strong>Report Parameters:</strong><br>
          Department: ${deptFilter} | 
          Category: ${catFilter} | 
          Status: ${statusFilter} | 
          Year Filter: ${yearStr}
        </div>

        <table>
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Student Name</th>
              <th>Dept</th>
              <th>Category</th>
              <th>Title</th>
              <th>Ach. Date</th>
              <th>Sub. Date</th>
              <th>Acad. Year</th>
              <th>Status</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <div class="footer">
          <div>Generated by College Administration Portal</div>
          <div>
            <div class="signature-line">Authorized Signatory</div>
          </div>
        </div>
        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
    showToast("PDF report generation triggered in new window.", "success");
  }
}

// =====================================================================
// CERTIFICATE VISUAL INSPECTOR DIALOG
// =====================================================================

function previewCertificate(achievementId) {
  const cert = db.certificates.find(c => c.achievement_id === achievementId);
  const container = document.getElementById("certPreviewContainer");
  const modal = document.getElementById("certPreviewModal");
  const title = document.getElementById("certModalTitle");

  if (!cert) {
    showToast("No certificate mapped.", "error");
    return;
  }

  title.textContent = `Certificate: ${cert.file_name}`;

  if (cert.file_path.startsWith("data:image")) {
    container.innerHTML = `<img src="${cert.file_path}" class="cert-preview-image" alt="Certificate">`;
  } else {
    // Generate a premium mockup vector certificate since we are in localStorage environment!
    // This looks incredible.
    const ach = db.achievements.find(a => a.achievement_id === achievementId);
    const student = db.students.find(s => s.student_id === ach.student_id);
    const dept = db.departments.find(d => d.dept_id === student.dept_id);
    
    container.innerHTML = `
      <div class="cert-preview-mock">
        <div style="font-size: 0.8rem; letter-spacing:0.2em; text-transform:uppercase; color: var(--accent-primary)">Certificate of Achievement</div>
        <div style="font-size: 1.8rem; font-weight:800; margin:16px 0; font-family:var(--font-heading)">${student.first_name} ${student.last_name}</div>
        <div style="font-size: 0.95rem; color: var(--text-secondary); line-height:1.6; max-width:500px; margin: 0 auto 20px;">
          of the <strong style="color:var(--text-primary)">${dept.dept_name}</strong> department has been recognized for successfully completing/winning 
          <strong style="color:var(--text-primary); display:block; margin-top:6px; font-size:1.1rem;">"${ach.title}"</strong>
        </div>
        <div style="display:flex; justify-content:space-between; width:100%; border-top:1px solid rgba(255,255,255,0.06); padding-top:20px; font-size:0.8rem; color:var(--text-muted);">
          <div>Date: ${ach.achievement_date}</div>
          <div>Ref: CERT-2026-00${achievementId}</div>
        </div>
      </div>
    `;
  }

  modal.style.display = "flex";
}

function closeCertModal() {
  document.getElementById("certPreviewModal").style.display = "none";
}

// =====================================================================
// UTILITIES (TOASTS ETC)
// =====================================================================

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = "🔔";
  if (type === 'success') icon = "✅";
  else if (type === 'error') icon = "❌";
  else if (type === 'warning') icon = "⚠️";

  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  container.appendChild(toast);

  // Auto remove
  setTimeout(() => {
    toast.style.animation = "slideIn 0.3s reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}
