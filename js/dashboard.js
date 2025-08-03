// Dashboard JavaScript file for TMEHS Student Portal
// Handles dashboard functionality, charts, and data display

document.addEventListener('DOMContentLoaded', function() {
    console.log('TMEHS Dashboard loaded');
    
    // Check authentication
    if (!checkAuthentication()) {
        window.location.href = '/dashboard/login.html';
        return;
    }
    
    // Initialize dashboard
    initializeDashboard();
});

// Check if user is authenticated
function checkAuthentication() {
    const sessionData = localStorage.getItem('tmehs_session') || sessionStorage.getItem('tmehs_session');
    
    if (!sessionData) {
        return false;
    }
    
    try {
        const session = JSON.parse(sessionData);
        const loginTime = new Date(session.loginTime);
        const now = new Date();
        
        // Check if session is still valid (24 hours)
        const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
        
        if (hoursDiff >= 24) {
            // Session expired, clear it
            localStorage.removeItem('tmehs_session');
            sessionStorage.removeItem('tmehs_session');
            return false;
        }
        
        return true;
    } catch (error) {
        console.error('Error parsing session data:', error);
        return false;
    }
}

// Initialize dashboard
function initializeDashboard() {
    // Load student data
    loadStudentData();
    
    // Initialize charts
    initializeCharts();
    
    // Load grades data
    loadGradesData();
    
    // Load upcoming events
    loadUpcomingEvents();
    
    // Load recent notices
    loadRecentNotices();
}

// Load and display student data
function loadStudentData() {
    const sessionData = localStorage.getItem('tmehs_session') || sessionStorage.getItem('tmehs_session');
    
    if (sessionData) {
        try {
            const session = JSON.parse(sessionData);
            
            // Update student information
            document.getElementById('fullStudentName').textContent = session.name;
            document.getElementById('studentName').textContent = `Welcome, ${session.name.split(' ')[0]}`;
            document.getElementById('studentId').textContent = session.studentId;
            document.getElementById('studentClass').textContent = `Class ${session.class}`;
            document.getElementById('studentSection').textContent = session.section;
            
            // Set roll number based on student ID
            const rollNo = session.studentId.replace('TMEHS', '');
            document.getElementById('studentRollNo').textContent = rollNo;
            
        } catch (error) {
            console.error('Error loading student data:', error);
        }
    }
}

// Initialize charts using Chart.js
function initializeCharts() {
    // Academic Performance Chart
    const academicCtx = document.getElementById('academicChart');
    if (academicCtx) {
        new Chart(academicCtx, {
            type: 'line',
            data: {
                labels: ['English', 'Mathematics', 'Science', 'Social Studies', 'Hindi', 'Computer Science'],
                datasets: [{
                    label: 'Marks (%)',
                    data: [85, 92, 88, 90, 87, 95],
                    borderColor: 'rgb(59, 130, 246)',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.1,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    // Attendance Chart
    const attendanceCtx = document.getElementById('attendanceChart');
    if (attendanceCtx) {
        new Chart(attendanceCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Attendance (%)',
                    data: [95, 92, 88, 96, 94, 91],
                    backgroundColor: 'rgba(34, 197, 94, 0.8)',
                    borderColor: 'rgb(34, 197, 94)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
}

// Load and display grades data
function loadGradesData() {
    // Mock grades data (in real implementation, this would come from an API)
    const gradesData = [
        { subject: 'English', grade: 'A', percentage: 85, remarks: 'Excellent work' },
        { subject: 'Mathematics', grade: 'A+', percentage: 92, remarks: 'Outstanding performance' },
        { subject: 'Science', grade: 'A', percentage: 88, remarks: 'Good understanding' },
        { subject: 'Social Studies', grade: 'A', percentage: 90, remarks: 'Very good' },
        { subject: 'Hindi', grade: 'B+', percentage: 87, remarks: 'Good effort' },
        { subject: 'Computer Science', grade: 'A+', percentage: 95, remarks: 'Excellent programming skills' }
    ];
    
    const tableBody = document.getElementById('gradesTableBody');
    if (tableBody) {
        tableBody.innerHTML = '';
        
        gradesData.forEach(grade => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${grade.subject}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        grade.grade === 'A+' ? 'bg-green-100 text-green-800' :
                        grade.grade === 'A' ? 'bg-blue-100 text-blue-800' :
                        grade.grade === 'B+' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                    }">${grade.grade}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${grade.percentage}%</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${grade.remarks}</td>
            `;
            tableBody.appendChild(row);
        });
        
        // Update average grade
        const averagePercentage = gradesData.reduce((sum, grade) => sum + grade.percentage, 0) / gradesData.length;
        const averageGrade = getGradeFromPercentage(averagePercentage);
        document.getElementById('averageGrade').textContent = averageGrade;
    }
}

// Convert percentage to grade
function getGradeFromPercentage(percentage) {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C+';
    return 'C';
}

// Load upcoming events
function loadUpcomingEvents() {
    // Mock events data
    const eventsData = [
        {
            title: 'Annual Sports Day',
            date: '2024-12-15',
            description: 'Annual sports meet with various competitions'
        },
        {
            title: 'Parent-Teacher Meeting',
            date: '2024-11-20',
            description: 'PTM for classes 6-10'
        },
        {
            title: 'Science Exhibition',
            date: '2024-11-25',
            description: 'Annual science fair and project exhibition'
        }
    ];
    
    const eventsContainer = document.getElementById('upcomingEvents');
    if (eventsContainer) {
        eventsContainer.innerHTML = '';
        
        eventsData.forEach(event => {
            const eventElement = document.createElement('div');
            eventElement.className = 'border-l-4 border-blue-500 pl-4';
            eventElement.innerHTML = `
                <h4 class="font-semibold text-gray-900">${event.title}</h4>
                <p class="text-sm text-gray-600">${formatDate(event.date)}</p>
                <p class="text-sm text-gray-500">${event.description}</p>
            `;
            eventsContainer.appendChild(eventElement);
        });
    }
}

// Load recent notices
function loadRecentNotices() {
    // Mock notices data
    const noticesData = [
        {
            title: 'Holiday Notice - Diwali',
            date: '2024-11-10',
            description: 'School will remain closed for Diwali holidays'
        },
        {
            title: 'Fee Payment Due',
            date: '2024-11-05',
            description: 'Last date for fee payment is 15th November'
        },
        {
            title: 'Library Week',
            date: '2024-10-28',
            description: 'Special activities and book fair in library'
        }
    ];
    
    const noticesContainer = document.getElementById('recentNotices');
    if (noticesContainer) {
        noticesContainer.innerHTML = '';
        
        noticesData.forEach(notice => {
            const noticeElement = document.createElement('div');
            noticeElement.className = 'border-l-4 border-green-500 pl-4';
            noticeElement.innerHTML = `
                <h4 class="font-semibold text-gray-900">${notice.title}</h4>
                <p class="text-sm text-gray-600">${formatDate(notice.date)}</p>
                <p class="text-sm text-gray-500">${notice.description}</p>
            `;
            noticesContainer.appendChild(noticeElement);
        });
    }
}

// Format date for display
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Logout function
function logout() {
    localStorage.removeItem('tmehs_session');
    sessionStorage.removeItem('tmehs_session');
    window.location.href = '/dashboard/login.html';
}

// Export functions for testing
window.TMEHSDashboard = {
    checkAuthentication,
    loadStudentData,
    initializeCharts,
    loadGradesData,
    loadUpcomingEvents,
    loadRecentNotices,
    logout
};