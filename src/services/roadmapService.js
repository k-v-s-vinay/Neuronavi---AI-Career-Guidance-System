// Career definitions with required skills and roadmap templates
const CAREER_PATHS = {
    'Data Scientist': {
        requiredSkills: ['python', 'sql', 'machine learning', 'statistics', 'data visualization', 'pandas', 'scikit-learn'],
        milestones: [
            { title: 'Foundations of Data Science', duration: 'Month 1-2', focus: ['python', 'statistics'] },
            { title: 'Data Analysis & Visualization', duration: 'Month 3-4', focus: ['pandas', 'data visualization', 'sql'] },
            { title: 'Machine Learning Basics', duration: 'Month 5-6', focus: ['machine learning', 'scikit-learn'] },
            { title: 'Advanced AI & Deep Learning', duration: 'Month 7+', focus: ['deep learning', 'neural networks'] }
        ]
    },
    'Software Engineer': {
        requiredSkills: ['javascript', 'react', 'node.js', 'data structures', 'algorithms', 'git', 'sql'],
        milestones: [
            { title: 'Web Development Fundamentals', duration: 'Month 1-2', focus: ['javascript', 'html', 'css'] },
            { title: 'Frontend Mastery', duration: 'Month 3-4', focus: ['react', 'redux'] },
            { title: 'Backend Engineering', duration: 'Month 5-6', focus: ['node.js', 'sql', 'api design'] },
            { title: 'System Design & Architecture', duration: 'Month 7+', focus: ['system design', 'scalability'] }
        ]
    },
    'UX Designer': {
        requiredSkills: ['figma', 'user research', 'prototyping', 'wireframing', 'ui design', 'accessibility'],
        milestones: [
            { title: 'Design Thinking & Research', duration: 'Month 1-2', focus: ['user research', 'design thinking'] },
            { title: 'UI Design Principles', duration: 'Month 3-4', focus: ['ui design', 'typography', 'color theory'] },
            { title: 'Prototyping & Wireframing', duration: 'Month 5-6', focus: ['figma', 'prototyping'] },
            { title: 'Portfolio Building', duration: 'Month 7+', focus: ['portfolio', 'case studies'] }
        ]
    },
    'Product Manager': {
        requiredSkills: ['agile', 'scrum', 'user stories', 'product strategy', 'analytics', 'communication'],
        milestones: [
            { title: 'Product Fundamentals', duration: 'Month 1-2', focus: ['product lifecycle', 'agile'] },
            { title: 'User-Centric Design', duration: 'Month 3-4', focus: ['user stories', 'user research'] },
            { title: 'Data-Driven Decision Making', duration: 'Month 5-6', focus: ['analytics', 'metrics'] },
            { title: 'Strategy & Leadership', duration: 'Month 7+', focus: ['product strategy', 'stakeholder management'] }
        ]
    }
};

// Mock Course Data
const COURSES = [
    { id: 1, title: 'Python for Data Science Bootcamp', provider: 'Udemy', rating: 4.8, url: '#' },
    { id: 2, title: 'The Complete JavaScript Course', provider: 'Udemy', rating: 4.7, url: '#' },
    { id: 3, title: 'Google UX Design Professional Certificate', provider: 'Coursera', rating: 4.9, url: '#' },
    { id: 4, title: 'Machine Learning A-Z', provider: 'Udemy', rating: 4.6, url: '#' },
    { id: 5, title: 'React - The Complete Guide', provider: 'Udemy', rating: 4.8, url: '#' },
    { id: 6, title: 'Product Management Fundamentals', provider: 'Coursera', rating: 4.7, url: '#' },
    { id: 7, title: 'Figma UI/UX Design Essentials', provider: 'Udemy', rating: 4.8, url: '#' },
    { id: 8, title: 'Node.js Developer Course', provider: 'Udemy', rating: 4.7, url: '#' }
];

export const generateRoadmap = (userProfile) => {
    // 1. Determine Target Career
    // Use psychometric result match or default to Software Engineer
    let targetCareer = 'Software Engineer';
    if (userProfile?.psychometricResults?.careerMatches?.length > 0) {
        const topMatch = userProfile.psychometricResults.careerMatches[0].career;
        // Map generic titles to our defined paths if needed
        if (CAREER_PATHS[topMatch]) {
            targetCareer = topMatch;
        } else if (topMatch.includes('Data')) {
            targetCareer = 'Data Scientist';
        } else if (topMatch.includes('Design')) {
            targetCareer = 'UX Designer';
        } else if (topMatch.includes('Manager') || topMatch.includes('Analyst')) {
            targetCareer = 'Product Manager';
        }
    }

    const pathData = CAREER_PATHS[targetCareer];
    const currentSkills = userProfile?.resumeData?.skills || [];

    // 2. Generate Milestones based on skill gaps
    const roadmap = pathData.milestones.map((milestone, index) => {
        // Check which skills in this milestone the user already has
        const completedSkills = milestone.focus.filter(skill =>
            currentSkills.some(userSkill => userSkill.toLowerCase().includes(skill.toLowerCase()))
        );

        const missingSkills = milestone.focus.filter(skill =>
            !currentSkills.some(userSkill => userSkill.toLowerCase().includes(skill.toLowerCase()))
        );

        // Determine status
        let status = 'locked';
        if (index === 0) status = 'in-progress';
        if (missingSkills.length === 0 && completedSkills.length > 0) status = 'completed';

        // Find relevant courses for missing skills
        const recommendedCourses = COURSES.filter(course => {
            const title = course.title.toLowerCase();
            return missingSkills.some(skill => title.includes(skill.toLowerCase()));
        }).slice(0, 2); // Limit to 2 courses per milestone

        return {
            id: index + 1,
            title: milestone.title,
            duration: milestone.duration,
            status: status,
            skills: milestone.focus,
            completedSkills: completedSkills,
            missingSkills: missingSkills,
            courses: recommendedCourses.length > 0 ? recommendedCourses : [COURSES[Math.floor(Math.random() * COURSES.length)]] // Fallback course
        };
    });

    return {
        targetCareer,
        roadmap,
        currentLevel: currentSkills.length > 5 ? 'Intermediate' : 'Beginner',
        totalMilestones: roadmap.length,
        completedMilestones: roadmap.filter(m => m.status === 'completed').length
    };
};
