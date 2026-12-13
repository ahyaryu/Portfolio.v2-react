import {FaEnvelope, FaLinkedin, FaInstagram, FaWhatsapp, FaGithub} from "react-icons/fa6";
export const profile = {
name : 'Muhamad Achyar',
role : 'a Computer Manager',
initials : 'YD',
tagline : 'Sederhanakan yang sulit, Permudah hal yang rumit',
cvUrl : 'https://drive.google.com/file/d/1nCkSOGRgwDdhUN4GRz1GwKkbLISvhz6n/view?usp=drive_link',
photo : '/profile.light.png',
about : [
    "I am a student pursuing a Bachelor's degree in Information Systems, with a strong interest in information technology, computer systems, and problem-solving. I possess practical knowledge of general computer troubleshooting and enjoy analyzing technical challenges to identify effective and innovative solutions. My curiosity and willingness to explore alternative approaches enable me to approach problems critically and adapt effectively to new environments and challenges.",
    "I consider myself a self-reliant, adaptable, and solution-oriented individual with a strong commitment to continuous learning and personal development. Although I am capable of working independently, I also value collaboration and actively engage in organizational activities. I believe that balancing individual initiative with teamwork is essential for developing professional competencies, interpersonal skills, and the ability to contribute effectively within diverse working environments.",
],
stats : [
    {value : "4 years", label : "Being active on organisation"},
    {value : "87+", label : "project i consider doing project website"},
    {value : "4 times", label : "trusted being a leader of organisation"}
],
focusArea : [
    {title: "Technical Problem-Solving & IT Support", description: "Identify, analyze, and resolve common computer-related issues through systematic troubleshooting, technical exploration, and practical problem-solving approaches."},
    {title: "Continuous Learning & Organizational Collaboration", description: "Continuously develop technical and interpersonal competencies while actively participating in organizational activities, contributing to teamwork, and adapting to different working environments."},
],
domains: ["General IT knowledge and computer systems","Analytical thinking and technical solutions","Website development and programming"],
};

export const navLinks = [
    {id: "about", label:"About"},
    {id: "skills", label:"Skills"},
    {id: "projects", label:"Projects"},
    {id: "contact", label:"Contact"}
];

export const skills =[
    {
        title: "Technical Support & Troubleshooting",
        description: "Skilled in identifying, analyzing, and resolving common computer-related issues.",
        items: [
            "Computer Troubleshooting","Hardware & Software Support","Operating System Management"
        ]
    },
    {
        title: "Web Development & Programming",
        description: "Developing technical skills in building functional and responsive web applications.",
        items: [
            "HTML & Tailwind","JavaScript","React.js"
        ]
    },
    {
        title: "Analytical & Organizational Skills",
        description: "Applying critical thinking, adaptability, and collaboration to solve problems and achieve shared objectives.",
        items: [
            "Problem Solving","Team Collaboration","Adaptability & Leadshiper"
        ]
    },
];

export const contacts = [
    {label: "Email", handle:"yumandanu02@gmail.com", url:"http://mailto:yumandanu02@gmail.com", icon:FaEnvelope, color:"hover:text-red-500"},
    {label: "Whatsapp", handle:"085724099098", url:"http://wa.me/6285724099098", icon:FaWhatsapp, color:"hover:text-green-500"},
    {label: "Github ", handle:"github.com/ahyaryu", url:"https://github.com/ahyaryu", icon:FaGithub, color:"hover:text-slate-900"},
    {label: "LinkedIn", handle:"Linkedin.org/ahyar", url:"https://linkedin.com/in/muhamad-achyar-4a7b78288", icon:FaLinkedin, color:"hover:text-blue-500"},
    {label: "Instagram", handle:"@kni.gro", url:"https://www.instagram.com/kni.gro/", icon:FaInstagram, color:"hover:text-purple-500"}
];

export const projects = [
    {
        id : 1,
        title : "Personal Portfolio Website",
        description : "A responsive personal website showcasing professional identity, technical skills, and project experience through a clean and structured interface.",
        category: "Web Development",
        tags: ["React.js","JavaScript","Tailwind CSS"],
        link:"#",
        image:"",
        color: "from-blue-500 to-cyan-400"
    },
    {
        id : 2,
        title : "Computer Troubleshooting Documentation",
        description : "A technical documentation project covering common computer issues, troubleshooting procedures, and practical solutions for improving system reliability.",
        category: "IT Support",
        tags: ["Windows","Hardware","Software","Troubleshooting"],
        link:"#",
        image:"",
        color: "from-red-500 to-pink-400"
    },
    {
        id : 3,
        title : "Student Organization Management System",
        description : "A digital management system designed to organize member information, manage activities, and improve administrative efficiency through structured information management.",
        category: "Information Systems",
        tags: ["PHP","MySQL","Database Management"],
        link:"#",
        image:"",
        color: "from-emerald-500 to-teal-400"
    },
    {
        id: 3,
        title: "Task Management Application",
        description: "A task management application designed to organize daily activities, track task progress, and improve productivity through an intuitive user interface.",
        category: "Desktop App",
        tags: ["Java", "MySQL", "OOP"],
        link: "#",
        image: "",
        color: "from-blue-500 to-cyan-400"
    },
    {
        id: 4,
        title: "Inventory Management System",
        description: "An inventory management system designed to manage product records, monitor stock availability, and simplify inventory tracking.",
        category: "Information Systems",
        tags: ["PHP", "MySQL", "HTML", "CSS"],
        link: "#",
        image: "",
        color: "from-emerald-500 to-teal-400"
    },
    {
        id: 5,
        title: "Interactive Data Dashboard",
        description: "An interactive dashboard that transforms structured data into meaningful visual insights to support analysis and informed decision-making.",
        category: "Web Development",
        tags: ["JavaScript", "React.js", "Tailwind CSS"],
        link: "#",
        image: "",
        color: "from-purple-500 to-indigo-400"
    }
]