const DATA = {
    user: {
        name: "Saurabh",
        program: "PGDM '26",
        avatar: "S"
    },
    
    news: [
        { id: 1, date: "14 Dec", title: "MDI Gurugram Placements 2024: Highest CTC at 60 LPA", summary: "The final placement process for the batch of 2022-24 has successfully concluded." },
        { id: 2, date: "12 Dec", title: "Guest Lecture: CEO of TechCorp on AI in Business", summary: "Join us at the Auditorium this Friday for an insightful session." },
        { id: 3, date: "10 Dec", title: "Inter-College Strategy Case Competition Announced", summary: "Registrations are now open for the annual Strategy Case Challenge." }
    ],

    resources: {
        notes: [
            { id: 1, subject: "Financial Management", title: "Capital Budgeting Basics", type: "PDF" },
            { id: 2, subject: "Marketing Management", title: "4Ps of Marketing Framework", type: "PPT" },
            { id: 3, subject: "Operations", title: "Supply Chain Optimization Models", type: "PDF" }
        ],
        papers: [
            { id: 1, year: "2023", term: "Term 1", subject: "Economics", link: "#" },
            { id: 2, year: "2023", term: "Term 1", subject: "Statistics", link: "#" },
            { id: 3, year: "2022", term: "Term 2", subject: "Marketing", link: "#" }
        ],
        cheatsheets: [
            { 
                term: "Term 1", 
                subjects: [
                    { name: "Statistics", content: "<strong>Normal Distribution:</strong> Bell curve properties... <br><strong>Hypothesis Testing:</strong> p-value interpretation..." },
                    { name: "Economics", content: "<strong>Elasticity:</strong> % change in Q / % change in P... <br><strong>Perfect Competition:</strong> MR = MC..." }
                ]
            },
            {
                term: "Term 2",
                subjects: [
                    { name: "Corporate Finance", content: "<strong>NPV:</strong> Sum of PV of cash flows... <br><strong>WACC:</strong> Cost of Equity + Cost of Debt..." }
                ]
            }
        ]
    },

    jobs: [
        { id: 1, company: "McKinsey & Co", role: "Business Analyst", type: "Full Time", location: "Gurugram", posted: "2 days ago" },
        { id: 2, company: "Google", role: "Product Manager Intern", type: "Internship", location: "Bangalore", posted: "3 days ago" },
        { id: 3, company: "HUL", role: "Management Trainee", type: "Full Time", location: "Mumbai", posted: "1 week ago" },
        { id: 4, company: "Amazon", role: "Program Manager", type: "Full Time", location: "Hyderabad", posted: "1 week ago" }
    ],

    courses: [
        { id: 1, title: "Advanced Excel for Managers", platform: "Coursera", duration: "10 Hours" },
        { id: 2, title: "Python for Data Analysis", platform: "Udemy", duration: "25 Hours" },
        { id: 3, title: "Financial Modeling", platform: "CFI", duration: "15 Hours" }
    ],

    forum: [
        { id: 1, author: "Aditi R.", title: "Tips for Summer Internship Interviews?", replies: 12, votes: 45, tag: "Careers" },
        { id: 2, author: "Rahul K.", title: "Best electives for Finance major in Term 4", replies: 8, votes: 23, tag: "Academics" },
        { id: 3, author: "Admin", title: "Library hours extended for exam week", replies: 0, votes: 112, tag: "Announcements" }
    ]
};
