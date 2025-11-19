const duplicateSections = (schedule) => ({
  A: schedule,
  B: schedule,
  C: schedule,
  D: schedule,
});

const emptyWeek = {
  Monday: [],
  Tuesday: [],
  Wednesday: [],
  Thursday: [],
  Friday: [],
  Saturday: [],
};

const year1Schedule = {
  Monday: [
    { time: "09:00 - 10:00", course: "Programming Basics", location: "Room A101", instructor: "Dr. Varma" },
    { time: "11:00 - 12:00", course: "Applied Maths", location: "Room A205", instructor: "Prof. Mahajan" },
  ],
  Tuesday: [
    { time: "10:00 - 11:30", course: "Physics Lab", location: "Lab P2", instructor: "Mr. Sharma" },
    { time: "14:00 - 15:00", course: "Communication Skills", location: "Studio S1", instructor: "Ms. Neha" },
  ],
  Wednesday: [
    { time: "09:00 - 10:30", course: "Engineering Drawing", location: "Room A104", instructor: "Mr. Suresh" },
  ],
  Thursday: [
    { time: "10:00 - 11:00", course: "Programming Basics", location: "Room A101", instructor: "Dr. Varma" },
    { time: "13:00 - 14:30", course: "Workshop", location: "Makers Lab", instructor: "Mentor Team" },
  ],
  Friday: [
    { time: "09:00 - 10:00", course: "Applied Maths", location: "Room A205", instructor: "Prof. Mahajan" },
    { time: "11:00 - 12:30", course: "Sports Elective", location: "Sports Complex", instructor: "Coach K" },
  ],
  Saturday: [],
};

const year2Schedule = {
  Monday: [
    { time: "09:00 - 10:00", course: "Data Structures", location: "Room B101", instructor: "Dr. Rao" },
    { time: "11:00 - 12:30", course: "Intro to AI", location: "Lab L201", instructor: "Prof. Iyer" },
  ],
  Tuesday: [
    { time: "09:00 - 10:00", course: "Data Structures", location: "Room B102", instructor: "Dr. Rao" },
    { time: "14:00 - 15:30", course: "Design Thinking", location: "Studio S1", instructor: "Ms. Dutta" },
  ],
  Wednesday: [
    { time: "09:00 - 10:30", course: "Discrete Math", location: "Room B205", instructor: "Dr. Mehta" },
  ],
  Thursday: [
    { time: "10:00 - 11:20", course: "Database Systems", location: "Room B303", instructor: "Prof. Lobo" },
    { time: "14:30 - 16:00", course: "Intro to AI Lab", location: "Lab L201", instructor: "Prof. Iyer" },
  ],
  Friday: [
    { time: "09:00 - 10:00", course: "Probability", location: "Room B210", instructor: "Dr. Fernandes" },
    { time: "11:00 - 12:30", course: "Product Studio", location: "Innovation Lab", instructor: "Mentor Team" },
  ],
  Saturday: [],
};

const year3SectionASchedule = {
  ...year2Schedule,
  Monday: [
    { time: "09:30 - 10:20", course: "COE Lab", detail: "CSE - 3A · Lab 2", location: "Lab 2", instructor: "Ms. Shahina Anjum / Ms. Kajal Yadav" },
    { time: "10:20 - 11:10", course: "DBMS", detail: "Database Management System", location: "Room C-209", instructor: "Mr. Anupam Prakash" },
    { time: "11:10 - 12:00", course: "COI", detail: "Constitution of India", location: "Room C-209", instructor: "Mr. Shubhkant Yadav" },
    { time: "12:00 - 12:50", course: "Free Slot", isBreak: true },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "DA", detail: "Data Analytics", location: "Room C-209", instructor: "Ms. Shailja Tripathi" },
    { time: "02:30 - 03:20", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-209", instructor: "Mr. Ahad Abdullah" },
    { time: "03:20 - 04:10", course: "WT", detail: "Web Technology", location: "Room C-209", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "04:10 - 05:00", course: "ASC", detail: "Application of Soft Computing", location: "Room C-209", instructor: "Mr. Sanjeev Raghav" },
  ],
  Tuesday: [
    { time: "09:30 - 10:20", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-209", instructor: "Mr. Ahad Abdullah" },
    { time: "10:20 - 11:10", course: "ASC", detail: "Application of Soft Computing", location: "Room C-209", instructor: "Mr. Sanjeev Raghav" },
    { time: "11:10 - 12:00", course: "DBMS", detail: "Database Management System", location: "Room C-209", instructor: "Mr. Anupam Prakash" },
    { time: "12:00 - 12:50", course: "WT", detail: "Web Technology", location: "Room C-209", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "COI", detail: "Constitution of India", location: "Room C-209", instructor: "Mr. Shubhkant Yadav" },
    { time: "02:30 - 03:20", course: "DBMS", detail: "Database Management System", location: "Room C-209", instructor: "Mr. Anupam Prakash" },
    { time: "03:20 - 04:10", course: "DA", detail: "Data Analytics", location: "Room C-209", instructor: "Ms. Shailja Tripathi" },
    { time: "04:10 - 05:00", course: "WT Lab", detail: "Group G2 · Lab 10", location: "Lab 10", instructor: "Mr. Saurabh Bhardwaj" },
  ],
  Wednesday: [
    { time: "09:30 - 10:20", course: "WT", detail: "Web Technology", location: "Room C-209", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "10:20 - 11:10", course: "ASC", detail: "Application of Soft Computing", location: "Room C-209", instructor: "Mr. Sanjeev Raghav" },
    { time: "11:10 - 12:00", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-209", instructor: "Mr. Ahad Abdullah" },
    { time: "12:00 - 12:50", course: "DA", detail: "Data Analytics", location: "Room C-209", instructor: "Ms. Shailja Tripathi" },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "DBMS", detail: "Database Management System", location: "Room C-209", instructor: "Mr. Anupam Prakash" },
    { time: "02:30 - 03:20", course: "ASC", detail: "Application of Soft Computing", location: "Room C-209", instructor: "Mr. Sanjeev Raghav" },
    { time: "03:20 - 04:10", course: "Startup & Entrepreneurial Activity", detail: "Department Activity Hour", location: "Innovation Cell", instructor: "" },
    { time: "04:10 - 05:00", course: "Open Slot", detail: "Advisory / Study Hour", location: "Room C-209", instructor: "" },
  ],
  Thursday: [
    { time: "09:30 - 10:20", course: "COE Lab", detail: "CSE - 3A · Lab 2", location: "Lab 2", instructor: "Ms. Shahina Anjum / Ms. Kajal Yadav" },
    { time: "10:20 - 11:10", course: "WT", detail: "Web Technology", location: "Room C-209", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "11:10 - 12:00", course: "DBMS", detail: "Database Management System", location: "Room C-209", instructor: "Mr. Anupam Prakash" },
    { time: "12:00 - 12:50", course: "DBMS Lab", detail: "Group G2 · Lab 5", location: "Lab 5", instructor: "Mr. Anupam Prakash" },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-209", instructor: "Mr. Ahad Abdullah" },
    { time: "02:30 - 03:20", course: "DA", detail: "Data Analytics", location: "Room C-209", instructor: "Ms. Shailja Tripathi" },
    { time: "03:20 - 04:10", course: "DAA Lab", detail: "Group G1 · Lab 5", location: "Lab 5", instructor: "Mr. Ahad Abdullah" },
    { time: "04:10 - 05:00", course: "Open Slot", detail: "Advisory / Study Hour", location: "Room C-209", instructor: "" },
  ],
  Friday: [
    { time: "09:30 - 10:20", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-209", instructor: "Mr. Ahad Abdullah" },
    { time: "10:20 - 11:10", course: "WT", detail: "Web Technology", location: "Room C-209", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "11:10 - 12:00", course: "DA", detail: "Data Analytics", location: "Room C-209", instructor: "Ms. Shailja Tripathi" },
    { time: "12:00 - 12:50", course: "DBMS", detail: "Database Management System", location: "Room C-209", instructor: "Mr. Anupam Prakash" },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "WT Lab", detail: "Group G1 · Lab 10", location: "Lab 10", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "02:30 - 03:20", course: "ASC", detail: "Application of Soft Computing", location: "Room C-209", instructor: "Mr. Sanjeev Raghav" },
    { time: "03:20 - 04:10", course: "Library / Self Study", detail: "Library Block", location: "Library", instructor: "" },
    { time: "04:10 - 05:00", course: "DAA Lab", detail: "Group G2 · Lab 5", location: "Lab 5", instructor: "Mr. Ahad Abdullah" },
  ],
};

const year3SectionBSchedule = {
  ...year2Schedule,
  Monday: [
    { time: "09:30 - 10:20", course: "ASC", detail: "Application of Soft Computing", location: "Room C-210", instructor: "Mr. Sanjeev Raghav" },
    { time: "10:20 - 11:10", course: "DBMS", detail: "Database Management System", location: "Room C-210", instructor: "Ms. Shahina Anjum" },
    { time: "11:10 - 12:00", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "12:00 - 12:50", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-210", instructor: "Mr. Ahad Abdullah" },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "02:30 - 03:20", course: "DA", detail: "Data Analytics", location: "Room C-210", instructor: "Ms. Shailja Tripathi" },
    { time: "03:20 - 04:10", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-210", instructor: "Mr. Ahad Abdullah" },
    { time: "04:10 - 05:00", course: "Library / Self Study", detail: "Library Block", location: "Library", instructor: "" },
  ],
  Tuesday: [
    { time: "09:30 - 10:20", course: "COE Lab", detail: "CSE - 3B · Lab 2", location: "Lab 2", instructor: "Mentor Team" },
    { time: "10:20 - 11:10", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-210", instructor: "Mr. Ahad Abdullah" },
    { time: "11:10 - 12:00", course: "DBMS", detail: "Database Management System", location: "Room C-210", instructor: "Ms. Shahina Anjum" },
    { time: "12:00 - 12:50", course: "DBMS Lab", detail: "Group G1 · Lab 5", location: "Lab 5", instructor: "Ms. Shahina Anjum" },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "DA", detail: "Data Analytics", location: "Room C-210", instructor: "Ms. Shailja Tripathi" },
    { time: "02:30 - 03:20", course: "ASC", detail: "Application of Soft Computing", location: "Room C-210", instructor: "Mr. Sanjeev Raghav" },
    { time: "03:20 - 04:10", course: "DAA Lab", detail: "Group G2 · Lab 5", location: "Lab 5", instructor: "Mr. Ahad Abdullah" },
    { time: "04:10 - 05:00", course: "Open Slot", detail: "Advisory / Study Hour", location: "Room C-210", instructor: "" },
  ],
  Wednesday: [
    { time: "09:30 - 10:20", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-210", instructor: "Mr. Ahad Abdullah" },
    { time: "10:20 - 11:10", course: "DA", detail: "Data Analytics", location: "Room C-210", instructor: "Ms. Shailja Tripathi" },
    { time: "11:10 - 12:00", course: "DBMS", detail: "Database Management System", location: "Room C-210", instructor: "Ms. Shahina Anjum" },
    { time: "12:00 - 12:50", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "WT Lab", detail: "Group G2 · Lab 10", location: "Lab 10", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "02:30 - 03:20", course: "Startup & Entrepreneurial Activity", detail: "Department Activity Hour", location: "Innovation Cell", instructor: "" },
    { time: "03:20 - 04:10", course: "DAA Lab", detail: "Group G1 · Lab 5", location: "Lab 5", instructor: "Mr. Ahad Abdullah" },
    { time: "04:10 - 05:00", course: "Open Slot", detail: "Advisory / Study Hour", location: "Room C-210", instructor: "" },
  ],
  Thursday: [
    { time: "09:30 - 10:20", course: "DBMS", detail: "Database Management System", location: "Room C-210", instructor: "Ms. Shahina Anjum" },
    { time: "10:20 - 11:10", course: "COI", detail: "Constitution of India", location: "Room C-210", instructor: "Mr. Shubhkant Yadav" },
    { time: "11:10 - 12:00", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-210", instructor: "Mr. Ahad Abdullah" },
    { time: "12:00 - 12:50", course: "DA", detail: "Data Analytics", location: "Room C-210", instructor: "Ms. Shailja Tripathi" },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "DBMS Lab", detail: "Group G2 · Lab 5", location: "Lab 5", instructor: "Ms. Shahina Anjum" },
    { time: "02:30 - 03:20", course: "ASC", detail: "Application of Soft Computing", location: "Room C-210", instructor: "Mr. Sanjeev Raghav" },
    { time: "03:20 - 04:10", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "04:10 - 05:00", course: "WT Lab", detail: "Group G1 · Lab 10", location: "Lab 10", instructor: "Mr. Saurabh Bhardwaj" },
  ],
  Friday: [
    { time: "09:30 - 10:20", course: "DBMS", detail: "Database Management System", location: "Room C-210", instructor: "Ms. Shahina Anjum" },
    { time: "10:20 - 11:10", course: "ASC", detail: "Application of Soft Computing", location: "Room C-210", instructor: "Mr. Sanjeev Raghav" },
    { time: "11:10 - 12:00", course: "COE Lab", detail: "Center of Excellence Lab", location: "Lab 2", instructor: "Ms. Shahina Anjum / Ms. Kajal Yadav" },
    { time: "12:00 - 12:50", course: "ASC", detail: "Application of Soft Computing", location: "Room C-210", instructor: "Mr. Sanjeev Raghav" },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "DA", detail: "Data Analytics", location: "Room C-210",instructor: "Ms. Shailja Tripathi" },
    { time: "02:30 - 03:20", course: "COI", detail: "Constitution of India", ocation: "Room C-210", instructor: "Mr. Shubhkant Yadav" },
    { time: "03:20 - 04:10", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Saurabh Bhardwaj" },
    { time: "04:10 - 05:00", course: "DBMS Lab", detail: "Group G2 · Lab 5", location: "Lab 5",instructor: "Ms. Shahina Anjum" }
  ]
};

const year3SectionCSchedule = {
  Monday: [
      { time: "09:30 - 10:20", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Deepak Kumar (DK)" },
      { time: "10:20 - 11:10", course: "DBMS", detail: "Database Management System", location: "Room C-210", instructor: "Ms. Sonal Saini (SS)" },
      { time: "11:10 - 12:00", course: "COE Lab", detail: "AI/ML - 3C · Lab 2", location: "Lab 2", instructor: "COE Mentors" },
      { time: "12:00 - 12:50", course: "COE Lab", detail: "AI/ML - 3C · Lab 2", location: "Lab 2", instructor: "COE Mentors" },
      { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
      { time: "01:40 - 02:30", course: "DA", detail: "Data Analytics", location: "Room C-210", instructor: "Mr. Anupam Prakash (AP)" },
      { time: "02:30 - 03:20", course: "DBMS Lab", detail: "Group G2 · Lab 5", location: "Lab 5", instructor: "Ms. Sonal Saini (SS)" },
      { time: "03:20 - 04:10", course: "WT Lab", detail: "Group G1 · Lab 10", location: "Lab 10", instructor: "Mr. Deepak Kumar (DK)" },
    ],
    Tuesday: [
      { time: "09:30 - 10:20", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-210", instructor: "Ms. Kajal Yadav (KY)" },
      { time: "10:20 - 11:10", course: "ASC", detail: "Application of Soft Computing", location: "Room C-210", instructor: "Ms. Prachi Srivastava (PS)" },
      { time: "11:10 - 12:00", course: "DBMS", detail: "Database Management System", location: "Room C-210", instructor: "Ms. Sonal Saini (SS)" },
      { time: "12:00 - 12:50", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Deepak Kumar (DK)" },
      { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
      { time: "01:40 - 02:30", course: "COI", detail: "Constitution of India", location: "Room C-210", instructor: "Mr. Shubhkant Yadav (SY)" },
      { time: "02:30 - 03:20", course: "DBMS Lab", detail: "Group G1 · Lab 5", location: "Lab 5", instructor: "Ms. Sonal Saini (SS)" },
      { time: "03:20 - 04:10", course: "WT Lab", detail: "Group G2 · Lab 10", location: "Lab 10", instructor: "Mr. Deepak Kumar (DK)" },
    ],
    Wednesday: [
      { time: "09:30 - 10:20", course: "COE Lab", detail: "AI/ML - 3C · Lab 2", location: "Lab 2", instructor: "COE Mentors" },
      { time: "10:20 - 11:10", course: "COE Lab", detail: "AI/ML - 3C · Lab 2", location: "Lab 2", instructor: "COE Mentors" },
      { time: "11:10 - 12:00", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Deepak Kumar (DK)" },
      { time: "12:00 - 12:50", course: "DBMS", detail: "Database Management System", location: "Room C-210", instructor: "Ms. Sonal Saini (SS)" },
      { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
      { time: "01:40 - 02:30", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-210", instructor: "Ms. Kajal Yadav (KY)" },
      { time: "02:30 - 03:20", course: "DA", detail: "Data Analytics", location: "Room C-210", instructor: "Mr. Anupam Prakash (AP)" },
      { time: "03:20 - 04:10", course: "Startup & Entrepreneurial Activity", detail: "Department Activity Hour", location: "Innovation Cell", instructor: "Innovation Cell" },
    ],
    Thursday: [
      { time: "09:30 - 10:20", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Deepak Kumar (DK)" },
      { time: "10:20 - 11:10", course: "ASC", detail: "Application of Soft Computing", location: "Room C-210", instructor: "Ms. Prachi Srivastava (PS)" },
      { time: "11:10 - 12:00", course: "DA", detail: "Data Analytics", location: "Room C-210", instructor: "Mr. Anupam Prakash (AP)" },
      { time: "12:00 - 12:50", course: "DBMS", detail: "Database Management System", location: "Room C-210", instructor: "Ms. Sonal Saini (SS)" },
      { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
      { time: "01:40 - 02:30", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Deepak Kumar (DK)" },
      { time: "02:30 - 03:20", course: "DAA Lab", detail: "Group G1 · Lab 5", location: "Lab 5", instructor: "Ms. Kajal Yadav (KY)" },
      { time: "03:20 - 04:10", course: "MPIA", detail: "Mini Project / Internship Assessment", location: "Room C-210", instructor: "Ms. Kajal Yadav (KY)" },
    ],
  Friday: [
    { time: "09:30 - 10:20", course: "DBMS", detail: "Database Management System", location: "Room C-210", instructor: "Ms. Sonal Saini (SS)" },
    { time: "10:20 - 11:10", course: "COI", detail: "Constitution of India", location: "Room C-210", instructor: "Mr. Shubhkant Yadav (SY)" },
    { time: "11:10 - 12:00", course: "DAA", detail: "Design & Analysis of Algorithm", location: "Room C-210", instructor: "Ms. Kajal Yadav (KY)" },
    { time: "12:00 - 12:50", course: "ASC", detail: "Application of Soft Computing", location: "Room C-210", instructor: "Ms. Prachi Srivastava (PS)" },
    { time: "12:50 - 01:40", course: "Lunch Break", isBreak: true },
    { time: "01:40 - 02:30", course: "WT", detail: "Web Technology", location: "Room C-210", instructor: "Mr. Deepak Kumar (DK)" },
    { time: "02:30 - 03:20", course: "DAA Lab", detail: "Group G2 · Lab 5", location: "Lab 5", instructor: "Ms. Kajal Yadav (KY)" },
    { time: "03:20 - 04:10", course: "Library / Self Study", detail: "Department Library", location: "Library", instructor: "" },
  ],
  Saturday: [],
};

const timetable = {
  year1: { sections: duplicateSections(year1Schedule) },
  year2: { sections: duplicateSections(year2Schedule) },
  year3: {
    sections: {
      A: year3SectionASchedule,
      B: year3SectionBSchedule,
      C: year3SectionCSchedule,
      D: year2Schedule,
    },
  },
  year4: { sections: duplicateSections(emptyWeek) },
};

const assignments = [
  { title: "AVL Trees Worksheet", course: "Data Structures", due: "Wed, 19 Nov", progress: 60 },
  { title: "Search Strategies Lab", course: "Intro to AI", due: "Fri, 21 Nov", progress: 30 },
  { title: "Event Blueprint", course: "Design Thinking", due: "Mon, 24 Nov", progress: 100 },
];

const menus = {
  today: [
    { meal: "Breakfast", items: ["Idli", "Sambar", "Fruit Bowl"], calories: 520 },
    { meal: "Lunch", items: ["Roti", "Dal Tadka", "Paneer Masala", "Salad"], calories: 780 },
    { meal: "Dinner", items: ["Veg Pulao", "Kadhi", "Roasted Veggies"], calories: 690 },
  ],
  tomorrow: [
    { meal: "Breakfast", items: ["Poha", "Chutney", "Masala Chai"], calories: 480 },
    { meal: "Lunch", items: ["Jeera Rice", "Chole", "Mix Veg"], calories: 730 },
    { meal: "Dinner", items: ["Chapati", "Dal Fry", "Gajar Halwa"], calories: 640 },
  ],
};

const events = [
  {
    title: "Hacknight 6.0",
    description: "48-hour build sprint with the startup cell",
    datetime: "Thu · 6:00 PM",
    venue: "Innovation Lab",
    tags: ["Hackathon", "Tech"],
  },
  {
    title: "Cultural Beats",
    description: "Open-air concert of indie artists",
    datetime: "Sat · 7:30 PM",
    venue: "Amphitheatre",
    tags: ["Music", "Social"],
  },
  {
    title: "Career Coffee",
    description: "Mentorship circle with alumni PMs",
    datetime: "Mon · 4:00 PM",
    venue: "Hostel Courtyard",
    tags: ["Career", "Networking"],
  },
];

const timetableList = document.getElementById("timetable-list");
const assignmentList = document.getElementById("assignment-list");
const messMenu = document.getElementById("mess-menu");
const eventList = document.getElementById("event-list");
const menuSelect = document.getElementById("menu-day");

const statClass = document.getElementById("stat-class");
const statAssignment = document.getElementById("stat-assignment");
const statDinner = document.getElementById("stat-dinner");
const ctaButton = document.getElementById("cta-button");
const navLinks = document.querySelectorAll(".nav-link");
const yearSelect = document.getElementById("year-select");
const sectionSelect = document.getElementById("section-select");
const dayTabs = document.querySelectorAll(".day-tab");

let currentYear = "year3";
let currentSection = "C";
let currentDay = "Monday";

const getCurrentSectionSchedule = () =>
  timetable[currentYear]?.sections?.[currentSection] ?? emptyWeek;

function renderTimetable() {
  const sessionsByDay = getCurrentSectionSchedule()?.[currentDay] ?? [];
  timetableList.innerHTML =
    sessionsByDay.length > 0
      ? sessionsByDay
          .map(
            (session) => `
        ${
          session.isBreak
            ? `<article class="timetable__item timetable__item--break">
                  <time>${session.time}</time>
                  <div>${session.course}</div>
               </article>`
            : `<article class="timetable__item">
                  <time>${session.time}</time>
                  <div>
                      <strong>${session.course}${session.detail ? ` · ${session.detail}` : ""}</strong>
                      ${session.location ? `<p>${session.location}</p>` : ""}
                      ${session.instructor ? `<p class="muted">${session.instructor}</p>` : ""}
                  </div>
               </article>`
        }`
          )
          .join("")
      : `<div class="empty-state">No classes scheduled for ${currentDay}.</div>`;
}

function renderAssignments() {
  assignmentList.innerHTML = assignments
    .map(
      (assignment) => `
      <article class="assignment-card">
        <div class="assignment-card__meta">
          <strong>${assignment.course}</strong>
          <span>${assignment.due}</span>
        </div>
        <h3>${assignment.title}</h3>
        <div class="progress"><span style="width: ${assignment.progress}%"></span></div>
        <small>${assignment.progress}% complete</small>
      </article>`
    )
    .join("");
}

function renderMenu(dayKey = "today") {
  messMenu.innerHTML = menus[dayKey]
    .map(
      (meal) => `
      <article class="meal-card">
        <h3>${meal.meal}</h3>
        <p>${meal.calories} kcal</p>
        <ul>${meal.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>`
    )
    .join("");
}

function renderEvents() {
  eventList.innerHTML = events
    .map(
      (event) => `
      <article class="event-card">
        <div class="event-card__meta">
          <strong>${event.datetime}</strong>
          <span>${event.venue}</span>
        </div>
        <h3>${event.title}</h3>
        <p>${event.description}</p>
        <div class="event-tags">
          ${event.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");
}

function hydrateHero() {
  const daySchedule = getCurrentSectionSchedule()?.[currentDay] ?? [];
  const nextClass = daySchedule.find((session) => !session.isBreak);
  statClass.textContent = nextClass
    ? `${nextClass.course}${nextClass.detail ? ` (${nextClass.detail.split(" · ")[0]})` : ""} · ${nextClass.time}`
    : "Free slot";
  statAssignment.textContent = `${assignments[0].title} · ${assignments[0].due}`;
  statDinner.textContent = menus.today[menus.today.length - 1].items.join(", ");
}

menuSelect.addEventListener("change", (event) => {
  renderMenu(event.target.value);
});

ctaButton.addEventListener("click", () => {
  document.querySelector("#timetable").scrollIntoView({ behavior: "smooth" });
});

yearSelect.value = currentYear;
yearSelect.addEventListener("change", (event) => {
  currentYear = event.target.value;
  const sections = timetable[currentYear]?.sections ?? {};
  if (!sections[currentSection]) {
    currentSection = "A";
    sectionSelect.value = currentSection;
  }
  renderTimetable();
  hydrateHero();
});

sectionSelect.value = currentSection;
sectionSelect.addEventListener("change", (event) => {
  currentSection = event.target.value;
  renderTimetable();
  hydrateHero();
});

dayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    dayTabs.forEach((btn) => btn.classList.remove("active"));
    tab.classList.add("active");
    currentDay = tab.dataset.day;
    renderTimetable();
    hydrateHero();
  });
});

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

renderTimetable();
renderAssignments();
renderMenu();
renderEvents();
hydrateHero();

// Authentication API configuration
const API_BASE_URL = 'http://localhost:3000/api';

// Store current user profile
let currentUser = null;

// Check if user is already logged in
function checkAuthStatus() {
  const token = localStorage.getItem('token');
  if (token) {
    verifyToken(token);
  }
}

// Verify token with backend
async function verifyToken(token) {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/verify`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await response.json();
    if (data.success) {
      currentUser = data.user;
      showUserInfo(data.user);
      personalizeExperience(data.user);
    } else {
      localStorage.removeItem('token');
      currentUser = null;
    }
  } catch (error) {
    console.error('Token verification error:', error);
    localStorage.removeItem('token');
    currentUser = null;
  }
}

// Show user info after login
function showUserInfo(user) {
  document.getElementById('auth-forms').style.display = 'none';
  document.getElementById('user-info').classList.remove('hidden');
  document.getElementById('user-name').textContent = user.name;
  document.getElementById('user-email').textContent = user.email;
  
  if (user.rollNo) {
    document.getElementById('user-rollNo').textContent = user.rollNo;
  }
  if (user.year) {
    const yearLabel = user.year.replace('year', 'Year ');
    document.getElementById('user-year').textContent = yearLabel;
  }
  if (user.branch) {
    document.getElementById('user-branch').textContent = user.branch;
  }
  if (user.section) {
    document.getElementById('user-section').textContent = user.section;
  }
  if (user.course) {
    document.getElementById('user-course').textContent = user.course;
  }
}

// Personalize experience based on user profile
function personalizeExperience(user) {
  if (user.year && user.section) {
    // Auto-select user's year and section in timetable
    const yearSelect = document.getElementById('year-select');
    const sectionSelect = document.getElementById('section-select');
    
    if (yearSelect && user.year) {
      yearSelect.value = user.year;
      currentYear = user.year;
    }
    
    if (sectionSelect && user.section) {
      sectionSelect.value = user.section;
      currentSection = user.section;
    }
    
    // Refresh timetable with user's default settings
    renderTimetable();
    hydrateHero();
  }
}

// Show login form
function showLoginForm() {
  document.getElementById('login-form').classList.add('active');
  document.getElementById('signup-form').classList.remove('active');
  clearErrors();
}

// Show signup form
function showSignupForm() {
  document.getElementById('signup-form').classList.add('active');
  document.getElementById('login-form').classList.remove('active');
  clearErrors();
}

// Clear error messages
function clearErrors() {
  document.getElementById('login-error').classList.remove('show');
  document.getElementById('signup-error').classList.remove('show');
  document.getElementById('login-error').textContent = '';
  document.getElementById('signup-error').textContent = '';
}

// Show error message
function showError(elementId, message) {
  const errorEl = document.getElementById(elementId);
  errorEl.textContent = message;
  errorEl.classList.add('show');
}

// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors();

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem('token', data.token);
      currentUser = data.user;
      showUserInfo(data.user);
      personalizeExperience(data.user);
      document.getElementById('loginForm').reset();
    } else {
      showError('login-error', data.message || 'Login failed');
    }
  } catch (error) {
    console.error('Login error:', error);
    showError('login-error', 'Network error. Please check if the server is running.');
  }
});

// Handle signup form submission
document.getElementById('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors();

  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  const rollNo = document.getElementById('signupRollNo').value;
  const year = document.getElementById('signupYear').value;
  const branch = document.getElementById('signupBranch').value;
  const section = document.getElementById('signupSection').value;
  const course = document.getElementById('signupCourse').value;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, password, rollNo, year, branch, section, course })
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem('token', data.token);
      currentUser = data.user;
      showUserInfo(data.user);
      personalizeExperience(data.user);
      document.getElementById('signupForm').reset();
    } else {
      showError('signup-error', data.message || 'Signup failed');
    }
  } catch (error) {
    console.error('Signup error:', error);
    showError('signup-error', 'Network error. Please check if the server is running.');
  }
});

// Switch between login and signup forms
document.getElementById('switch-to-signup').addEventListener('click', (e) => {
  e.preventDefault();
  showSignupForm();
});

document.getElementById('switch-to-login').addEventListener('click', (e) => {
  e.preventDefault();
  showLoginForm();
});

// Handle logout
document.getElementById('logout-btn').addEventListener('click', () => {
  localStorage.removeItem('token');
  currentUser = null;
  document.getElementById('user-info').classList.add('hidden');
  document.getElementById('auth-forms').style.display = 'block';
  showLoginForm();
  
  // Reset timetable to defaults
  currentYear = "year3";
  currentSection = "C";
  const yearSelect = document.getElementById('year-select');
  const sectionSelect = document.getElementById('section-select');
  if (yearSelect) yearSelect.value = currentYear;
  if (sectionSelect) sectionSelect.value = currentSection;
  renderTimetable();
  hydrateHero();
});

// Check auth status on page load
checkAuthStatus();

