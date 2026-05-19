// ─── Attendance ────────────────────────────────────────────────────────────
export const traineeAttendance = {
  present: 42,
  total: 45,
  percentage: 93,
  todayStatus: "present" as const,
  checkIn: "09:12 AM",
  checkOut: null as string | null,
};

// ─── Tasks ─────────────────────────────────────────────────────────────────
export const todayTasks = [
  { id: 1, title: "Build REST API for attendance module", deadline: "Today, 6:00 PM", priority: "high" as const, status: "in_progress" as const },
  { id: 2, title: "Review React hooks documentation", deadline: "Tomorrow", priority: "medium" as const, status: "assigned" as const },
];

export const pendingNotes = [
  { id: 1, title: "Node.js Middleware – Class Notes", category: "Class Notes" },
  { id: 2, title: "MongoDB Aggregation Lab", category: "Lab Materials" },
];

// ─── Fee Status ─────────────────────────────────────────────────────────────
export const feeStatus = {
  total: 45000,
  paid: 30000,
  pending: 15000,
  nextDue: "Jun 1, 2026",
  status: "partial" as const,
};

// ─── Course Details ─────────────────────────────────────────────────────────
export const courseDetails = {
  name: "MERN Stack Internship",
  duration: "6 Months",
  joiningDate: "Jan 15, 2026",
  trainer: "Priya Nair",
  internshipStatus: "Active",
  placementStatus: "In Progress",
};

export const leaveStatus = {
  type: null as string | null,
  status: "none" as const,
  balance: { sick: 3, personal: 2 },
};

export const upcomingEvents = [
  { id: 1, title: "Mock Interview Session", date: "May 22, 2026", time: "10:00 AM" },
  { id: 2, title: "Project Review", date: "May 25, 2026", time: "2:00 PM" },
];

export const announcements = [
  { id: 1, title: "New lab materials uploaded", time: "2 hours ago", type: "notes" },
  { id: 2, title: "Batch A – attendance report ready", time: "5 hours ago", type: "attendance" },
];

// ─── Trainer Stats ──────────────────────────────────────────────────────────
export const trainerStats = { batches: 3, students: 48, presentToday: 44, pendingLeaves: 5, tasksAssigned: 12 };

// ─── Admin Stats ────────────────────────────────────────────────────────────
export const adminStats = { students: 520, trainers: 18, batches: 12, revenue: 1245000, pendingFees: 89000, leaveRequests: 14 };

export const managementStats = { students: 520, trainers: 18, activeBatches: 12, revenue: 1245000, attendanceRate: 91, placements: 78 };

// ─── Courses ────────────────────────────────────────────────────────────────
export const mockCourses = [
  { id: "C001", name: "MERN Stack", duration: "6 Months", totalFee: 45000, trainer: "Priya Nair", trainerId: "T001", status: "Active", enrolled: 82, description: "Full-stack web development with MongoDB, Express, React & Node.js" },
  { id: "C002", name: "Python & Django", duration: "4 Months", totalFee: 32000, trainer: "Arun Mehta", trainerId: "T002", status: "Active", enrolled: 54, description: "Python programming and web dev with Django framework" },
  { id: "C003", name: "Data Science", duration: "5 Months", totalFee: 40000, trainer: "Sunita Rao", trainerId: "T003", status: "Active", enrolled: 38, description: "Statistics, ML fundamentals and Python data analysis" },
  { id: "C004", name: "Digital Marketing", duration: "3 Months", totalFee: 22000, trainer: "Kiran Das", trainerId: "T004", status: "Active", enrolled: 67, description: "SEO, SEM, social media marketing and analytics" },
  { id: "C005", name: "React Native", duration: "3 Months", totalFee: 28000, trainer: "Priya Nair", trainerId: "T001", status: "Upcoming", enrolled: 0, description: "Mobile app development with React Native for iOS & Android" },
  { id: "C006", name: "Java Full Stack", duration: "6 Months", totalFee: 45000, trainer: "Arun Mehta", trainerId: "T002", status: "Archived", enrolled: 41, description: "Java, Spring Boot, and Angular for enterprise applications" },
];

// ─── Batches ────────────────────────────────────────────────────────────────
export const mockBatches = [
  { id: "B001", name: "MERN Morning Batch", course: "MERN Stack", trainer: "Priya Nair", timing: "9:00 AM – 12:00 PM", startDate: "Jan 15, 2026", endDate: "Jul 15, 2026", students: 28, status: "Active" },
  { id: "B002", name: "MERN Evening Batch", course: "MERN Stack", trainer: "Priya Nair", timing: "5:00 PM – 8:00 PM", startDate: "Feb 1, 2026", endDate: "Aug 1, 2026", students: 22, status: "Active" },
  { id: "B003", name: "Python Weekend Batch", course: "Python & Django", trainer: "Arun Mehta", timing: "10:00 AM – 2:00 PM (Sat–Sun)", startDate: "Mar 1, 2026", endDate: "Jul 1, 2026", students: 18, status: "Active" },
  { id: "B004", name: "Data Science Batch", course: "Data Science", trainer: "Sunita Rao", timing: "2:00 PM – 5:00 PM", startDate: "Apr 1, 2026", endDate: "Sep 1, 2026", students: 14, status: "Active" },
  { id: "B005", name: "Digital Marketing Batch", course: "Digital Marketing", trainer: "Kiran Das", timing: "11:00 AM – 1:00 PM", startDate: "May 1, 2026", endDate: "Aug 1, 2026", students: 25, status: "Active" },
  { id: "B006", name: "React Native Batch", course: "React Native", trainer: "Priya Nair", timing: "9:00 AM – 12:00 PM", startDate: "Jun 1, 2026", endDate: "Sep 1, 2026", students: 0, status: "Upcoming" },
  { id: "B007", name: "Java Batch (Completed)", course: "Java Full Stack", trainer: "Arun Mehta", timing: "9:00 AM – 12:00 PM", startDate: "Jul 1, 2025", endDate: "Jan 1, 2026", students: 32, status: "Completed" },
];

// ─── Fees / Payments ────────────────────────────────────────────────────────
export const mockPayments = [
  { id: "P001", studentName: "Rahul Sharma", studentId: "GM2026001", course: "MERN Stack", total: 45000, paid: 45000, pending: 0, lastPayment: "Apr 10, 2026", status: "Paid", method: "UPI" },
  { id: "P002", studentName: "Anita Patel", studentId: "GM2026002", course: "Python & Django", total: 32000, paid: 20000, pending: 12000, lastPayment: "Mar 25, 2026", status: "Partial", method: "Cash", nextDue: "Jun 1, 2026" },
  { id: "P003", studentName: "Vikram Singh", studentId: "GM2026003", course: "Data Science", total: 40000, paid: 10000, pending: 30000, lastPayment: "Feb 10, 2026", status: "Overdue", method: "UPI", nextDue: "Apr 1, 2026" },
  { id: "P004", studentName: "Deepa Krishnan", studentId: "GM2026004", course: "Digital Marketing", total: 22000, paid: 22000, pending: 0, lastPayment: "May 2, 2026", status: "Paid", method: "Razorpay" },
  { id: "P005", studentName: "Suresh Kumar", studentId: "GM2026005", course: "MERN Stack", total: 45000, paid: 30000, pending: 15000, lastPayment: "Apr 15, 2026", status: "Partial", method: "Cash", nextDue: "Jun 15, 2026" },
  { id: "P006", studentName: "Meera Nair", studentId: "GM2026006", course: "Data Science", total: 40000, paid: 0, pending: 40000, lastPayment: "—", status: "Overdue", method: "—", nextDue: "Mar 1, 2026" },
  { id: "P007", studentName: "Arjun Reddy", studentId: "GM2026007", course: "Python & Django", total: 32000, paid: 32000, pending: 0, lastPayment: "May 12, 2026", status: "Paid", method: "UPI" },
];

// ─── Enquiries / Leads ──────────────────────────────────────────────────────
export const mockEnquiries = [
  { id: "L001", name: "Sanjay Gupta", phone: "9876543210", email: "sanjay@email.com", course: "MERN Stack", source: "Walk-in", date: "May 15, 2026", status: "New", followUpDate: "May 20, 2026", notes: "Interested in the morning batch" },
  { id: "L002", name: "Preethi Vijay", phone: "9123456780", email: "preethi@email.com", course: "Data Science", source: "Website", date: "May 14, 2026", status: "Follow-up", followUpDate: "May 18, 2026", notes: "Asked for course syllabus" },
  { id: "L003", name: "Mohammed Irfan", phone: "9988776655", email: "irfan@email.com", course: "Python", source: "Referral", date: "May 12, 2026", status: "Interested", followUpDate: "May 19, 2026", notes: "Referred by Rahul Sharma (GM2026001)" },
  { id: "L004", name: "Kavya Nanda", phone: "9001122334", email: "kavya@email.com", course: "Digital Marketing", source: "Social Media", date: "May 10, 2026", status: "Converted", followUpDate: "—", notes: "Admitted in May batch" },
  { id: "L005", name: "Rohit Malhotra", phone: "9667788990", email: "rohit@email.com", course: "MERN Stack", source: "Walk-in", date: "May 8, 2026", status: "Lost", followUpDate: "—", notes: "Chose a competitor institute" },
];

// ─── Placements ─────────────────────────────────────────────────────────────
export const mockPlacements = [
  { id: "PL001", studentName: "Rahul Sharma", studentId: "GM2025001", course: "MERN Stack", company: "TechCorp India", role: "Junior Developer", salary: "₹4.5 LPA", type: "Job", startDate: "Feb 1, 2026", status: "Placed" },
  { id: "PL002", studentName: "Deepa Krishnan", studentId: "GM2025004", course: "Digital Marketing", company: "MarkPlus Agency", role: "Marketing Exec", salary: "₹3.2 LPA", type: "Job", startDate: "Mar 15, 2026", status: "Placed" },
  { id: "PL003", studentName: "Anita Patel", studentId: "GM2026002", course: "Python & Django", company: "Startup Hub", role: "Python Intern", salary: "₹12,000/mo", type: "Internship", startDate: "Apr 1, 2026", status: "Placed" },
  { id: "PL004", studentName: "Vikram Singh", studentId: "GM2026003", course: "Data Science", company: "—", role: "—", salary: "—", type: "—", startDate: "—", status: "Seeking" },
  { id: "PL005", studentName: "Suresh Kumar", studentId: "GM2026005", course: "MERN Stack", company: "—", role: "—", salary: "—", type: "—", startDate: "—", status: "Seeking" },
];

// ─── Certificates ───────────────────────────────────────────────────────────
export const mockCertificates = [
  { id: "CERT2025001", studentName: "Rahul Sharma", studentId: "GM2025001", course: "MERN Stack", completionDate: "Jan 31, 2026", issuedDate: "Feb 5, 2026", status: "Active" },
  { id: "CERT2025004", studentName: "Deepa Krishnan", studentId: "GM2025004", course: "Digital Marketing", completionDate: "Mar 10, 2026", issuedDate: "Mar 15, 2026", status: "Active" },
  { id: "CERT2025006", studentName: "Arjun Reddy", studentId: "GM2025006", course: "Java Full Stack", completionDate: "Dec 28, 2025", issuedDate: "Jan 3, 2026", status: "Active" },
  { id: "CERT2024002", studentName: "Meera Sharma", studentId: "GM2024002", course: "Python & Django", completionDate: "Nov 15, 2025", issuedDate: "Nov 20, 2025", status: "Revoked" },
];

// ─── Students ────────────────────────────────────────────────────────────────
export const mockStudents = [
  { id: "GM2026001", name: "Rahul Sharma", email: "rahul@email.com", phone: "9876543210", course: "MERN Stack", batch: "MERN Morning Batch", joinDate: "Jan 15, 2026", status: "Active", gender: "Male", attendance: 92 },
  { id: "GM2026002", name: "Anita Patel", email: "anita@email.com", phone: "9123456780", course: "Python & Django", batch: "Python Weekend Batch", joinDate: "Mar 1, 2026", status: "Active", gender: "Female", attendance: 88 },
  { id: "GM2026003", name: "Vikram Singh", email: "vikram@email.com", phone: "9988776655", course: "Data Science", batch: "Data Science Batch", joinDate: "Apr 1, 2026", status: "Active", gender: "Male", attendance: 65 },
  { id: "GM2026004", name: "Deepa Krishnan", email: "deepa@email.com", phone: "9001122334", course: "Digital Marketing", batch: "Digital Marketing Batch", joinDate: "May 1, 2026", status: "Active", gender: "Female", attendance: 96 },
  { id: "GM2026005", name: "Suresh Kumar", email: "suresh@email.com", phone: "9667788990", course: "MERN Stack", batch: "MERN Evening Batch", joinDate: "Feb 1, 2026", status: "Active", gender: "Male", attendance: 78 },
  { id: "GM2026006", name: "Meera Nair", email: "meera@email.com", phone: "9334455667", course: "Data Science", batch: "Data Science Batch", joinDate: "Apr 1, 2026", status: "Inactive", gender: "Female", attendance: 42 },
  { id: "GM2026007", name: "Arjun Reddy", email: "arjun@email.com", phone: "9445566778", course: "Python & Django", batch: "Python Weekend Batch", joinDate: "Mar 1, 2026", status: "Active", gender: "Male", attendance: 95 },
];

// ─── Course Modules ─────────────────────────────────────────────────────────
export const mockModules = [
  { id: "M001", courseId: "C001", week: 1, title: "HTML Fundamentals", description: "HTML5 structure, semantic elements, forms and tables", resources: 3, hasVideo: true, completed: true },
  { id: "M002", courseId: "C001", week: 2, title: "CSS & Flexbox", description: "CSS3, Flexbox, Grid layout, responsive design", resources: 4, hasVideo: true, completed: true },
  { id: "M003", courseId: "C001", week: 3, title: "JavaScript Essentials", description: "ES6+, DOM manipulation, async/await, fetch API", resources: 5, hasVideo: true, completed: true },
  { id: "M004", courseId: "C001", week: 4, title: "React.js Basics", description: "Components, props, state, hooks (useState, useEffect)", resources: 4, hasVideo: true, completed: true },
  { id: "M005", courseId: "C001", week: 5, title: "React Router & Context", description: "SPA routing, context API, global state management", resources: 3, hasVideo: true, completed: false },
  { id: "M006", courseId: "C001", week: 6, title: "Node.js & Express", description: "REST API design, middleware, authentication with JWT", resources: 4, hasVideo: false, completed: false },
  { id: "M007", courseId: "C001", week: 7, title: "MongoDB & Mongoose", description: "NoSQL schema design, CRUD operations, aggregation", resources: 3, hasVideo: false, completed: false },
  { id: "M008", courseId: "C001", week: 8, title: "Full Stack Integration", description: "Connecting React frontend with Node.js backend", resources: 2, hasVideo: false, completed: false },
];

// ─── Coding Challenges ──────────────────────────────────────────────────────
export const mockChallenges = [
  { id: "CH001", title: "Build a To-Do App", description: "Create a fully functional To-Do app using React with useState and useEffect hooks. Include add, delete, and mark-complete features.", difficulty: "Easy", dueDate: "May 25, 2026", course: "MERN Stack", status: "Submitted", feedback: "Great work on state management! Consider adding local storage persistence.", grade: "Passed" },
  { id: "CH002", title: "REST API for Student Records", description: "Build a REST API with Node.js + Express that supports full CRUD for student records. Connect to MongoDB.", difficulty: "Medium", dueDate: "May 30, 2026", course: "MERN Stack", status: "In Review", feedback: null, grade: null },
  { id: "CH003", title: "Login System with JWT", description: "Implement a complete authentication system with JWT tokens, bcrypt password hashing, and protected routes.", difficulty: "Hard", dueDate: "Jun 5, 2026", course: "MERN Stack", status: "Assigned", feedback: null, grade: null },
  { id: "CH004", title: "Calculator App", description: "Build a fully working calculator app in vanilla JavaScript with keyboard support.", difficulty: "Easy", dueDate: "May 20, 2026", course: "MERN Stack", status: "Passed", feedback: "Excellent work! Clean code and keyboard support is a nice touch.", grade: "Passed" },
];

// ─── Attendance Records (Trainer View) ──────────────────────────────────────
export const mockAttendanceSession = {
  batch: "MERN Morning Batch",
  date: new Date().toLocaleDateString("en-IN"),
  students: [
    { id: "GM2026001", name: "Rahul Sharma", status: "Present" as const },
    { id: "GM2026002", name: "Anita Patel", status: "Absent" as const },
    { id: "GM2026005", name: "Suresh Kumar", status: "Present" as const },
    { id: "GM2026007", name: "Arjun Reddy", status: "Late" as const },
    { id: "GM2026008", name: "Pooja Iyer", status: "Present" as const },
    { id: "GM2026009", name: "Karthik Raj", status: "Present" as const },
    { id: "GM2026010", name: "Divya Menon", status: "Present" as const },
    { id: "GM2026011", name: "Naveen Pillai", status: "Absent" as const },
  ],
};

// ─── Trainer Modules ─────────────────────────────────────────────────────────
export const mockTrainerModules = [
  { id: "M001", week: 1, title: "HTML Fundamentals", course: "MERN Stack", status: "Published", studentsCompleted: 28 },
  { id: "M002", week: 2, title: "CSS & Flexbox", course: "MERN Stack", status: "Published", studentsCompleted: 26 },
  { id: "M003", week: 3, title: "JavaScript Essentials", course: "MERN Stack", status: "Published", studentsCompleted: 24 },
  { id: "M004", week: 4, title: "React.js Basics", course: "MERN Stack", status: "Published", studentsCompleted: 20 },
  { id: "M005", week: 5, title: "React Router & Context", course: "MERN Stack", status: "Draft", studentsCompleted: 0 },
];

// ─── Trainer Challenges ──────────────────────────────────────────────────────
export const mockTrainerChallenges = [
  { id: "CH001", title: "Build a To-Do App", difficulty: "Easy", dueDate: "May 25, 2026", submissions: 22, passed: 18, pending: 4 },
  { id: "CH002", title: "REST API for Student Records", difficulty: "Medium", dueDate: "May 30, 2026", submissions: 10, passed: 6, pending: 4 },
  { id: "CH003", title: "Login System with JWT", difficulty: "Hard", dueDate: "Jun 5, 2026", submissions: 2, passed: 0, pending: 2 },
  { id: "CH004", title: "Calculator App", difficulty: "Easy", dueDate: "May 20, 2026", submissions: 28, passed: 28, pending: 0 },
];
