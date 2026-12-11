-- PostgreSQL Schema for Pooja Gite Portfolio

CREATE TABLE IF NOT EXISTS contact_messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(180) NOT NULL,
    role VARCHAR(150),
    description TEXT NOT NULL,
    highlights TEXT[] NOT NULL,
    tech_stack TEXT[] NOT NULL,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (title, role, description, highlights, tech_stack, featured)
VALUES
(
    'PMPML Booking System',
    'Frontend Developer & API Integration Engineer',
    'Contributed to the CMS and website design for the PMPML public transit booking platform, focusing on responsive frontend architecture and seamless REST API integration.',
    ARRAY[
        'Developed responsive CMS interfaces and modern website UI components using React.js and Tailwind CSS.',
        'Integrated RESTful APIs built with Node.js, Express, and PostgreSQL for bus routes, schedules, and booking workflows.',
        'Ensured cross-device responsiveness, smooth user flows, and reliable client-server state synchronization.'
    ],
    ARRAY['React.js', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'REST API', 'CMS'],
    TRUE
),
(
    'Task & Project Management System',
    'Full-Stack Developer',
    'Responsive full-stack task management application with reusable components for creating, updating, assigning, and tracking tasks across teams.',
    ARRAY[
        'Built modular React.js and TypeScript UI components for task creation, assignment, and status tracking.',
        'Developed and integrated RESTful APIs using Node.js connected with PostgreSQL for users, projects, and tasks.',
        'Implemented frontend and backend validation, tested endpoints via Postman, and collaborated using Git/GitHub.'
    ],
    ARRAY['React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST API', 'Postman', 'GitHub'],
    TRUE
),
(
    'Staff Workflow System',
    'Frontend & Cross-Platform Developer',
    'Responsive staff workflow management web application packaged for cross-platform Android deployment from a single codebase.',
    ARRAY[
        'Engineered responsive, reusable UI modules using React.js, JavaScript, and Tailwind CSS.',
        'Wrapped the web application into an Android APK using Capacitor for seamless mobile accessibility.',
        'Managed version control and collaborative workflows through GitHub.'
    ],
    ARRAY['React.js', 'JavaScript', 'Tailwind CSS', 'Capacitor', 'GitHub'],
    FALSE
);
