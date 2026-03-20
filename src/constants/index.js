import { meta, starbucks } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    springboot,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    postgresql,
    nodejs,
    pricewise,
    react,
    summiz,
    tailwindcss,
    mysql
} from "../assets/icons";

export const skills = [
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: react,
        name: "React.js",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: springboot,
        name: "Spring Boot",
        type: "Backend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: mysql,
        name: "MySQL",
        type: "Database",
    },
    {
        imageUrl: postgresql,
        name: "PostgreSQL",
        type: "Database",
    },
];

export const experiences = [
    {
        title: "Java Developer",
        company_name: "Vijay Software Solutions Pvt. Ltd",
        icon: starbucks,
        iconBg: "#accbe1",
        date: "September 2025 – Present",
        points: [
            "Built responsive, role-based interfaces using React.js and Tailwind CSS.",
            "Developed Admin modules including exam creation, scheduling, and dashboards.",
            "Designed reusable layouts and implemented role-based UI rendering.",
            "Integrated real-time chat using WebSockets and optimized authentication handling.",
            "Collaborated on REST API integration for seamless frontend-backend communication.",
            "Tech Stack: React.js, Tailwind CSS, PostgreSQL, Redis, WebSockets, REST APIs, JWT.",
        ],
    },
    {
        title: "Associate Software Engineer Intern",
        company_name: "Anasol Consultancy Services Pvt. Ltd",
        icon: meta,
        iconBg: "#a2d2ff",
        date: "April 2025 – July 2025",
        points: [
            "Implemented Spring Security with JWT (RS256) for secure authentication and token validation.",
            "Designed Access & Refresh Token mechanism for secure session management.",
            "Applied RBAC to control access for Admin, Team Lead, Manager, HR, and Employees.",
            "Configured CORS and Rate Limiting to enhance API security and prevent attacks.",
            "Secured REST APIs with authentication filters, validation, exception handling, and encrypted passwords using stateless architecture.",
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/manasasunkari15',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/manasa-devi-sunkari-4946b727a/',
    }
];

export const projects = [
    {
        iconName: 'ShoppingCart',
        theme: 'btn-back-red',
        name: 'Solid Fashion – Full Stack E-Commerce Platform',
        description: 'Built a full-stack e-commerce platform using MERN stack (MongoDB, Express.js, React.js, Node.js) with JWT + OTP auth, RESTful APIs for product/cart/order management, Razorpay payment gateway, and a responsive React UI.',
        link: 'https://solidfashion.in/',
    },
    {
        iconName: 'Building',
        theme: 'btn-back-black',
        name: 'Community – Housing Society Management System',
        description: 'Developed a full-stack Housing Society Management Portal using React, Tailwind CSS, Spring Boot, MySQL, and Razorpay API. Features modules for Residents, Events, Complaints, Notices, Parking, Emergency Contacts, and Billing management.',
        link: 'https://github.com/manasasunkari15/Communtity-Fullstack',
    },
    {
        iconName: 'BookOpen',
        theme: 'btn-back-yellow',
        name: 'TutorGo Application',
        description: 'A location-based tutor discovery and booking platform built with React, Tailwind CSS, Spring Boot, and Spring Security (JWT). Features geolocation search, tutor filtering, secure payment integration, and REST APIs for user management and tutor onboarding.',
    },
    {
        iconName: 'GraduationCap',
        theme: 'btn-back-blue',
        name: 'ExamProMax – Online Learning & Examination Platform',
        description: 'Built responsive, role-based interfaces for an online examination platform using React.js and Tailwind CSS. Developed Admin modules for exam creation, scheduling, and dashboards. Integrated a chat module and managed authentication state using Session Storage.',
        companyIcon: starbucks,
        companyName: 'Vijay Software Solutions',
        link: 'https://frontendexamportal-46732-cad1e.web.app/main-login',
    },
    {
        iconName: 'Users',
        theme: 'btn-back-green',
        name: 'TechLife HRM – Employee Management System',
        description: 'Developed a secure HR management system with Spring Boot and Spring Security (JWT-RS256), featuring RBAC for different roles, Access & Refresh Token mechanism, CORS and Rate Limiting configuration, and encrypted password handling.',
        companyIcon: meta,
        companyName: 'Anasol Consultancy Services Pvt Ltd',
    },
    {
        iconName: 'Camera',
        theme: 'btn-back-orange',
        name: 'Attendance Management System using Face Recognition',
        description: 'Built an AI-powered system for live attendance recording using OpenCV and Python, exporting results to Excel. Features an interactive Tkinter UI for face registration, training a Haar Cascade model, and automatic attendance tracking.',
        link: 'https://github.com/manasasunkari15/Attendance-management-system-using-face-recognition-',
    },
    {
        iconName: 'Activity',
        theme: 'btn-back-pink',
        name: 'Diabetes Prediction Platform',
        description: 'Developed an interactive machine learning platform to predict diabetes based on diagnostic measurements. Evaluated Logistic Regression, Decision Trees, and Random Forests, and used Scikit-Learn, Pandas, and NumPy for data processing.',
        link: 'https://github.com/manasasunkari15/Diabetes_Prediction',
    },
];