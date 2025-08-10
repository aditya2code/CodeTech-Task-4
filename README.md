# Learnify - eLearning Platform Front-End

This project is a complete front-end prototype for a modern, multi-page eLearning platform. It is built with HTML, CSS, and vanilla JavaScript, and styled with Tailwind CSS. The interface is designed to be responsive, interactive, and user-friendly.

## Features

* **Multi-Page Interface:** Seamless navigation between three main pages:
    * **All Courses:** A gallery displaying all available courses.
    * **My Dashboard:** A personalized view of courses the user has enrolled in, showing their progress.
    * **Course Player:** A detailed view for taking a course, featuring an embedded video player and a full curriculum list.
* **Dynamic Content:** All course and lesson data is rendered dynamically using JavaScript, simulating how a real application would fetch data from a server.
* **Interactive Elements:**
    * Click on courses to view details and start learning.
    * Navigate through lessons within a course.
    * Mark lessons as complete.
* **Progress Tracking:** Visual progress bars update automatically as lessons are completed, providing immediate feedback to the user.
* **Responsive Design:** The layout is fully responsive and optimized for a seamless experience on desktops, tablets, and mobile devices.

## Tech Stack

* **HTML5:** For the core structure and content.
* **CSS3:** For custom styling and layout enhancements.
* **Tailwind CSS:** A utility-first CSS framework for rapid UI development.
* **Vanilla JavaScript (ES6):** For all interactivity, DOM manipulation, and application logic.

## Project Structure

The project is organized into three separate files for clarity and maintainability:

/├── index.html      # The main HTML file for the page structure.├── style.css       # The CSS file for all custom styles.└── script.js       # The JavaScript file for application logic and interactivity.
## How to Set Up and Run

1.  **Download the Files:** Make sure you have `index.html`, `style.css`, and `script.js` in the same folder.
2.  **Open in Browser:** Simply open the `index.html` file in any modern web browser (like Chrome, Firefox, or Edge).

The application will run locally without the need for a web server.

## How to Use the Platform

1.  **Explore Courses:** On the "All Courses" page, browse the available course cards.
2.  **Enroll in a Course:** Click the "View Course" button on any card. This will automatically "enroll" you and take you to the course player page.
3.  **Watch Lessons:** In the course player, you can click on any lesson in the right-hand sidebar to load its video.
4.  **Track Progress:** Click the "Mark as Complete" button after watching a video. The lesson will be marked, your overall progress will update, and you will automatically be advanced to the next lesson.
5.  **Check Your Dashboard:** Navigate to "My Dashboard" from the header to see a summary of all your enrolled courses and their progress.

## Future Improvements

* **Backend Integration:** Connect the front-end to a real backend API to persist user data, course information, and progress in a database.
* **User Authentication:** Add a login/signup system to manage individual user accounts.
* **Search and Filter:** Implement functionality to search for courses and filter them by category or author.
* **Quizzes and Assessments:** Add quizzes at the end of modules to test user knowledge.
