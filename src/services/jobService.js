const ADZUNA_APP_ID = import.meta.env.VITE_ADZUNA_APP_ID;
const ADZUNA_API_KEY = import.meta.env.VITE_ADZUNA_API_KEY;

export const fetchJobs = async (params) => {
    const { query, location, country = 'us' } = params;

    // If no API keys, return mock data with a delay to simulate network
    if (!ADZUNA_APP_ID || !ADZUNA_API_KEY) {
        console.warn('Adzuna API keys not found. Using mock data.');
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(getMockJobs(query, location));
            }, 1000);
        });
    }

    try {
        const url = `https://api.adzuna.com/v1/api/jobs/${country}/search/1?app_id=${ADZUNA_APP_ID}&app_key=${ADZUNA_API_KEY}&results_per_page=20&what=${encodeURIComponent(query)}&where=${encodeURIComponent(location)}&content-type=application/json`;

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();

        // Transform Adzuna format to our app's format
        return data.results.map(job => ({
            id: job.id,
            title: job.title,
            company: job.company.display_name,
            location: job.location.display_name,
            description: job.description,
            salary: job.salary_min ? `$${Math.round(job.salary_min)} - $${Math.round(job.salary_max)}` : 'Salary not specified',
            url: job.redirect_url,
            posted: job.created,
            source: 'Adzuna'
        }));
    } catch (error) {
        console.error('Failed to fetch jobs:', error);
        // Fallback to mock data on error
        return getMockJobs(query, location);
    }
};

// Mock Data Generator
const getMockJobs = (query, location) => {
    const titles = [
        'Software Engineer', 'Frontend Developer', 'Data Scientist',
        'Product Manager', 'UX Designer', 'Full Stack Developer'
    ];

    const companies = [
        'TechCorp', 'Innovate Inc', 'DataSystems', 'Creative Solutions', 'FutureWorks'
    ];

    return Array.from({ length: 10 }).map((_, i) => {
        const title = titles[Math.floor(Math.random() * titles.length)];
        return {
            id: `mock-${i}`,
            title: query ? `${query} - ${title}` : title,
            company: companies[Math.floor(Math.random() * companies.length)],
            location: location || 'Remote',
            description: `This is a sample job description for a ${title} position. We are looking for talented individuals to join our team...`,
            salary: '$80,000 - $120,000',
            url: '#',
            posted: new Date().toISOString(),
            source: 'Mock Data'
        };
    });
};
