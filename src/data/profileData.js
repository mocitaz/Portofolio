// src/data/profileData.js

import profileImage from '../assets/Profile.png';

// Impor semua ikon yang Anda butuhkan
import {
    faPython, faReact, faJs, faJava, faNodeJs, faGolang, faAws,
    faGoogle, faDocker, faGit, faLaravel // <--- Tambahkan faLaravel di sini
} from '@fortawesome/free-brands-svg-icons';
import {
    faDatabase, faBrain, faLeaf, faChartLine, faRobot,
    faCogs, faCamera, faFileAlt
} from '@fortawesome/free-solid-svg-icons';

export const profileData = {
    name: "Luthfi Fauzi",
    title: "Software Developer | Machine Learning Enthusiast | Data Engineering",
    bio: "Leveraging data to build intelligent applications. I specialize in creating scalable software and machine learning models that drive innovation.",
    tagline: "I build intelligent systems where data meets design.",
    profilePicture: profileImage,
    email: "luthfafiwork@gmail.com",
    about: {
        title: "Passionate Developer with a Love for Data",
        description: "Sejak awal perjalanan saya di dunia informatika, saya selalu terpesona dengan bagaimana data dapat diubah menjadi wawasan yang berharga. Hal ini mendorong saya untuk tidak hanya menjadi seorang pengembang perangkat lunak, tetapi juga seorang problem-solver yang menggunakan data sebagai kompas utama."
    },
    socials: {
        linkedin: "https://www.linkedin.com/in/luthfafi",
        github: "https://github.com/mocitaz"
    }
};

// --- STRUKTUR SKILL BARU YANG LEBIH SEIMBANG ---
export const skillsData = [
    {
        category: "Languages",
        skills: [
            { icon: faPython, name: "Python" },
            { icon: faJava, name: "Java" },
            { icon: faJs, name: "JavaScript" },
            { icon: faGolang, name: "Go" },
            { icon: faDatabase, name: "SQL" },
        ]
    },
    {
        category: "Frameworks & Libraries",
        skills: [
            { icon: faBrain, name: "TensorFlow" },
            { icon: faRobot, name: "Scikit-learn" },
            { icon: faChartLine, name: "Pandas" },
            { icon: faLeaf, name: "Spring Boot" },
            { icon: faReact, name: "React.js" },
            { icon: faLaravel, name: "Laravel" }, // <--- Tambahkan Laravel di sini
            { icon: faCamera, name: "OpenCV" },
        ]
    },
    {
        category: "Platforms & Tools",
        skills: [
            { icon: faAws, name: "AWS" },
            { icon: faGoogle, name: "GCP" },
            { icon: faDocker, name: "Docker" },
            { icon: faGit, name: "Git" },
            { icon: faDatabase, name: "Oracle" }, // <--- Tambahkan Oracle di sini (menggunakan ikon database generik)
            { icon: faCogs, name: "REST API" },
            { icon: faFileAlt, name: "NLP" },
        ]
    }
];