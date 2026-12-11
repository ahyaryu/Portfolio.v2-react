import {FaEnvelope, FaLinkedin, FaInstagram, FaWhatsapp, FaGithub} from "react-icons/fa6";
export const profile = {
name : 'ahyar',
role : 'a master',
initials : 'E3',
tagline : 'sederhanakan yang sulit, memudahkan yang rumit',
cvUrl : 'https://drive.google.com/file/d/1nCkSOGRgwDdhUN4GRz1GwKkbLISvhz6n/view?usp=drive_link',
photo : './profile.light.png',
about : [
    "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor. Incididunt ut labore et dolore magna aliqua enim ad minim veniam quis.",
    "Sodales ligula in libero sed dignissim lacinia nunc curabitur tortor pellentesque nibh. Aenean quam in scelerisque sem at dolor maecenas mattis ",
],
stats : [
    {value : "7++", label : "years of life"},
    {value : "On high", label : "doing drugs"},
    {value : ">= 4", label : "being a d*ck"}
],
focusArea : [
    {title: "have to be cool", description: "lastes achievement is doing great deeds"},
    {title: "never lost in faith", description: "always be a beeter man everyday"},
],
domains: ["domain one","domain two","domain three"],
};

export const navLinks = [
    {id: "about", label:"About"},
    {id: "skills", label:"Skills"},
    {id: "projects", label:"Projects"},
    {id: "contact", label:"Contact"}
];

export const skills =[
    {
        title: "bulgary",
        description: "",
        items: [
            "gold","bank","chicken farm"
        ]
    },
    {
        title: "fishing",
        description: "",
        items: [
            "Great white Shark","kraken","golden lion fish"
        ]
    },
    {
        title: "gaming",
        description: "",
        items: [
            "Number 1 global zata","former Persona","got It"
        ]
    },
];

export const contacts = [
    {label: "Email", handle:"yumandanu02@gmail.com", url:"mailto:yumandanu02@gmail.com", icon:FaEnvelope, color:"hover:text-red-500"},
    {label: "Whatsapp", handle:"085724099098", url:"http://wa.me/6285724099098", icon:FaWhatsapp, color:"hover:text-green-500"},
    {label: "Github ", handle:"github.com/ahyaryu", url:"https://github.com/ahyaryu", icon:FaGithub, color:"hover:text-slate-900"},
    {label: "LinkedIn", handle:"Linkedin.org/ahyar", url:"linkedin.com/in/muhamad-achyar-4a7b78288", icon:FaLinkedin, color:"hover:text-blue-500"},
    {label: "Instagram", handle:"@kratosIsGod", url:"http://Instagram.com/KratosIsGod", icon:FaInstagram, color:"hover:text-purple-500"}
];

export const projects = [
    {
        id : 1,
        title : "project one",
        description : "one or more sentence for this peroject",
        category: "desktop app",
        tags: ["laravel","mysql"],
        link:"#",
        image:"",
        color: "from-blue-500 to-cyan-400"
    },
    {
        id : 2,
        title : "project",
        description : "one or more sentence for this peroject",
        category: "web app",
        tags: ["laravel","mysql"],
        link:"#",
        image:"",
        color: "from-red-500 to-pink-400"
    },
    {
        id : 3,
        title : "projec",
        description : "one or more sentence for this peroject",
        category: "web app",
        tags: ["laravel","mysql"],
        link:"#",
        image:"",
        color: "from-emerald-500 to-teal-400"
    },
]