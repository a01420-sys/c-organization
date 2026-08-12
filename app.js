const lessonsData = [
    { title: "Introduction to C++", summary: "Discuss what C++ is. List the features of C++. Explain the basic terminologies used in object-oriented programming." },
    { title: "Writing, Compiling, and Running a Program", summary: "Write a C++ program. Compile a C++ program. Execute a C++ program." },
    { title: "Variables and Data Types", summary: "Define variables and data types. Explain the declaration and initialization of variables. List the different types of data types in C++." },
    { title: "Constants, Expressions, and Type Conversions", summary: "Describe constants and their declaration in C++ program. Discuss the various expressions in C++. Explain the type conversion in C++ and its types." },
    { title: "Control Statements", summary: "Define looping statement and its types. Explain decision-making statement and its types. Explain jump statement and its types." },
    { title: "Functions in C++", summary: "Define functions. Write the functional notation and general form of functions. List the different types of functions used in C++. Explain the different types of functions with examples." },
    { title: "Pointers", summary: "Define pointers. Explain how to declare and use pointers in C++. List the types of pointers used in C++." },
    { title: "Arrays", summary: "Define an array. Explain one-dimensional arrays. Explain multi-dimensional arrays." },
    { title: "Classes in C++", summary: "Define classes and encapsulation in C++. Describe member functions, instantiating, and friend functions in classes. Explain constructors and destructors and their characteristics. Use multiple constructors and initialization lists." },
    { title: "Operator Overloading in C++", summary: "Define operator overloading in C++. List the various rules for operator overloading. Explain the various operator overloading methods and types." },
    { title: "Initialization and Assignment using constructor", summary: "Discuss the difference between initialization and assignment using constructors. Define copy constructor. Explain static class members, constant static members, and the process of assigning values." },
    { title: "Inheritance", summary: "Provide an overview of inheritance. Define base and derived classes. Enumerate various types of inheritance. Explain how constructor and destructor calls are made." },
    { title: "Polymorphism", summary: "Provide an overview of polymorphism. Describe the various types of polymorphism." },
    { title: "Storage Management", summary: "Define memory allocation. Explain the difference between static and dynamic memory allocation. Discuss how memory allocation is performed for objects. Describe the use of new and delete operators in dynamic memory allocation." },
    { title: "Templates", summary: "Define templates. List the types of templates used in C++. Explain the types of templates used in C++ with examples." },
    { title: "Exceptions", summary: "Define exception. Explain the exception handling mechanism. Illustrate catching multiple exceptions with an example. Explain about the exceptions in constructors and destructors. Discuss how to handle the uncaught exception." },
    { title: "Input and Output in C++ Programs", summary: "Relate to various types of streams. Describe the different types of manipulators. Explore unformatted input and output. Demonstrate the file input and output." }
];

// Configuration
const startDate = new Date("2026-08-17T00:00:00"); // Monday, Aug 17, 2026
const classDays = [1, 3]; // 1 = Monday, 3 = Wednesday

// State
let completedLessons = JSON.parse(localStorage.getItem('cppLessonsProgress')) || [];
let expandedLessons = []; // To keep track of expanded cards

// Calculate dates for lessons
function calculateLessonDates() {
    const dates = [];
    let currentDate = new Date(startDate);
    
    while (dates.length < lessonsData.length) {
        const dayOfWeek = currentDate.getDay();
        if (classDays.includes(dayOfWeek)) {
            dates.push(new Date(currentDate));
        }
        currentDate.setDate(currentDate.getDate() + 1);
    }
    return dates;
}

const lessonDates = calculateLessonDates();

// Format date nicely in Spanish
function formatDate(date) {
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    const formatted = date.toLocaleDateString('es-ES', options);
    // Capitalize first letter
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

// Render DOM
function renderLessons() {
    const grid = document.getElementById('lessons-grid');
    grid.innerHTML = '';
    
    lessonsData.forEach((lesson, index) => {
        const isCompleted = completedLessons.includes(index);
        const isExpanded = expandedLessons.includes(index);
        const dateStr = formatDate(lessonDates[index]);
        
        const card = document.createElement('div');
        card.className = `lesson-card ${isCompleted ? 'completed' : ''} ${isExpanded ? 'expanded' : ''}`;
        card.onclick = () => toggleExpand(index);
        
        card.innerHTML = `
            <div class="lesson-check" onclick="toggleLesson(event, ${index})">
                <div class="custom-checkbox">
                    <svg viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
            </div>
            <div class="lesson-content">
                <div class="lesson-date">${dateStr}</div>
                <h3 class="lesson-title">${lesson.title}</h3>
                <div class="lesson-summary">
                    <p>${lesson.summary}</p>
                </div>
            </div>
            <div class="lesson-number">${index + 1}</div>
        `;
        
        grid.appendChild(card);
    });
    
    updateProgress();
}

// Toggle Expand
function toggleExpand(index) {
    if (expandedLessons.includes(index)) {
        expandedLessons = expandedLessons.filter(id => id !== index);
    } else {
        expandedLessons.push(index);
    }
    renderLessons();
}

// Toggle Completion
function toggleLesson(event, index) {
    event.stopPropagation(); // Prevent expanding the card when clicking checkbox
    
    if (completedLessons.includes(index)) {
        completedLessons = completedLessons.filter(id => id !== index);
    } else {
        completedLessons.push(index);
    }
    
    // Save to local storage
    localStorage.setItem('cppLessonsProgress', JSON.stringify(completedLessons));
    
    // Re-render
    renderLessons();
}

// Update Header Progress
function updateProgress() {
    const total = lessonsData.length;
    const completed = completedLessons.length;
    const percentage = Math.round((completed / total) * 100);
    
    document.getElementById('progress-text').textContent = `${completed} / ${total} Completados`;
    document.getElementById('progress-percentage').textContent = `${percentage}%`;
    document.getElementById('progress-fill').style.width = `${percentage}%`;
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderLessons();
});
