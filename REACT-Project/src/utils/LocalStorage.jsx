import { useEffect } from "react";
const employees = [
    {
        id: 1,
        firstName: "Rahul",
        email: "rahul@gmail.com",
        password: "123",

        taskCounts: {
            active: 2,
            newTask: 2,
            completed: 1,
            failed: 1
        },

        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Design Homepage",
                taskDescription: "Create a responsive homepage UI for the company website.",
                taskDate: "2026-12-27",
                category: "Design"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Fix Login Bug",
                taskDescription: "Identify and fix the login authentication issue.",
                taskDate: "2026-12-28",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Create Navbar",
                taskDescription: "Build a responsive navigation bar.",
                taskDate: "2026-12-24",
                category: "Frontend"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Update Dashboard",
                taskDescription: "Update dashboard UI according to requirements.",
                taskDate: "2026-12-22",
                category: "Development"
            },
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "API Integration",
                taskDescription: "Integrate the user API with the frontend.",
                taskDate: "2026-12-29",
                category: "Backend"
            }
        ]
    },
    {
        id: 2,
        firstName: "Amit",
        email: "amit@gmail.com",
        password: "123",

        taskCounts: {
            active: 2,
            newTask: 1,
            completed: 1,
            failed: 1
        },

        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Build Registration Page",
                taskDescription: "Create a user registration page with form validation.",
                taskDate: "2026-12-27",
                category: "Frontend"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Database Setup",
                taskDescription: "Configure the database for the employee management system.",
                taskDate: "2026-12-23",
                category: "Database"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Create REST API",
                taskDescription: "Develop REST APIs for employee records.",
                taskDate: "2026-12-28",
                category: "Backend"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Payment Integration",
                taskDescription: "Complete payment gateway integration.",
                taskDate: "2026-12-21",
                category: "Development"
            }
        ]
    },
    {
        id: 3,
        firstName: "Priya",
        email: "priya@gmail.com",
        password: "123",

        taskCounts: {
            active: 3,
            newTask: 2,
            completed: 1,
            failed: 1
        },

        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Create UI Components",
                taskDescription: "Build reusable UI components using React.",
                taskDate: "2026-12-27",
                category: "Frontend"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Prepare Documentation",
                taskDescription: "Write project documentation for the development team.",
                taskDate: "2026-12-24",
                category: "Documentation"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Testing Application",
                taskDescription: "Test the application and identify UI bugs.",
                taskDate: "2026-12-29",
                category: "Testing"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Optimize Website",
                taskDescription: "Improve website loading speed and performance.",
                taskDate: "2026-12-22",
                category: "Optimization"
            },
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Create Profile Page",
                taskDescription: "Design and develop the employee profile page.",
                taskDate: "2026-12-30",
                category: "Design"
            }
        ]
    },
    {
        id: 4,
        firstName: "Neha",
        email: "neha@gmail.com",
        password: "123",

        taskCounts: {
            active: 2,
            newTask: 1,
            completed: 1,
            failed: 1
        },

        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Design Dashboard",
                taskDescription: "Design a modern and responsive admin dashboard.",
                taskDate: "2026-12-27",
                category: "Design"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Create Login UI",
                taskDescription: "Develop a clean and user-friendly login interface.",
                taskDate: "2026-12-23",
                category: "Frontend"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Responsive Layout",
                taskDescription: "Make the website responsive for mobile devices.",
                taskDate: "2026-12-28",
                category: "Frontend"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "User Profile Testing",
                taskDescription: "Test profile update and validation functionality.",
                taskDate: "2026-12-20",
                category: "Testing"
            }
        ]
    },
    {
        id: 5,
        firstName: "Vinay",
        email: "vinay@gmail.com",
        password: "123",

        taskCounts: {
            active: 3,
            newTask: 2,
            completed: 1,
            failed: 1
        },

        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Build Employee Dashboard",
                taskDescription: "Develop an employee dashboard using React and Tailwind CSS.",
                taskDate: "2026-12-27",
                category: "React"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Implement Authentication",
                taskDescription: "Implement login authentication for employees and admin.",
                taskDate: "2026-12-28",
                category: "Authentication"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Create Task Cards",
                taskDescription: "Create reusable task cards to display employee tasks.",
                taskDate: "2026-12-24",
                category: "Frontend"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Fix Routing Issues",
                taskDescription: "Resolve navigation and routing issues in the application.",
                taskDate: "2026-12-22",
                category: "Debugging"
            },
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Admin Panel",
                taskDescription: "Develop an admin panel to assign and manage employee tasks.",
                taskDate: "2026-12-30",
                category: "Development"
            }
        ]
    }
];

const admin = [
    {
        id: 1,
        email: "admin@gmail.com",
        password: "123"
    }
];


export const setLocalStorage = () => {

    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('admin', JSON.stringify(admin));
}

export const getLocalStorage = () => {

    const employees = JSON.parse(localStorage.getItem('employees')) //JSON.parse(data) method data in array form
    const admin = JSON.parse(localStorage.getItem('admin'))

    return { employees, admin };
}