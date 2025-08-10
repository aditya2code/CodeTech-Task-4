// --- MOCK DATA ---
// This is a mock data structure for courses, lessons, and user progress.

const courses = [
    {
        id: 1,
        title: 'Modern JavaScript: From Novice to Ninja',
        author: 'Alex Morgan',
        description: 'Master JavaScript with projects, challenges, and theory. Many courses in one!',
        thumbnail: 'https://placehold.co/600x400/6366F1/FFFFFF?text=JavaScript',
        enrolled: false,
        progress: 0,
        lessons: [
            { id: 1, title: 'Getting Started', duration: '7:34', completed: false, videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk' },
            { id: 2, title: 'Variables & Data Types', duration: '12:15', completed: false, videoUrl: 'https://www.youtube.com/embed/hdI2bqOjy3c' },
            { id: 3, title: 'Functions & Scope', duration: '22:05', completed: false, videoUrl: 'https://www.youtube.com/embed/9emXNzqCKyg' },
            { id: 4, title: 'Objects & Arrays', duration: '18:40', completed: false, videoUrl: 'https://www.youtube.com/embed/oigfaZ5ApsM' },
            { id: 5, title: 'The DOM', duration: '25:00', completed: false, videoUrl: 'https://www.youtube.com/embed/NO5kUNxGIu0?si=5y_jkY-jnBClCL_y' }
        ]
    },
    {
        id: 2,
        title: 'The Complete Guide to React & Redux',
        author: 'Jane Doe',
        description: 'Dive in and learn React.js from scratch! Learn Reactjs, Hooks, Redux, React Routing, and more!',
        thumbnail: 'https://placehold.co/600x400/34D399/FFFFFF?text=React',
        enrolled: false,
        progress: 0,
        lessons: [
            { id: 1, title: 'Welcome to React', duration: '5:50', completed: false, videoUrl: 'https://www.youtube.com/embed/SqcY0GlETPk' },
            { id: 2, title: 'Components & Props', duration: '15:30', completed: false, videoUrl: 'https://www.youtube.com/embed/uvEAvxWvwOs?si=elyQybPU9oI9H1mr' },
            { id: 3, title: 'State & Lifecycle', duration: '20:10', completed: false, videoUrl: 'https://www.youtube.com/embed/O6P86uwfdR0' },
            { id: 4, title: 'Handling Events', duration: '11:45', completed: false, videoUrl: 'https://www.youtube.com/embed/Znqv84xi8Vs?si=1hOcJRr0a_8nMLhA' },
            { id: 5, title: 'Introduction to Redux', duration: '30:00', completed: false, videoUrl: 'https://www.youtube.com/embed/9boMnm5X9ak' }
        ]
    },
    {
        id: 3,
        title: 'Advanced CSS and Sass: Flexbox, Grid, Animations',
        author: 'Sam Peterson',
        description: 'The most advanced and modern CSS course on the web: master flexbox, grid, responsive design, and so much more.',
        thumbnail: 'https://placehold.co/600x400/F59E0B/FFFFFF?text=CSS',
        enrolled: false,
        progress: 0,
        lessons: [
            { id: 1, title: 'Flexbox Deep Dive', duration: '25:15', completed: false, videoUrl: 'https://www.youtube.com/embed/K74l26pE4YA' },
            { id: 2, title: 'CSS Grid Layout', duration: '35:00', completed: false, videoUrl: 'https://www.youtube.com/embed/jV8B24rSN5o' },
            { id: 3, title: 'Sass Preprocessor', duration: '28:30', completed: false, videoUrl: 'https://www.youtube.com/embed/Zz6eOVaL23I' },
            { id: 4, title: 'Responsive Design', duration: '40:00', completed: false, videoUrl: 'https://www.youtube.com/embed/srvUrAS2_so' },
        ]
    },
    {
        id: 4,
        title: 'Node.js, Express, MongoDB & More',
        author: 'John Smith',
        description: 'Master Node by building a real-world RESTful API and web app. Includes testing, security, and deployment.',
        thumbnail: 'https://placehold.co/600x400/EF4444/FFFFFF?text=Node.js',
        enrolled: false,
        progress: 0,
        lessons: [
            { id: 1, title: 'Intro to Node.js', duration: '10:00', completed: false, videoUrl: 'https://www.youtube.com/embed/f2EqECiTBL8' },
            { id: 2, title: 'Express.js Crash Course', duration: '20:00', completed: false, videoUrl: 'https://www.youtube.com/embed/SccSCuHhOw0' },
            { id: 3, title: 'MongoDB Basics', duration: '22:45', completed: false, videoUrl: 'https://www.youtube.com/embed/c2M-rlkkT5o' },
        ]
    }
];

// --- DOM ELEMENTS ---
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const courseListContainer = document.getElementById('course-list');
const dashboardListContainer = document.getElementById('dashboard-list');
const playerPageContainer = document.getElementById('player-page');

// --- STATE ---
let currentCourseId = null;
let currentLessonId = null;

// --- PAGE NAVIGATION ---
function showPage(pageId) {
    pages.forEach(page => {
        if (page.id === pageId) {
            page.classList.remove('hidden');
        } else {
            page.classList.add('hidden');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('nav-active');
        if (link.id === `nav-${pageId.split('-')[0]}`) {
            link.classList.add('nav-active');
        }
    });
     window.scrollTo(0, 0);
}

document.getElementById('nav-courses').addEventListener('click', (e) => {
    e.preventDefault();
    showPage('courses-page');
});

document.getElementById('nav-dashboard').addEventListener('click', (e) => {
    e.preventDefault();
    renderDashboard();
    showPage('dashboard-page');
});

// --- RENDER FUNCTIONS ---

// Render all courses on the main page
function renderCourseList() {
    courseListContainer.innerHTML = '';
    courses.forEach(course => {
        const card = `
            <div class="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col cursor-pointer" onclick="enrollAndviewCourse(${course.id})">
                <img class="h-48 w-full object-cover" src="${course.thumbnail}" alt="${course.title}">
                <div class="p-6 flex flex-col flex-grow">
                    <h3 class="text-lg font-semibold text-gray-900 mb-2 truncate">${course.title}</h3>
                    <p class="text-gray-600 text-sm mb-4 flex-grow">${course.description}</p>
                    <div class="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                        <span class="text-xs text-gray-500">By ${course.author}</span>
                        <button class="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 flex-shrink-0">
                            ${course.enrolled ? 'Continue' : 'View Course'}
                        </button>
                    </div>
                </div>
            </div>
        `;
        courseListContainer.innerHTML += card;
    });
}

// Render enrolled courses on the dashboard
function renderDashboard() {
    dashboardListContainer.innerHTML = '';
    const enrolledCourses = courses.filter(c => c.enrolled);

    if(enrolledCourses.length === 0) {
         dashboardListContainer.innerHTML = `<div class="text-center py-12 bg-white rounded-lg shadow"><h2 class="text-xl font-semibold">No courses enrolled yet.</h2><p class="text-gray-500 mt-2">Go to "All Courses" to start learning!</p></div>`;
         return;
    }

    enrolledCourses.forEach(course => {
        const card = `
            <div class="bg-white rounded-lg shadow-lg overflow-hidden">
                <div class="p-6 flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                    <img class="h-24 w-24 object-cover rounded-md flex-shrink-0" src="${course.thumbnail}" alt="${course.title}">
                    <div class="flex-grow">
                        <h3 class="text-lg font-semibold text-gray-900">${course.title}</h3>
                        <p class="text-sm text-gray-500">By ${course.author}</p>
                        <div class="mt-3">
                            <div class="flex justify-between items-center mb-1">
                                <span class="text-sm font-medium text-gray-700">Progress</span>
                                <span class="text-sm font-medium text-indigo-600">${course.progress}%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2.5">
                                <div class="bg-indigo-600 h-2.5 rounded-full" style="width: ${course.progress}%"></div>
                            </div>
                        </div>
                    </div>
                    <button class="w-full md:w-auto bg-indigo-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 flex-shrink-0" onclick="enrollAndviewCourse(${course.id})">
                        Continue Learning
                    </button>
                </div>
            </div>
        `;
        dashboardListContainer.innerHTML += card;
    });
}

// Render the detailed course player page
function renderPlayerPage(courseId, lessonId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    currentCourseId = courseId;
    // Set the first non-completed lesson as current, or the very first lesson
    const firstUncompleted = course.lessons.find(l => !l.completed);
    currentLessonId = lessonId || (firstUncompleted ? firstUncompleted.id : course.lessons[0].id);
    const currentLesson = course.lessons.find(l => l.id === currentLessonId);

    let lessonsHtml = '';
    course.lessons.forEach(lesson => {
        const isCompleted = lesson.completed ? 'lesson-completed' : '';
        const isCurrent = lesson.id === currentLessonId ? 'lesson-current' : '';
        const checkIcon = lesson.completed ? `<svg class="w-5 h-5 text-green-500 mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>` : `<svg class="w-5 h-5 text-gray-400 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`;
        
        lessonsHtml += `
            <li onclick="viewLesson(${course.id}, ${lesson.id})" class="flex items-center p-4 cursor-pointer hover:bg-gray-100 rounded-lg ${isCurrent} ${isCompleted}">
                ${checkIcon}
                <div class="flex-grow">
                    <p class="font-medium text-sm">${lesson.title}</p>
                    <p class="text-xs text-gray-500">${lesson.duration}</p>
                </div>
            </li>
        `;
    });
    
    const completedLessons = course.lessons.filter(l => l.completed).length;
    const totalLessons = course.lessons.length;
    course.progress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    const playerHtml = `
        <div class="bg-gray-800 text-white py-6">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <button onclick="showPage('courses-page')" class="flex items-center text-sm hover:text-indigo-300 mb-4">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                    Back to Courses
                </button>
                <h1 class="text-3xl font-bold">${course.title}</h1>
                <p class="text-indigo-300 mt-1">By ${course.author}</p>
            </div>
        </div>

        <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
            <!-- Main Content: Video Player -->
            <div class="w-full lg:w-2/3">
                <div class="video-container rounded-lg shadow-xl">
                    <iframe id="video-player" src="${currentLesson.videoUrl}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
                <div class="mt-6 bg-white p-6 rounded-lg shadow">
                    <div class="flex justify-between items-center">
                        <h2 class="text-2xl font-semibold">${currentLesson.title}</h2>
                        <button onclick="markLessonComplete()" class="bg-green-500 text-white px-5 py-2 rounded-md font-medium hover:bg-green-600 disabled:bg-gray-400" ${currentLesson.completed ? 'disabled' : ''}>
                            ${currentLesson.completed ? 'Completed' : 'Mark as Complete'}
                        </button>
                    </div>
                </div>
            </div>

            <!-- Sidebar: Course Curriculum -->
            <div class="w-full lg:w-1/3">
                <div class="bg-white p-4 rounded-lg shadow-lg">
                    <h3 class="text-xl font-bold mb-4 px-2">Course Content</h3>
                    <div class="flex justify-between items-center mb-2 px-2">
                        <span class="text-sm font-medium text-gray-700">Progress</span>
                        <span class="text-sm font-medium text-indigo-600">${course.progress}%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2.5 mb-4 mx-2">
                        <div class="bg-indigo-600 h-2.5 rounded-full" style="width: ${course.progress}%"></div>
                    </div>
                    <ul class="space-y-2">
                        ${lessonsHtml}
                    </ul>
                </div>
            </div>
        </div>
    `;
    playerPageContainer.innerHTML = playerHtml;
}

// --- EVENT HANDLERS & ACTIONS ---

function enrollAndviewCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if(course) {
        course.enrolled = true; // Enroll the user when they view the course
    }
    renderPlayerPage(courseId);
    showPage('player-page');
}

function viewLesson(courseId, lessonId) {
    renderPlayerPage(courseId, lessonId);
}

function markLessonComplete() {
    const course = courses.find(c => c.id === currentCourseId);
    const lesson = course.lessons.find(l => l.id === currentLessonId);
    if (lesson && !lesson.completed) {
        lesson.completed = true;
        // Find next lesson and switch to it
        const currentIndex = course.lessons.findIndex(l => l.id === currentLessonId);
        const nextLesson = course.lessons[currentIndex + 1];
        if (nextLesson) {
            renderPlayerPage(currentCourseId, nextLesson.id);
        } else {
            renderPlayerPage(currentCourseId, currentLessonId); // Rerender current if it's the last one
        }
    }
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    renderCourseList();
    showPage('courses-page');
});
