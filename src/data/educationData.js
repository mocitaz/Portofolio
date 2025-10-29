// 1. Import setiap gambar di bagian atas file
import telkomLogo from '../assets/telkom.png';
import smandaLogo from '../assets/smanda.png';

// 2. Gunakan variabel hasil import di dalam data Anda
export const educationData = [
    {
        logo: telkomLogo, // <-- Gunakan variabel, bukan string path
        degree: "Bachelor's in Informatics Engineering",
        institution: "Telkom University, Bandung",
        date: "2021 - 2025 (Expected)",
    },
    {
        logo: smandaLogo, // <-- Gunakan variabel, bukan string path
        degree: "High School",
        institution: "SMAN 2 Kuningan",
        date: "Graduated 2021",
    }
];