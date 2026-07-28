# Student Achievement Tracking Portal 🎓🏆

A complete, full-stack **Database Management System (DBMS) Mini-Project** designed for engineering institutions to track, verify, and analyze student achievements in Academics, Technical activities (Hackathons/Competitions), Research papers, Sports, and Cultural events.

## 🚀 Key Features
*   **Dual Mode Engine**: Runs immediately in any browser using a client-side mock database (`localStorage`) OR connects to a production **PHP/MySQL** stack (XAMPP/WAMP).
*   **Role-Based Dashboards**: Customized workspaces for **Students** (submit achievements, preview certificates), **Faculty** (audit/verify submissions from their department), and **Admins** (system-wide aggregates and stats).
*   **MySQL Triggers**: Automatically updates approval statuses and increments student ranking points when a verifier commits audit notes.
*   **Stored Procedures**: Computes real-time dynamic leaderboards using window dense ranking functions.
*   **Relational View**: Pre-aggregates cross-table parameters (students, categories, departments, and certificates) into a single database view `v_approved_achievements` for reporting.
*   **Export Analytics**: Renders aggregate counts and distributions using Chart.js, with options to download CSV sheets.

---

## 🛠️ Project Structure
```text
student-achievement-portal/
├── index.html            # Main web interface (SPA)
├── app.css               # Cosmic glassmorphic theme stylesheet
├── app.js                # Frontend controller & mock DB simulation
├── README.md             # Repository documentation
├── docs/
│   └── project_report.md # Formal DBMS mini-project report
└── backend/
    ├── schema.sql        # Database schema (10 tables, triggers, views, procedures)
    ├── config.php        # PDO database connection parameters
    ├── login.php         # Secure authentication controller
    ├── register.php      # Student registration endpoint
    ├── submit_achievement.php  # Form submission and file upload coordinator
    ├── verify_achievement.php  # Verifications & audit logging API
    ├── leaderboard.php   # Ranking aggregator API
    ├── reports.php       # Filtered analytical report provider (CSV exporter)
    └── get_achievements.php    # Contextual role-based query engine
```

---

## 💻 Tech Stack
*   **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (ES6+), Chart.js
*   **Backend**: PHP 8.x
*   **Database**: MySQL / MariaDB (Normalized up to 3NF)
*   **Documentation**: Markdown (standard format)

---

## ⚙️ How to Set Up Locally

### Method A: Instant Sandbox (No Server Required)
Simply double-click on `index.html` or open it with any web browser. The app runs a simulated MySQL engine in your browser's local storage. Prefilled login credentials for testing are provided on the login screen.

### Method B: Production Deployment (XAMPP / WAMP)
1. Copy the `student-achievement-portal` directory to your web server root (e.g. `C:/xampp/htdocs/`).
2. Start the Apache and MySQL modules in your control panel.
3. Open `http://localhost/phpmyadmin/` and create a database named `student_achievement_db`.
4. Import the SQL schemas and seeds from `backend/schema.sql`.
5. Open your browser and navigate to `http://localhost/student-achievement-portal/`.
