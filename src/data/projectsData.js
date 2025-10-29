// src/data/projectsData.js
// images intentionally unused as per request

export const projectsData = [
    {
        title: "Multimodal Sentiment Analysis for Mental Health",
        year: "2025",
        description: "My final thesis project, analyzing text and image data from Twitter to determine sentiment related to mental health.",
        detailedDescription: "This research focuses on developing a robust multimodal model capable of analyzing both textual and visual data from social media to gauge public sentiment on mental health issues. The goal is to provide a more accurate and nuanced understanding compared to single-modality analysis, which can be used for public health monitoring.",
        technologies: ["Python", "TensorFlow", "Pandas", "Scikit-learn", "NLP"],
        highlights: [
            "Multimodal fusion (text + image) improves sentiment accuracy",
            "Robust preprocessing pipeline for noisy social data",
            "Focus on mental health signals with class imbalance handling",
        ],
        // no image / case study per request
    },
    {
        title: "DjokiHub.id Full-stack Development",
        year: "2025",
        description: "Full-stack development for a freelance project marketplace, handling dashboards, project management, and payments.",
        detailedDescription: "As a full-stack developer, I was responsible for building the DjokiHub.id platform from the ground up using the Laravel framework. Key features include user authentication, a project listing and bidding system, a client/freelancer dashboard, and integration with a payment gateway.",
        technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
        highlights: [
            "Auth + project listing/bidding + dashboards",
            "Payment integration and transactional flows",
            "Clean data modeling and maintainable structure",
        ],
        // no image / case study per request
    },
    {
        title: "Deepfake Detection Model",
        year: "2025",
        description: "Developed a deep learning model to detect and distinguish AI-generated deepfake images from authentic ones.",
        detailedDescription: "This project involved creating a Convolutional Neural Network (CNN) to identify subtle artifacts left by generative adversarial networks (GANs) in deepfake images. The model was trained on a diverse dataset and achieved high accuracy in classifying real vs. fake visuals.",
        technologies: ["Python", "PyTorch", "OpenCV", "CNN"],
        highlights: [
            "Detects GAN artifacts on facial regions",
            "Trained on diverse datasets to improve generalization",
            "Clear evaluation with confusion matrix and ROC",
        ],
        // no image per request
    },
    {
        title: "Machine Learning Engineer at \"Kampaiyn\"",
        year: "2025",
        description: "Built an influencer recommendation system model, starting from data scraping to implementation.",
        detailedDescription: "During my internship at Kampaiyn, I designed and implemented a content-based filtering recommendation system. My role included scraping influencer data, performing feature engineering on engagement metrics, and building the core recommendation model to match brands with suitable influencers.",
        technologies: ["Python", "Scikit-learn", "Data Scraping", "API"],
        highlights: [
            "Content-based recommendation for influencers",
            "End-to-end: scraping, feature engineering, modeling",
            "Improved match relevance for brand campaigns",
        ],
        // no image per request
    },
    {
        title: "Hand Gesture Detection",
        year: "2025",
        description: "A computer vision project to detect and classify different hand gestures in real-time using MediaPipe.",
        detailedDescription: "This project utilizes the Google MediaPipe framework to perform real-time hand landmark detection from a webcam feed. The system can recognize and classify various static hand gestures, opening possibilities for touchless UI control and sign language recognition.",
        technologies: ["Python", "OpenCV", "MediaPipe"],
        highlights: [
            "Real-time landmark detection via MediaPipe",
            "Robust to lighting/background variation",
            "Potential for touchless UI and sign language support",
        ],
        // no image per request
    },
    {
        title: "Instagram Scraper",
        year: "2025",
        description: "A tool to scrape public Instagram profiles for data like followers, posts, and engagement rates.",
        detailedDescription: "A command-line tool built with Python to automate the collection of public data from Instagram profiles. It was designed to be respectful of crawl limits and handle session management. The collected data is saved into a CSV file for further analysis.",
        technologies: ["Python", "Selenium", "BeautifulSoup"],
        highlights: [
            "Session management and crawl politeness",
            "Exports structured CSV for analysis",
            "Handles basic anti-bot strategies",
        ],
        // no image per request
    },
    {
        title: "Document Numbering System",
        year: "2024",
        description: "Integrated a scalable document numbering feature into an existing enterprise system.",
        detailedDescription: "A full-stack feature integration for an internal company application. I developed a module that generates unique, sequential, and formatted document numbers based on department and year, ensuring no duplication and easy tracking.",
        technologies: ["Laravel", "PHP", "SQL"],
        highlights: [
            "Unique sequential IDs per department/year",
            "Prevents duplication and supports auditing",
            "Plug-in module for existing enterprise app",
        ],
        // no image per request
    },
    {
        title: "Zars Travel Web-based Booking",
        year: "2024",
        description: "Developed a full-featured travel booking website using the Laravel framework for a course project.",
        detailedDescription: "This academic project was a simulation of a travel booking platform. It included features like trip search and filtering, user booking management, an admin panel for managing packages, and a simple review system.",
        technologies: ["Laravel", "PHP", "HTML", "CSS"],
        highlights: [
            "Search/filter trips, booking management",
            "Admin panel for packages and reviews",
            "Responsive UI with clear flows",
        ],
        // no image per request
    },
    {
        title: "Predictive Models for Real-World Apps",
        year: "2024",
        description: "Developed various predictive models, utilizing AI, data visualization, and SQL for data extraction.",
        detailedDescription: "A collection of smaller projects focused on applying different machine learning algorithms like Linear Regression, Logistic Regression, and Decision Trees to various datasets. The focus was on the end-to-end process: data querying with SQL, cleaning with Pandas, and modeling with Scikit-learn.",
        technologies: ["Machine Learning", "Data Visualization", "SQL"],
        highlights: [
            "End-to-end workflow: SQL → Pandas → modeling",
            "Multiple algorithms (LR, Logistic, DT)",
            "Visualization-first approach for insights",
        ],
        // no image per request
    }
];