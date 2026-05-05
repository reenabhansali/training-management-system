// Data Storage (simulating a database using localStorage)
const storage = {
    get: (key) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },
    set: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },
    init: () => {
        // Initialize with sample data if storage is empty
        if (!storage.get('jobRoles')) {
            storage.set('jobRoles', [
                {
                    id: 1,
                    name: 'Software Developer',
                    department: 'Engineering',
                    skills: ['JavaScript', 'Python', 'SQL', 'Git', 'Problem Solving']
                },
                {
                    id: 2,
                    name: 'Sales Manager',
                    department: 'Sales',
                    skills: ['Communication', 'Negotiation', 'CRM', 'Leadership', 'Product Knowledge']
                }
            ]);
        }
        
        if (!storage.get('employees')) {
            storage.set('employees', [
                {
                    id: 1,
                    name: 'Rahul Kumar',
                    role: 'Software Developer',
                    department: 'Engineering',
                    skills: {
                        'JavaScript': 'Expert',
                        'Python': 'Intermediate',
                        'SQL': 'Beginner',
                        'Git': 'Intermediate',
                        'Problem Solving': 'Expert'
                    },
                    assessmentDate: '2024-12-15'
                },
                {
                    id: 2,
                    name: 'Priya Sharma',
                    role: 'Sales Manager',
                    department: 'Sales',
                    skills: {
                        'Communication': 'Expert',
                        'Negotiation': 'Intermediate',
                        'CRM': 'Intermediate',
                        'Leadership': 'Beginner',
                        'Product Knowledge': 'Expert'
                    },
                    assessmentDate: '2024-12-10'
                }
            ]);
        }
        
        if (!storage.get('trainings')) {
            storage.set('trainings', [
                {
                    id: 1,
                    name: 'Advanced Python Programming',
                    description: 'Deep dive into Python frameworks and best practices',
                    category: 'Technical',
                    status: 'Planned',
                    startDate: '2025-01-15',
                    endDate: '2025-01-20',
                    trainer: 'Amit Verma',
                    trainerType: 'Internal',
                    skills: ['Python', 'Django', 'REST API'],
                    maxParticipants: 20
                },
                {
                    id: 2,
                    name: 'Leadership Essentials',
                    description: 'Building effective leadership skills for managers',
                    category: 'Leadership',
                    status: 'Ongoing',
                    startDate: '2024-12-20',
                    endDate: '2024-12-30',
                    trainer: 'Dr. Meera Patel',
                    trainerType: 'External',
                    skills: ['Leadership', 'Team Management', 'Decision Making'],
                    maxParticipants: 15
                }
            ]);
        }
        
        if (!storage.get('nextId')) {
            storage.set('nextId', { 
                jobRole: 3, 
                employee: 3, 
                training: 3,
                assessment: 2,
                testResult: 2,
                certificate: 2,
                preAssessment: 2,
                postAssessment: 1,
                participant: 1,
                sessionNote: 1
            });
        }
        
        // Initialize Training Execution data
        if (!storage.get('participants')) {
            storage.set('participants', [
                {
                    id: 1,
                    trainingId: 2,
                    trainingName: 'Leadership Essentials',
                    employeeId: 2,
                    employeeName: 'Priya Sharma',
                    enrollmentDate: '2024-12-15',
                    attendance: 'Present',
                    completionStatus: 'Completed',
                    notes: '',
                    lastUpdated: '2024-12-26'
                }
            ]);
        }
        
        if (!storage.get('sessionNotes')) {
            storage.set('sessionNotes', [
                {
                    id: 1,
                    trainingId: 2,
                    trainingName: 'Leadership Essentials',
                    sessionDate: '2024-12-20',
                    sessionTitle: 'Day 1 - Introduction to Leadership',
                    notes: 'Covered fundamentals of leadership, team dynamics, and communication styles',
                    recordingLink: '',
                    createdDate: '2024-12-20'
                }
            ]);
        }
        
        // Initialize Impact Tracking data
        if (!storage.get('impactAssessments')) {
            storage.set('impactAssessments', [
                {
                    id: 1,
                    employeeId: 2,
                    employeeName: 'Priya Sharma',
                    employeeDepartment: 'Sales',
                    trainingId: 2,
                    trainingName: 'Leadership Essentials',
                    assessmentDate: '2025-01-25',
                    beforeScore: 6,
                    afterScore: 8.5,
                    improvementPercent: 41.67,
                    feedback: 'Priya has shown significant improvement in team management and communication. She now handles conflicts more effectively and delegates tasks with confidence.',
                    improvements: 'Better conflict resolution\nImproved delegation skills\nMore confident in team meetings',
                    areas: 'Strategic planning for long-term projects',
                    createdDate: '2025-01-25'
                }
            ]);
        }
    }
};

// Initialize storage on page load
storage.init();

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            navigateToPage(page);
        });
    });
}

function navigateToPage(pageName) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(`${pageName}-page`).classList.add('active');
    
    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'skill-gap': 'Skill Gap Tracking',
        'training-planner': 'Training Planner',
        'training-execution': 'Training Execution',
        'certification': 'Certification',
        'impact-tracking': 'Impact Tracking'
    };
    document.getElementById('page-title').textContent = titles[pageName];
    
    // Load page data
    if (pageName === 'dashboard') {
        loadDashboard();
    } else if (pageName === 'skill-gap') {
        loadSkillGapPage();
    } else if (pageName === 'training-planner') {
        loadTrainingPlannerPage();
    } else if (pageName === 'training-execution') {
        loadTrainingExecutionPage();
    } else if (pageName === 'certification') {
        loadCertificationPage();
    } else if (pageName === 'impact-tracking') {
        loadImpactTrackingPage();
    }
}

// Dashboard Functions
function loadDashboard() {
    populateDashboardFilters();
    calculateKeyMetrics();
    loadHighPriorityGaps();
    loadCompletionBreakdown();
    loadCertificationBreakdown();
    loadDepartmentAnalysis();
    loadSkillCategoryChart();
    loadRecentActivity();
}

function populateDashboardFilters() {
    const employees = storage.get('employees') || [];
    const jobRoles = storage.get('jobRoles') || [];
    
    // Get unique departments and roles
    const departments = [...new Set(employees.map(e => e.department))];
    const roles = [...new Set(jobRoles.map(r => r.name))];
    
    // Get all unique skills
    const allSkills = new Set();
    jobRoles.forEach(role => {
        role.skills.forEach(skill => allSkills.add(skill));
    });
    
    // Populate department filter
    const deptFilter = document.getElementById('dash-dept-filter');
    deptFilter.innerHTML = '<option value="all">All Departments</option>' +
        departments.map(d => `<option value="${d}">${d}</option>`).join('');
    
    // Populate role filter
    const roleFilter = document.getElementById('dash-role-filter');
    roleFilter.innerHTML = '<option value="all">All Roles</option>' +
        roles.map(r => `<option value="${r}">${r}</option>`).join('');
    
    // Populate skill filter
    const skillFilter = document.getElementById('dash-skill-filter');
    skillFilter.innerHTML = '<option value="all">All Skills</option>' +
        Array.from(allSkills).sort().map(s => `<option value="${s}">${s}</option>`).join('');
}

function getFilteredData() {
    const deptFilter = document.getElementById('dash-dept-filter').value;
    const roleFilter = document.getElementById('dash-role-filter').value;
    const skillFilter = document.getElementById('dash-skill-filter').value;
    const dateFilter = document.getElementById('dash-date-filter').value;
    
    let employees = storage.get('employees') || [];
    let trainings = storage.get('trainings') || [];
    let participants = storage.get('participants') || [];
    let testResults = storage.get('testResults') || [];
    let impactAssessments = storage.get('impactAssessments') || [];
    
    // Filter employees by department and role
    if (deptFilter !== 'all') {
        employees = employees.filter(e => e.department === deptFilter);
        const employeeIds = employees.map(e => e.id);
        participants = participants.filter(p => employeeIds.includes(p.employeeId));
        testResults = testResults.filter(r => employeeIds.includes(r.employeeId));
        impactAssessments = impactAssessments.filter(a => employeeIds.includes(a.employeeId));
    }
    
    if (roleFilter !== 'all') {
        employees = employees.filter(e => e.role === roleFilter);
        const employeeIds = employees.map(e => e.id);
        participants = participants.filter(p => employeeIds.includes(p.employeeId));
        testResults = testResults.filter(r => employeeIds.includes(r.employeeId));
        impactAssessments = impactAssessments.filter(a => employeeIds.includes(a.employeeId));
    }
    
    // Filter by skill (employees who have or need this skill)
    if (skillFilter !== 'all') {
        employees = employees.filter(e => {
            const jobRoles = storage.get('jobRoles') || [];
            const role = jobRoles.find(r => r.name === e.role);
            return role && role.skills.includes(skillFilter);
        });
        const employeeIds = employees.map(e => e.id);
        participants = participants.filter(p => employeeIds.includes(p.employeeId));
        testResults = testResults.filter(r => employeeIds.includes(r.employeeId));
        impactAssessments = impactAssessments.filter(a => employeeIds.includes(a.employeeId));
    }
    
    // Filter by date range
    if (dateFilter !== 'all') {
        const daysAgo = parseInt(dateFilter);
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - daysAgo);
        
        trainings = trainings.filter(t => new Date(t.startDate) >= cutoffDate);
        participants = participants.filter(p => new Date(p.enrollmentDate) >= cutoffDate);
    }
    
    return { employees, trainings, participants, testResults, impactAssessments };
}

function calculateKeyMetrics() {
    const data = getFilteredData();
    const { employees, trainings, participants, testResults, impactAssessments } = data;
    
    // Total employees
    document.getElementById('total-employees').textContent = employees.length;
    
    // Employees trained (unique employees who participated)
    const trainedEmployees = new Set(participants.map(p => p.employeeId));
    document.getElementById('employees-trained').textContent = trainedEmployees.size;
    
    // Total trainings
    document.getElementById('total-trainings').textContent = trainings.length;
    
    // Training completion rate
    const completedParticipants = participants.filter(p => p.completionStatus === 'Completed').length;
    const completionRate = participants.length > 0 ? (completedParticipants / participants.length) * 100 : 0;
    document.getElementById('completion-rate').textContent = completionRate.toFixed(1) + '%';
    
    // Certification pass rate
    const totalTests = testResults.length;
    const passedTests = testResults.filter(r => r.status === 'Pass').length;
    const passRate = totalTests > 0 ? (passedTests / totalTests) * 100 : 0;
    document.getElementById('cert-pass-rate').textContent = passRate.toFixed(1) + '%';
    
    // High priority skill gaps (3+ employees missing same skill)
    const skillGaps = {};
    const jobRoles = storage.get('jobRoles') || [];
    
    employees.forEach(emp => {
        const role = jobRoles.find(r => r.name === emp.role);
        if (role) {
            role.skills.forEach(skill => {
                if (!emp.skills[skill] || emp.skills[skill] === 'Beginner') {
                    skillGaps[skill] = (skillGaps[skill] || 0) + 1;
                }
            });
        }
    });
    
    const highPriorityGaps = Object.values(skillGaps).filter(count => count >= 3).length;
    document.getElementById('high-priority-gaps').textContent = highPriorityGaps;
}

function loadHighPriorityGaps() {
    const data = getFilteredData();
    const { employees } = data;
    const jobRoles = storage.get('jobRoles') || [];
    
    // Calculate skill gaps
    const skillGaps = {};
    const skillEmployees = {};
    
    employees.forEach(emp => {
        const role = jobRoles.find(r => r.name === emp.role);
        if (role) {
            role.skills.forEach(skill => {
                if (!emp.skills[skill] || emp.skills[skill] === 'Beginner') {
                    skillGaps[skill] = (skillGaps[skill] || 0) + 1;
                    if (!skillEmployees[skill]) {
                        skillEmployees[skill] = [];
                    }
                    skillEmployees[skill].push({ id: emp.id, name: emp.name });
                }
            });
        }
    });
    
    // Filter high priority (3+ employees)
    const highPriority = Object.entries(skillGaps)
        .filter(([skill, count]) => count >= 3)
        .sort((a, b) => b[1] - a[1]);
    
    const container = document.getElementById('high-priority-gaps-list');
    
    if (highPriority.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">✅</div><p>No high priority skill gaps! Great job!</p></div>';
        return;
    }
    
    container.innerHTML = highPriority.map(([skill, count]) => `
        <div class="high-priority-gap-card">
            <div class="gap-card-header">
                <div class="gap-skill-name">${skill}</div>
                <div class="gap-count-badge">${count} employees</div>
            </div>
            <div class="gap-employees">
                <strong>Affected:</strong> ${skillEmployees[skill].map(e => e.name).join(', ')}
            </div>
            <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #e9ecef;">
                <button class="btn btn-primary btn-small" onclick="createTrainingFromDashboard('${skill}', '${JSON.stringify(skillEmployees[skill]).replace(/"/g, '&quot;')}')">
                    📅 Create Training for ${skill}
                </button>
                <button class="btn btn-secondary btn-small" onclick="viewSkillGapDetails('${skill}')">
                    🔍 View Details
                </button>
            </div>
        </div>
    `).join('');
}

// Dashboard navigation functions
function createTrainingFromDashboard(skill, employeesJson) {
    const employees = JSON.parse(employeesJson.replace(/&quot;/g, '"'));
    
    if (confirm(`Create training for "${skill}" skill?\n\n${employees.length} employee(s) need this skill.\n\nThis will take you to Training Planner.`)) {
        sessionStorage.setItem('trainingContext', JSON.stringify({
            targetSkill: skill,
            targetEmployees: employees,
            source: 'dashboard'
        }));
        
        navigateToPage('training-planner');
        showTrainingForm();
        
        setTimeout(() => {
            document.getElementById('training-name').value = `${skill} Training`;
            document.getElementById('training-skills').value = skill;
            showNotification(`💡 Creating training for ${employees.length} employee(s) who need ${skill}`);
        }, 100);
    }
}

function viewSkillGapDetails(skill) {
    if (confirm(`View detailed skill gap analysis for "${skill}"?\n\nThis will take you to Skill Gap Tracking module.`)) {
        navigateToPage('skill-gap');
        showNotification(`📊 Showing skill gaps for: ${skill}`);
    }
}

function loadCompletionBreakdown() {
    const data = getFilteredData();
    const { participants } = data;
    
    const completed = participants.filter(p => p.completionStatus === 'Completed').length;
    const inProgress = participants.filter(p => p.completionStatus === 'In Progress').length;
    const dropped = participants.filter(p => p.completionStatus === 'Dropped').length;
    const total = participants.length || 1;
    
    const container = document.getElementById('completion-breakdown');
    
    if (participants.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📊</div><p>No training data available</p></div>';
        return;
    }
    
    container.innerHTML = `
        <div class="completion-chart-item">
            <div class="completion-chart-header">
                <span class="completion-chart-label">Completed</span>
                <span class="completion-chart-value">${completed} (${((completed/total)*100).toFixed(1)}%)</span>
            </div>
            <div class="completion-chart-bar">
                <div class="completion-chart-fill completed" style="width: ${(completed/total)*100}%">${completed}</div>
            </div>
        </div>
        <div class="completion-chart-item">
            <div class="completion-chart-header">
                <span class="completion-chart-label">In Progress</span>
                <span class="completion-chart-value">${inProgress} (${((inProgress/total)*100).toFixed(1)}%)</span>
            </div>
            <div class="completion-chart-bar">
                <div class="completion-chart-fill in-progress" style="width: ${(inProgress/total)*100}%">${inProgress}</div>
            </div>
        </div>
        <div class="completion-chart-item">
            <div class="completion-chart-header">
                <span class="completion-chart-label">Dropped</span>
                <span class="completion-chart-value">${dropped} (${((dropped/total)*100).toFixed(1)}%)</span>
            </div>
            <div class="completion-chart-bar">
                <div class="completion-chart-fill not-started" style="width: ${(dropped/total)*100}%">${dropped}</div>
            </div>
        </div>
    `;
}

function loadCertificationBreakdown() {
    const data = getFilteredData();
    const { testResults } = data;
    
    const passed = testResults.filter(r => r.status === 'Pass').length;
    const failed = testResults.filter(r => r.status === 'Fail').length;
    const certified = testResults.filter(r => r.certificateIssued).length;
    const total = testResults.length || 1;
    
    const container = document.getElementById('certification-breakdown');
    
    if (testResults.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🏆</div><p>No certification data available</p></div>';
        return;
    }
    
    container.innerHTML = `
        <div class="completion-chart-item">
            <div class="completion-chart-header">
                <span class="completion-chart-label">Passed</span>
                <span class="completion-chart-value">${passed} (${((passed/total)*100).toFixed(1)}%)</span>
            </div>
            <div class="completion-chart-bar">
                <div class="completion-chart-fill completed" style="width: ${(passed/total)*100}%">${passed}</div>
            </div>
        </div>
        <div class="completion-chart-item">
            <div class="completion-chart-header">
                <span class="completion-chart-label">Failed</span>
                <span class="completion-chart-value">${failed} (${((failed/total)*100).toFixed(1)}%)</span>
            </div>
            <div class="completion-chart-bar">
                <div class="completion-chart-fill not-started" style="width: ${(failed/total)*100}%">${failed}</div>
            </div>
        </div>
        <div class="completion-chart-item">
            <div class="completion-chart-header">
                <span class="completion-chart-label">Certified</span>
                <span class="completion-chart-value">${certified} (${((certified/total)*100).toFixed(1)}%)</span>
            </div>
            <div class="completion-chart-bar">
                <div class="completion-chart-fill completed" style="width: ${(certified/total)*100}%">${certified}</div>
            </div>
        </div>
    `;
}

function loadDepartmentAnalysis() {
    const data = getFilteredData();
    const employees = storage.get('employees') || [];
    const participants = storage.get('participants') || [];
    const testResults = storage.get('testResults') || [];
    const impactAssessments = storage.get('impactAssessments') || [];
    
    // Group by department
    const departments = {};
    
    employees.forEach(emp => {
        if (!departments[emp.department]) {
            departments[emp.department] = {
                name: emp.department,
                employees: [],
                trained: new Set(),
                completed: 0,
                certified: 0,
                improvements: []
            };
        }
        departments[emp.department].employees.push(emp.id);
    });
    
    // Calculate metrics per department
    participants.forEach(p => {
        const emp = employees.find(e => e.id === p.employeeId);
        if (emp && departments[emp.department]) {
            departments[emp.department].trained.add(p.employeeId);
            if (p.completionStatus === 'Completed') {
                departments[emp.department].completed++;
            }
        }
    });
    
    testResults.forEach(r => {
        const emp = employees.find(e => e.id === r.employeeId);
        if (emp && departments[emp.department] && r.certificateIssued) {
            departments[emp.department].certified++;
        }
    });
    
    impactAssessments.forEach(a => {
        const emp = employees.find(e => e.id === a.employeeId);
        if (emp && departments[emp.department]) {
            departments[emp.department].improvements.push(a.improvementPercent);
        }
    });
    
    const tbody = document.getElementById('department-analysis-body');
    
    if (Object.keys(departments).length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: #7f8c8d;">No data available</td></tr>';
        return;
    }
    
    tbody.innerHTML = Object.values(departments).map(dept => {
        const empCount = dept.employees.length;
        const trainedCount = dept.trained.size;
        const completionRate = trainedCount > 0 ? (dept.completed / participants.filter(p => dept.employees.includes(p.employeeId)).length) * 100 : 0;
        const avgImprovement = dept.improvements.length > 0 
            ? dept.improvements.reduce((sum, i) => sum + i, 0) / dept.improvements.length 
            : 0;
        
        let status = 'Excellent';
        let statusClass = 'status-excellent';
        if (completionRate < 50) {
            status = 'Critical';
            statusClass = 'status-critical';
        } else if (completionRate < 70) {
            status = 'Needs Improvement';
            statusClass = 'status-needs-improvement';
        } else if (completionRate < 90) {
            status = 'Good';
            statusClass = 'status-good';
        }
        
        return `
            <tr>
                <td><strong>${dept.name}</strong></td>
                <td>${empCount}</td>
                <td>${trainedCount}</td>
                <td>${completionRate.toFixed(1)}%</td>
                <td>${dept.certified}</td>
                <td>${avgImprovement > 0 ? '+' : ''}${avgImprovement.toFixed(1)}%</td>
                <td><span class="status-indicator ${statusClass}"></span>${status}</td>
            </tr>
        `;
    }).join('');
}

function loadSkillCategoryChart() {
    const data = getFilteredData();
    const { employees } = data;
    const jobRoles = storage.get('jobRoles') || [];
    
    // Categorize skills
    const skillCategories = {
        'Technical': ['JavaScript', 'Python', 'SQL', 'Git', 'Django', 'REST API', 'Programming', 'Coding'],
        'Soft Skills': ['Communication', 'Leadership', 'Team Management', 'Negotiation', 'Problem Solving'],
        'Business': ['CRM', 'Product Knowledge', 'Decision Making', 'Strategic Planning'],
        'Other': []
    };
    
    const categoryCounts = {
        'Technical': 0,
        'Soft Skills': 0,
        'Business': 0,
        'Other': 0
    };
    
    // Count skills in each category
    jobRoles.forEach(role => {
        role.skills.forEach(skill => {
            let categorized = false;
            for (const [category, keywords] of Object.entries(skillCategories)) {
                if (category !== 'Other' && keywords.some(kw => skill.toLowerCase().includes(kw.toLowerCase()))) {
                    categoryCounts[category]++;
                    categorized = true;
                    break;
                }
            }
            if (!categorized) {
                categoryCounts['Other']++;
            }
        });
    });
    
    const total = Object.values(categoryCounts).reduce((sum, count) => sum + count, 0) || 1;
    const container = document.getElementById('skill-category-chart');
    
    const icons = {
        'Technical': '💻',
        'Soft Skills': '🤝',
        'Business': '💼',
        'Other': '📋'
    };
    
    container.innerHTML = Object.entries(categoryCounts)
        .filter(([cat, count]) => count > 0)
        .sort((a, b) => b[1] - a[1])
        .map(([category, count]) => `
            <div class="skill-category-item">
                <div class="skill-category-icon">${icons[category]}</div>
                <div class="skill-category-info">
                    <div class="skill-category-name">${category}</div>
                    <div style="display: flex; align-items: center;">
                        <div class="skill-category-bar" style="flex: 1;">
                            <div class="skill-category-fill" style="width: ${(count/total)*100}%"></div>
                        </div>
                        <span class="skill-category-count">${count} skills (${((count/total)*100).toFixed(1)}%)</span>
                    </div>
                </div>
            </div>
        `).join('');
}

function loadRecentActivity() {
    const participants = storage.get('participants') || [];
    const testResults = storage.get('testResults') || [];
    const impactAssessments = storage.get('impactAssessments') || [];
    const trainings = storage.get('trainings') || [];
    
    // Get activities from last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const activities = [];
    
    // Add recent enrollments
    participants.filter(p => new Date(p.enrollmentDate) >= sevenDaysAgo).forEach(p => {
        activities.push({
            type: 'enrollment',
            date: new Date(p.enrollmentDate),
            title: 'Training Enrollment',
            description: `${p.employeeName} enrolled in ${p.trainingName}`
        });
    });
    
    // Add recent completions
    participants.filter(p => p.completionStatus === 'Completed' && new Date(p.lastUpdated) >= sevenDaysAgo).forEach(p => {
        activities.push({
            type: 'completion',
            date: new Date(p.lastUpdated),
            title: 'Training Completed',
            description: `${p.employeeName} completed ${p.trainingName}`
        });
    });
    
    // Add recent certifications
    testResults.filter(r => r.certificateIssued && new Date(r.testDate) >= sevenDaysAgo).forEach(r => {
        activities.push({
            type: 'certification',
            date: new Date(r.testDate),
            title: 'Certificate Issued',
            description: `${r.employeeName} earned ${r.trainingName} certification`
        });
    });
    
    // Add recent impact assessments
    impactAssessments.filter(a => new Date(a.createdDate) >= sevenDaysAgo).forEach(a => {
        activities.push({
            type: 'impact',
            date: new Date(a.createdDate),
            title: 'Impact Assessment',
            description: `${a.employeeName} showed ${a.improvementPercent > 0 ? '+' : ''}${a.improvementPercent.toFixed(1)}% improvement in ${a.trainingName}`
        });
    });
    
    // Sort by date
    activities.sort((a, b) => b.date - a.date);
    
    const container = document.getElementById('recent-activity');
    
    if (activities.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📅</div><p>No recent activity in the last 7 days</p></div>';
        return;
    }
    
    container.innerHTML = '<div class="activity-timeline">' + 
        activities.slice(0, 10).map(activity => {
            const timeAgo = getTimeAgo(activity.date);
            return `
                <div class="activity-timeline-item">
                    <div class="activity-timeline-dot"></div>
                    <div class="activity-timeline-content">
                        <div class="activity-timeline-title">${activity.title}</div>
                        <div class="activity-timeline-desc">${activity.description}</div>
                        <div class="activity-timeline-time">${timeAgo}</div>
                    </div>
                </div>
            `;
        }).join('') +
    '</div>';
}

function getTimeAgo(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffMins > 0) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    return 'Just now';
}

function resetDashboardFilters() {
    document.getElementById('dash-dept-filter').value = 'all';
    document.getElementById('dash-role-filter').value = 'all';
    document.getElementById('dash-skill-filter').value = 'all';
    document.getElementById('dash-date-filter').value = 'all';
    loadDashboard();
    showNotification('🔄 Filters reset');
}

function loadSkillGapsChart() {
    const employees = storage.get('employees') || [];
    const trainings = storage.get('trainings') || [];
    const jobRoles = storage.get('jobRoles') || [];
    
    // Calculate stats
    const totalEmployees = employees.length;
    const totalTrainings = trainings.length;
    const upcomingTrainings = trainings.filter(t => t.status === 'Planned').length;
    
    // Calculate skill gaps
    let totalGaps = 0;
    employees.forEach(emp => {
        const role = jobRoles.find(r => r.name === emp.role);
        if (role) {
            role.skills.forEach(skill => {
                if (!emp.skills[skill] || emp.skills[skill] === 'Beginner') {
                    totalGaps++;
                }
            });
        }
    });
    
    // Update stats
    document.getElementById('total-employees').textContent = totalEmployees;
    document.getElementById('total-trainings').textContent = totalTrainings;
    document.getElementById('total-gaps').textContent = totalGaps;
    document.getElementById('upcoming-trainings').textContent = upcomingTrainings;
    
    // Load skill gaps chart
    loadSkillGapsChart();
    
    // Load upcoming trainings list
    loadUpcomingTrainingsList();
    
    // Load recent activity
    loadRecentActivity();
}

// Skill Gap Tracking Functions
function loadSkillGapPage() {
    loadJobRolesList();
    loadEmployeeSkillsTable();
    loadSkillGapAnalysis();
    populateRoleDropdown();
}

function loadJobRolesList() {
    const jobRoles = storage.get('jobRoles') || [];
    const container = document.getElementById('job-roles-list');
    
    if (jobRoles.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">💼</div><h3>No job roles defined yet</h3><p>Click "Add Job Role" to get started</p></div>';
        return;
    }
    
    container.innerHTML = jobRoles.map(role => `
        <div class="job-role-card">
            <div class="job-role-header">
                <h4>${role.name}</h4>
                <button class="btn btn-danger btn-small" onclick="deleteJobRole(${role.id})">🗑️ Delete</button>
            </div>
            <div class="job-role-dept">📍 ${role.department}</div>
            <div class="skills-tags">
                ${role.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function loadEmployeeSkillsTable() {
    const employees = storage.get('employees') || [];
    const container = document.getElementById('employee-skills-table');
    
    if (employees.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">👥</div><h3>No employees assessed yet</h3><p>Click "Assess Employee Skills" to begin</p></div>';
        return;
    }
    
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Employee Name</th>
                    <th>Job Role</th>
                    <th>Department</th>
                    <th>Skills Count</th>
                    <th>Last Assessment</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${employees.map(emp => `
                    <tr>
                        <td><strong>${emp.name}</strong></td>
                        <td>${emp.role}</td>
                        <td>${emp.department}</td>
                        <td>${Object.keys(emp.skills).length} skills</td>
                        <td>${new Date(emp.assessmentDate).toLocaleDateString('en-IN')}</td>
                        <td>
                            <button class="btn btn-primary btn-small" onclick="viewEmployeeGaps(${emp.id})">📊 View Gaps</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function loadSkillGapAnalysis() {
    const employees = storage.get('employees') || [];
    const jobRoles = storage.get('jobRoles') || [];
    const container = document.getElementById('skill-gap-analysis');
    
    if (employees.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📊</div><p>No gap analysis available yet</p></div>';
        return;
    }
    
    let hasGaps = false;
    const html = employees.map(emp => {
        const role = jobRoles.find(r => r.name === emp.role);
        if (!role) return '';
        
        const missingSkills = role.skills.filter(skill => !emp.skills[skill]);
        const weakSkills = role.skills.filter(skill => emp.skills[skill] === 'Beginner');
        const allGaps = [...new Set([...missingSkills, ...weakSkills])];
        
        if (allGaps.length === 0) return '';
        
        hasGaps = true;
        return `
            <div class="gap-card">
                <div class="gap-header">
                    <h4>${emp.name} - ${emp.role}</h4>
                    <span class="gap-count">${allGaps.length} gaps</span>
                </div>
                <div class="missing-skills">
                    ${allGaps.map(skill => `<span class="missing-skill">${skill}</span>`).join('')}
                </div>
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #e9ecef;">
                    <button class="btn btn-primary btn-small" onclick="createTrainingForSkills('${emp.name}', ${emp.id}, '${allGaps.join(',')}')">
                        📅 Create Training Plan
                    </button>
                    <button class="btn btn-secondary btn-small" onclick="viewRelatedTrainings('${allGaps.join(',')}')">
                        🔍 View Related Trainings
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    if (!hasGaps) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">✅</div><h3>Great news!</h3><p>No skill gaps identified across the organization</p></div>';
    } else {
        container.innerHTML = html;
    }
}

// Cross-module navigation functions
function createTrainingForSkills(employeeName, employeeId, skillsStr) {
    const skills = skillsStr.split(',');
    
    if (confirm(`Create a training plan for ${employeeName} to address these skills:\n${skills.join(', ')}\n\nThis will take you to Training Planner.`)) {
        // Store context for training creation
        sessionStorage.setItem('trainingContext', JSON.stringify({
            targetEmployee: employeeName,
            targetEmployeeId: employeeId,
            targetSkills: skills,
            source: 'skillGap'
        }));
        
        navigateToPage('training-planner');
        showTrainingForm();
        
        // Pre-fill skills
        setTimeout(() => {
            document.getElementById('training-skills').value = skills.join(', ');
            showNotification(`💡 Creating training for: ${skills.join(', ')}`);
        }, 100);
    }
}

function viewRelatedTrainings(skillsStr) {
    const skills = skillsStr.split(',');
    const trainings = storage.get('trainings') || [];
    
    // Find trainings that cover any of these skills
    const related = trainings.filter(t => 
        t.skills && t.skills.some(s => skills.some(skill => 
            s.toLowerCase().includes(skill.toLowerCase()) || 
            skill.toLowerCase().includes(s.toLowerCase())
        ))
    );
    
    if (related.length === 0) {
        alert(`No existing trainings found for skills: ${skills.join(', ')}\n\nConsider creating a new training program.`);
        return;
    }
    
    const message = `Found ${related.length} training(s) that cover these skills:\n\n` +
        related.map(t => `• ${t.name} (${t.status})\n  Skills: ${t.skills.join(', ')}`).join('\n\n') +
        `\n\nGo to Training Planner to view details?`;
    
    if (confirm(message)) {
        navigateToPage('training-planner');
    }
}

function viewEmployeeGaps(empId) {
    const employees = storage.get('employees') || [];
    const jobRoles = storage.get('jobRoles') || [];
    const emp = employees.find(e => e.id === empId);
    
    if (!emp) return;
    
    const role = jobRoles.find(r => r.name === emp.role);
    if (!role) {
        alert('Job role not found');
        return;
    }
    
    const missingSkills = role.skills.filter(skill => !emp.skills[skill]);
    const weakSkills = role.skills.filter(skill => emp.skills[skill] === 'Beginner');
    
    let message = `Skill Gap Report for ${emp.name}\n\n`;
    message += `Role: ${emp.role}\n`;
    message += `Department: ${emp.department}\n\n`;
    
    if (missingSkills.length > 0) {
        message += `Missing Skills (${missingSkills.length}):\n`;
        message += missingSkills.map(s => `• ${s}`).join('\n');
        message += '\n\n';
    }
    
    if (weakSkills.length > 0) {
        message += `Needs Improvement (${weakSkills.length}):\n`;
        message += weakSkills.map(s => `• ${s} (Currently: Beginner)`).join('\n');
    }
    
    if (missingSkills.length === 0 && weakSkills.length === 0) {
        message += '✅ No skill gaps identified!\nThis employee meets all role requirements.';
    }
    
    alert(message);
}

// Modal Functions
function showJobRoleForm() {
    document.getElementById('job-role-form').reset();
    document.getElementById('job-role-modal').style.display = 'block';
}

function showEmployeeSkillForm() {
    document.getElementById('employee-skill-form').reset();
    document.getElementById('skills-assessment-container').innerHTML = '';
    populateRoleDropdown();
    document.getElementById('employee-skill-modal').style.display = 'block';
}

function showTrainingForm() {
    document.getElementById('training-form').reset();
    document.getElementById('training-modal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Job Role Functions
function saveJobRole(event) {
    event.preventDefault();
    
    const name = document.getElementById('role-name').value;
    const department = document.getElementById('role-department').value;
    const skillsInput = document.getElementById('role-skills').value;
    const skills = skillsInput.split(',').map(s => s.trim()).filter(s => s);
    
    const jobRoles = storage.get('jobRoles') || [];
    const nextId = storage.get('nextId');
    
    jobRoles.push({
        id: nextId.jobRole,
        name,
        department,
        skills
    });
    
    nextId.jobRole++;
    storage.set('jobRoles', jobRoles);
    storage.set('nextId', nextId);
    
    closeModal('job-role-modal');
    loadSkillGapPage();
    
    showNotification('✅ Job role added successfully!');
}

function deleteJobRole(roleId) {
    if (!confirm('Are you sure you want to delete this job role?')) return;
    
    const jobRoles = storage.get('jobRoles') || [];
    const filtered = jobRoles.filter(r => r.id !== roleId);
    storage.set('jobRoles', filtered);
    
    loadSkillGapPage();
    showNotification('🗑️ Job role deleted');
}

function populateRoleDropdown() {
    const jobRoles = storage.get('jobRoles') || [];
    const select = document.getElementById('emp-role');
    
    select.innerHTML = '<option value="">Select Role</option>' +
        jobRoles.map(role => `<option value="${role.name}">${role.name}</option>`).join('');
}

function loadRoleSkills() {
    const roleName = document.getElementById('emp-role').value;
    const jobRoles = storage.get('jobRoles') || [];
    const role = jobRoles.find(r => r.name === roleName);
    
    if (!role) {
        document.getElementById('skills-assessment-container').innerHTML = '';
        document.getElementById('emp-department').value = '';
        return;
    }
    
    document.getElementById('emp-department').value = role.department;
    
    const container = document.getElementById('skills-assessment-container');
    container.innerHTML = '<h4 style="margin: 20px 0 15px 0; color: #2c3e50;">Rate Skills:</h4>' +
        role.skills.map(skill => `
            <div class="skill-assessment-item">
                <label>${skill}</label>
                <select id="skill-${skill.replace(/\s+/g, '-')}" required>
                    <option value="">Select Proficiency</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Expert">Expert</option>
                </select>
            </div>
        `).join('');
}

function saveEmployeeSkills(event) {
    event.preventDefault();
    
    const name = document.getElementById('emp-name').value;
    const role = document.getElementById('emp-role').value;
    const department = document.getElementById('emp-department').value;
    
    const jobRoles = storage.get('jobRoles') || [];
    const selectedRole = jobRoles.find(r => r.name === role);
    
    if (!selectedRole) {
        alert('Please select a valid role');
        return;
    }
    
    const skills = {};
    selectedRole.skills.forEach(skill => {
        const selectId = `skill-${skill.replace(/\s+/g, '-')}`;
        const value = document.getElementById(selectId).value;
        if (value) {
            skills[skill] = value;
        }
    });
    
    const employees = storage.get('employees') || [];
    const nextId = storage.get('nextId');
    
    employees.push({
        id: nextId.employee,
        name,
        role,
        department,
        skills,
        assessmentDate: new Date().toISOString().split('T')[0]
    });
    
    nextId.employee++;
    storage.set('employees', employees);
    storage.set('nextId', nextId);
    
    closeModal('employee-skill-modal');
    loadSkillGapPage();
    
    showNotification('✅ Employee skills assessed successfully!');
}

// Training Planner Functions
function loadTrainingPlannerPage() {
    loadTrainingsList();
}

function loadTrainingsList() {
    const trainings = storage.get('trainings') || [];
    const filter = document.getElementById('training-status-filter').value;
    
    const filtered = filter === 'all' ? trainings : trainings.filter(t => t.status === filter);
    
    const container = document.getElementById('trainings-list');
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📚</div><h3>No trainings found</h3><p>Click "Create New Training" to add one</p></div>';
        return;
    }
    
    // Get related data
    const participants = storage.get('participants') || [];
    const assessments = storage.get('assessments') || [];
    const impactAssessments = storage.get('impactAssessments') || [];
    
    container.innerHTML = filtered.map(training => {
        const trainingParticipants = participants.filter(p => p.trainingId === training.id);
        const completedCount = trainingParticipants.filter(p => p.completionStatus === 'Completed').length;
        const trainingAssessments = assessments.filter(a => a.trainingId === training.id);
        const trainingImpacts = impactAssessments.filter(i => i.trainingId === training.id);
        
        return `
            <div class="training-card">
                <div class="training-header">
                    <div>
                        <div class="training-title">${training.name}</div>
                        <p style="color: #7f8c8d; margin-top: 5px;">${training.description}</p>
                    </div>
                    <span class="status-badge status-${training.status.toLowerCase()}">${training.status}</span>
                </div>
                <div class="training-info">
                    <div class="info-item">
                        <strong>Category</strong>
                        ${training.category}
                    </div>
                    <div class="info-item">
                        <strong>Dates</strong>
                        ${new Date(training.startDate).toLocaleDateString('en-IN')} - ${new Date(training.endDate).toLocaleDateString('en-IN')}
                    </div>
                    <div class="info-item">
                        <strong>Trainer</strong>
                        ${training.trainer} (${training.trainerType})
                    </div>
                    <div class="info-item">
                        <strong>Participants</strong>
                        ${completedCount}/${trainingParticipants.length} completed
                    </div>
                </div>
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #e9ecef;">
                    <strong style="color: #2c3e50; font-size: 14px;">Target Skills:</strong>
                    <div class="skills-tags" style="margin-top: 8px;">
                        ${training.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #e9ecef; display: flex; gap: 10px; flex-wrap: wrap;">
                    ${training.status !== 'Completed' ? `
                        <button class="btn btn-primary btn-small" onclick="goToExecution(${training.id})">
                            ▶️ Manage Execution
                        </button>
                    ` : ''}
                    ${trainingAssessments.length > 0 ? `
                        <button class="btn btn-secondary btn-small" onclick="goToCertification(${training.id})">
                            🏆 View Certifications (${trainingAssessments.length})
                        </button>
                    ` : `
                        <button class="btn btn-secondary btn-small" onclick="createAssessmentForTraining(${training.id})">
                            📝 Create Assessment
                        </button>
                    `}
                    ${completedCount > 0 && trainingImpacts.length === 0 ? `
                        <button class="btn btn-secondary btn-small" onclick="assessImpactForTraining(${training.id})">
                            📈 Assess Impact
                        </button>
                    ` : ''}
                    ${trainingImpacts.length > 0 ? `
                        <button class="btn btn-secondary btn-small" onclick="viewImpactResults(${training.id})">
                            📊 View Impact (${trainingImpacts.length})
                        </button>
                    ` : ''}
                    <button class="btn btn-danger btn-small" onclick="deleteTraining(${training.id})">🗑️ Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

// Navigation functions from Training Planner
function goToExecution(trainingId) {
    sessionStorage.setItem('navigationContext', JSON.stringify({
        targetTraining: trainingId,
        source: 'trainingPlanner'
    }));
    navigateToPage('training-execution');
    
    setTimeout(() => {
        // Auto-open the training management
        const trainings = storage.get('trainings') || [];
        const training = trainings.find(t => t.id === trainingId);
        if (training) {
            openParticipantManagement(trainingId);
        }
    }, 300);
}

function goToCertification(trainingId) {
    sessionStorage.setItem('navigationContext', JSON.stringify({
        targetTraining: trainingId,
        source: 'trainingPlanner'
    }));
    navigateToPage('certification');
}

function createAssessmentForTraining(trainingId) {
    const trainings = storage.get('trainings') || [];
    const training = trainings.find(t => t.id === trainingId);
    
    if (!training) return;
    
    if (confirm(`Create an assessment for "${training.name}"?\n\nThis will take you to the Certification module.`)) {
        sessionStorage.setItem('assessmentContext', JSON.stringify({
            trainingId: training.id,
            trainingName: training.name,
            source: 'trainingPlanner'
        }));
        
        navigateToPage('certification');
        showCreateAssessmentForm();
        
        setTimeout(() => {
            document.getElementById('assessment-training').value = trainingId;
            document.getElementById('assessment-name').value = `${training.name} Assessment`;
        }, 100);
    }
}

function assessImpactForTraining(trainingId) {
    const trainings = storage.get('trainings') || [];
    const participants = storage.get('participants') || [];
    const training = trainings.find(t => t.id === trainingId);
    
    if (!training) return;
    
    const completed = participants.filter(p => 
        p.trainingId === trainingId && p.completionStatus === 'Completed'
    );
    
    if (completed.length === 0) {
        alert('No employees have completed this training yet.');
        return;
    }
    
    if (confirm(`Assess impact for "${training.name}"?\n\n${completed.length} employee(s) completed this training.\n\nThis will take you to Impact Tracking.`)) {
        sessionStorage.setItem('impactContext', JSON.stringify({
            trainingId: training.id,
            trainingName: training.name,
            completedEmployees: completed,
            source: 'trainingPlanner'
        }));
        
        navigateToPage('impact-tracking');
    }
}

function viewImpactResults(trainingId) {
    sessionStorage.setItem('navigationContext', JSON.stringify({
        targetTraining: trainingId,
        source: 'trainingPlanner'
    }));
    
    navigateToPage('impact-tracking');
    
    setTimeout(() => {
        document.getElementById('impact-training-filter').value = trainingId;
        filterImpactReports();
    }, 100);
}

function filterTrainings() {
    loadTrainingsList();
}

function saveTraining(event) {
    event.preventDefault();
    
    const name = document.getElementById('training-name').value;
    const description = document.getElementById('training-desc').value;
    const category = document.getElementById('training-category').value;
    const status = document.getElementById('training-status').value;
    const startDate = document.getElementById('training-start').value;
    const endDate = document.getElementById('training-end').value;
    const trainer = document.getElementById('training-trainer').value;
    const trainerType = document.getElementById('training-trainer-type').value;
    const skillsInput = document.getElementById('training-skills').value;
    const skills = skillsInput.split(',').map(s => s.trim()).filter(s => s);
    const maxParticipants = parseInt(document.getElementById('training-participants').value) || 20;
    
    const trainings = storage.get('trainings') || [];
    const nextId = storage.get('nextId');
    
    trainings.push({
        id: nextId.training,
        name,
        description,
        category,
        status,
        startDate,
        endDate,
        trainer,
        trainerType,
        skills,
        maxParticipants
    });
    
    nextId.training++;
    storage.set('trainings', trainings);
    storage.set('nextId', nextId);
    
    closeModal('training-modal');
    loadTrainingPlannerPage();
    
    showNotification('✅ Training created successfully!');
}

function deleteTraining(trainingId) {
    if (!confirm('Are you sure you want to delete this training?')) return;
    
    const trainings = storage.get('trainings') || [];
    const filtered = trainings.filter(t => t.id !== trainingId);
    storage.set('trainings', filtered);
    
    loadTrainingPlannerPage();
    showNotification('🗑️ Training deleted');
}

// ============================================
// TRAINING EXECUTION MODULE
// ============================================

function loadTrainingExecutionPage() {
    populateTrainingDropdowns();
    populateEmployeeDropdowns();
    filterExecutionTrainings();
}

function filterExecutionTrainings() {
    const trainings = storage.get('trainings') || [];
    const filter = document.getElementById('execution-status-filter').value;
    
    let filtered;
    if (filter === 'active') {
        filtered = trainings.filter(t => t.status === 'Planned' || t.status === 'Ongoing');
    } else if (filter === 'all') {
        filtered = trainings;
    } else {
        filtered = trainings.filter(t => t.status === filter);
    }
    
    const container = document.getElementById('execution-trainings-list');
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📚</div><h3>No trainings found</h3><p>Adjust filters or create a new training</p></div>';
        return;
    }
    
    container.innerHTML = filtered.map(training => {
        const participants = storage.get('participants') || [];
        const trainingParticipants = participants.filter(p => p.trainingId === training.id);
        const completedCount = trainingParticipants.filter(p => p.completionStatus === 'Completed').length;
        const presentCount = trainingParticipants.filter(p => p.attendance === 'Present').length;
        
        const sessionNotes = storage.get('sessionNotes') || [];
        const trainingSessions = sessionNotes.filter(s => s.trainingId === training.id);
        
        return `
            <div class="execution-training-card" onclick="openParticipantManagement(${training.id})">
                <div class="execution-header">
                    <div>
                        <div class="execution-training-name">${training.name}</div>
                        <p style="color: #7f8c8d; margin-top: 5px; font-size: 14px;">${training.description}</p>
                    </div>
                    <span class="status-badge status-${training.status.toLowerCase()}">${training.status}</span>
                </div>
                <div class="execution-stats">
                    <div class="execution-stat">
                        <strong>${trainingParticipants.length}</strong> 
                        <span class="participant-stats-badge stats-badge-enrolled">Enrolled</span>
                    </div>
                    <div class="execution-stat">
                        <strong>${completedCount}/${trainingParticipants.length}</strong> 
                        <span class="participant-stats-badge stats-badge-completed">Completed</span>
                    </div>
                    <div class="execution-stat">
                        <strong>${presentCount}/${trainingParticipants.length}</strong> 
                        <span class="participant-stats-badge stats-badge-attendance">Present</span>
                    </div>
                    <div class="execution-stat">
                        <strong>${trainingSessions.length}</strong> Sessions Recorded
                    </div>
                </div>
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #e9ecef;">
                    <p style="font-size: 13px; color: #7f8c8d;">
                        <strong>Trainer:</strong> ${training.trainer} (${training.trainerType}) • 
                        <strong>Dates:</strong> ${new Date(training.startDate).toLocaleDateString('en-IN')} - ${new Date(training.endDate).toLocaleDateString('en-IN')}
                    </p>
                </div>
            </div>
        `;
    }).join('');
}

function refreshExecutionView() {
    filterExecutionTrainings();
    showNotification('🔄 View refreshed');
}

function showEnrollParticipantForm() {
    document.getElementById('enroll-participant-form').reset();
    document.getElementById('training-details-summary').style.display = 'none';
    
    // Set today's date as default
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('enroll-date').value = today;
    
    document.getElementById('enroll-participant-modal').style.display = 'block';
}

function loadTrainingDetails() {
    const trainingId = parseInt(document.getElementById('enroll-training').value);
    if (!trainingId) {
        document.getElementById('training-details-summary').style.display = 'none';
        return;
    }
    
    const trainings = storage.get('trainings') || [];
    const training = trainings.find(t => t.id === trainingId);
    
    if (!training) return;
    
    document.getElementById('training-trainer-name').textContent = `${training.trainer} (${training.trainerType})`;
    document.getElementById('training-dates').textContent = `${new Date(training.startDate).toLocaleDateString('en-IN')} - ${new Date(training.endDate).toLocaleDateString('en-IN')}`;
    document.getElementById('training-status-badge').textContent = training.status;
    document.getElementById('training-status-badge').className = `status-badge status-${training.status.toLowerCase()}`;
    document.getElementById('training-details-summary').style.display = 'block';
}

function saveParticipantEnrollment(event) {
    event.preventDefault();
    
    const trainingId = parseInt(document.getElementById('enroll-training').value);
    const employeeId = parseInt(document.getElementById('enroll-employee').value);
    const enrollmentDate = document.getElementById('enroll-date').value;
    
    const trainings = storage.get('trainings') || [];
    const employees = storage.get('employees') || [];
    const participants = storage.get('participants') || [];
    const nextId = storage.get('nextId');
    
    const training = trainings.find(t => t.id === trainingId);
    const employee = employees.find(e => e.id === employeeId);
    
    if (!training || !employee) {
        alert('Invalid training or employee selection');
        return;
    }
    
    // Check if already enrolled
    const existing = participants.find(p => p.trainingId === trainingId && p.employeeId === employeeId);
    if (existing) {
        alert('This employee is already enrolled in this training!');
        return;
    }
    
    participants.push({
        id: nextId.participant,
        trainingId: trainingId,
        trainingName: training.name,
        employeeId: employeeId,
        employeeName: employee.name,
        enrollmentDate: enrollmentDate,
        attendance: 'Not Marked',
        completionStatus: 'In Progress',
        notes: '',
        lastUpdated: new Date().toISOString().split('T')[0]
    });
    
    nextId.participant++;
    storage.set('participants', participants);
    storage.set('nextId', nextId);
    
    closeModal('enroll-participant-modal');
    filterExecutionTrainings();
    showNotification('✅ Participant enrolled successfully!');
}

function openParticipantManagement(trainingId) {
    const trainings = storage.get('trainings') || [];
    const training = trainings.find(t => t.id === trainingId);
    
    if (!training) return;
    
    document.getElementById('manage-training-id').value = trainingId;
    document.getElementById('manage-training-name').textContent = training.name;
    document.getElementById('manage-trainer').textContent = `${training.trainer} (${training.trainerType})`;
    document.getElementById('manage-status').textContent = training.status;
    document.getElementById('manage-status').className = `status-badge status-${training.status.toLowerCase()}`;
    
    loadParticipantsList(trainingId);
    loadSessionNotesList(trainingId);
    
    document.getElementById('manage-participant-modal').style.display = 'block';
}

function loadParticipantsList(trainingId) {
    const participants = storage.get('participants') || [];
    const trainingParticipants = participants.filter(p => p.trainingId === trainingId);
    
    const container = document.getElementById('participants-attendance-list');
    
    if (trainingParticipants.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">👥</div>
                <h3>No participants enrolled yet</h3>
                <p>Click "Enroll Participant" to add participants to this training</p>
            </div>
        `;
        return;
    }
    
    const completedCount = trainingParticipants.filter(p => p.completionStatus === 'Completed').length;
    
    container.innerHTML = `
        <h4 style="color: #2c3e50; margin-bottom: 15px;">Participants (${trainingParticipants.length})</h4>
        ${trainingParticipants.map(participant => `
            <div class="participant-item" data-participant-id="${participant.id}">
                <div class="participant-header">
                    <span class="participant-name">${participant.employeeName}</span>
                    <span style="font-size: 12px; color: #7f8c8d;">Enrolled: ${new Date(participant.enrollmentDate).toLocaleDateString('en-IN')}</span>
                </div>
                <div class="participant-controls">
                    <div class="participant-control-group">
                        <label>Attendance</label>
                        <select class="attendance-select ${participant.attendance.toLowerCase().replace(' ', '-')}" 
                                data-participant-id="${participant.id}" 
                                onchange="updateAttendanceClass(this)">
                            <option value="Not Marked" ${participant.attendance === 'Not Marked' ? 'selected' : ''}>Not Marked</option>
                            <option value="Present" ${participant.attendance === 'Present' ? 'selected' : ''}>Present</option>
                            <option value="Absent" ${participant.attendance === 'Absent' ? 'selected' : ''}>Absent</option>
                        </select>
                    </div>
                    <div class="participant-control-group">
                        <label>Completion Status</label>
                        <select class="completion-select ${participant.completionStatus.toLowerCase().replace(' ', '-')}" 
                                data-participant-id="${participant.id}"
                                onchange="updateCompletionClass(this)">
                            <option value="In Progress" ${participant.completionStatus === 'In Progress' ? 'selected' : ''}>In Progress</option>
                            <option value="Completed" ${participant.completionStatus === 'Completed' ? 'selected' : ''}>Completed</option>
                            <option value="Dropped" ${participant.completionStatus === 'Dropped' ? 'selected' : ''}>Dropped</option>
                        </select>
                    </div>
                </div>
                <div style="margin-top: 10px;">
                    <label style="font-size: 12px; color: #7f8c8d; font-weight: 600;">Notes:</label>
                    <textarea class="participant-notes" data-participant-id="${participant.id}" 
                              style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 13px; margin-top: 5px;" 
                              rows="2" placeholder="Add any notes about this participant...">${participant.notes || ''}</textarea>
                </div>
            </div>
        `).join('')}
        
        <div style="margin-top: 25px; padding-top: 20px; border-top: 2px solid #e9ecef;">
            ${loadSessionNotesList(trainingId)}
        </div>
        
        ${completedCount > 0 ? `
            <div style="margin-top: 25px; padding: 20px; background: #e8f5e9; border-radius: 8px; border-left: 4px solid #28a745;">
                <h4 style="color: #2c3e50; margin-bottom: 10px;">✅ ${completedCount} participant(s) completed this training</h4>
                <p style="color: #555; font-size: 14px; margin-bottom: 15px;">Ready for next steps:</p>
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <button class="btn btn-primary btn-small" onclick="createCertificationFromExecution(${trainingId})">
                        🏆 Create Assessment & Certify
                    </button>
                    <button class="btn btn-secondary btn-small" onclick="assessImpactFromExecution(${trainingId})">
                        📈 Assess Training Impact
                    </button>
                </div>
            </div>
        ` : ''}
    `;
}

// Navigation from Execution to other modules
function createCertificationFromExecution(trainingId) {
    const trainings = storage.get('trainings') || [];
    const training = trainings.find(t => t.id === trainingId);
    
    if (!training) return;
    
    if (confirm(`Create assessment for "${training.name}"?\n\nParticipants who completed this training can then take the test and get certified.`)) {
        closeModal('manage-participant-modal');
        
        sessionStorage.setItem('assessmentContext', JSON.stringify({
            trainingId: training.id,
            trainingName: training.name,
            source: 'execution'
        }));
        
        navigateToPage('certification');
        showCreateAssessmentForm();
        
        setTimeout(() => {
            document.getElementById('assessment-training').value = trainingId;
            document.getElementById('assessment-name').value = `${training.name} Certification`;
        }, 100);
    }
}

function assessImpactFromExecution(trainingId) {
    const trainings = storage.get('trainings') || [];
    const participants = storage.get('participants') || [];
    const training = trainings.find(t => t.id === trainingId);
    
    if (!training) return;
    
    const completed = participants.filter(p => 
        p.trainingId === trainingId && p.completionStatus === 'Completed'
    );
    
    if (confirm(`Assess impact for "${training.name}"?\n\n${completed.length} employee(s) ready for impact assessment.\n\nBest done 30+ days after training completion.`)) {
        closeModal('manage-participant-modal');
        
        sessionStorage.setItem('impactContext', JSON.stringify({
            trainingId: training.id,
            trainingName: training.name,
            completedEmployees: completed,
            source: 'execution'
        }));
        
        navigateToPage('impact-tracking');
        showImpactAssessmentForm();
    }
}

function loadSessionNotesList(trainingId) {
    const sessionNotes = storage.get('sessionNotes') || [];
    const trainingSessions = sessionNotes.filter(s => s.trainingId === trainingId);
    
    if (trainingSessions.length === 0) {
        return `
            <h4 style="color: #2c3e50; margin-bottom: 15px;">Session Notes (0)</h4>
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <p>No session notes added yet</p>
            </div>
        `;
    }
    
    return `
        <h4 style="color: #2c3e50; margin-bottom: 15px;">Session Notes (${trainingSessions.length})</h4>
        ${trainingSessions.sort((a, b) => new Date(b.sessionDate) - new Date(a.sessionDate)).map(session => `
            <div class="session-note-card">
                <div class="session-note-header">
                    <span class="session-note-title">📅 ${session.sessionTitle}</span>
                    <span class="session-note-date">${new Date(session.sessionDate).toLocaleDateString('en-IN')}</span>
                </div>
                <div class="session-note-content">${session.notes}</div>
                ${session.recordingLink ? `<a href="${session.recordingLink}" target="_blank" class="recording-link">🎥 View Recording</a>` : ''}
            </div>
        `).join('')}
    `;
}

function updateAttendanceClass(select) {
    const value = select.value.toLowerCase().replace(' ', '-');
    select.className = `attendance-select ${value}`;
}

function updateCompletionClass(select) {
    const value = select.value.toLowerCase().replace(' ', '-');
    select.className = `completion-select ${value}`;
}

function markAllPresent() {
    document.querySelectorAll('.attendance-select').forEach(select => {
        select.value = 'Present';
        updateAttendanceClass(select);
    });
    showNotification('✅ All marked as present');
}

function markAllAbsent() {
    if (!confirm('Are you sure you want to mark all participants as absent?')) return;
    
    document.querySelectorAll('.attendance-select').forEach(select => {
        select.value = 'Absent';
        updateAttendanceClass(select);
    });
    showNotification('❌ All marked as absent');
}

function saveAllAttendance() {
    const participants = storage.get('participants') || [];
    
    // Get all attendance selects
    document.querySelectorAll('.attendance-select').forEach(select => {
        const participantId = parseInt(select.getAttribute('data-participant-id'));
        const attendance = select.value;
        
        const participant = participants.find(p => p.id === participantId);
        if (participant) {
            participant.attendance = attendance;
            participant.lastUpdated = new Date().toISOString().split('T')[0];
        }
    });
    
    // Get all completion selects
    document.querySelectorAll('.completion-select').forEach(select => {
        const participantId = parseInt(select.getAttribute('data-participant-id'));
        const completionStatus = select.value;
        
        const participant = participants.find(p => p.id === participantId);
        if (participant) {
            participant.completionStatus = completionStatus;
        }
    });
    
    // Get all notes textareas
    document.querySelectorAll('.participant-notes').forEach(textarea => {
        const participantId = parseInt(textarea.getAttribute('data-participant-id'));
        const notes = textarea.value;
        
        const participant = participants.find(p => p.id === participantId);
        if (participant) {
            participant.notes = notes;
        }
    });
    
    storage.set('participants', participants);
    filterExecutionTrainings();
    showNotification('💾 All changes saved successfully!');
}

function showAddSessionNotesForm() {
    const trainingId = document.getElementById('manage-training-id').value;
    document.getElementById('notes-training-id').value = trainingId;
    document.getElementById('session-notes-form').reset();
    document.getElementById('notes-training-id').value = trainingId;
    
    // Set today's date as default
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('session-date').value = today;
    
    document.getElementById('session-notes-modal').style.display = 'block';
}

function saveSessionNotes(event) {
    event.preventDefault();
    
    const trainingId = parseInt(document.getElementById('notes-training-id').value);
    const sessionDate = document.getElementById('session-date').value;
    const sessionTitle = document.getElementById('session-title').value;
    const notes = document.getElementById('session-notes').value;
    const recordingLink = document.getElementById('session-recording').value;
    
    const trainings = storage.get('trainings') || [];
    const training = trainings.find(t => t.id === trainingId);
    
    if (!training) {
        alert('Training not found');
        return;
    }
    
    const sessionNotes = storage.get('sessionNotes') || [];
    const nextId = storage.get('nextId');
    
    sessionNotes.push({
        id: nextId.sessionNote,
        trainingId: trainingId,
        trainingName: training.name,
        sessionDate: sessionDate,
        sessionTitle: sessionTitle,
        notes: notes,
        recordingLink: recordingLink,
        createdDate: new Date().toISOString().split('T')[0]
    });
    
    nextId.sessionNote++;
    storage.set('sessionNotes', sessionNotes);
    storage.set('nextId', nextId);
    
    closeModal('session-notes-modal');
    
    // Reload participant list to show updated session notes
    loadParticipantsList(trainingId);
    
    showNotification('📝 Session notes added successfully!');
}

function populateTrainingDropdowns() {
    const trainings = storage.get('trainings') || [];
    const activeTrainings = trainings.filter(t => t.status === 'Planned' || t.status === 'Ongoing');
    
    // For enroll participant modal
    const enrollSelect = document.getElementById('enroll-training');
    if (enrollSelect) {
        enrollSelect.innerHTML = '<option value="">Select Training</option>' +
            activeTrainings.map(t => `<option value="${t.id}">${t.name} (${t.status})</option>`).join('');
    }
}

function populateEmployeeDropdowns() {
    const employees = storage.get('employees') || [];
    
    // For enroll participant modal
    const enrollSelect = document.getElementById('enroll-employee');
    if (enrollSelect) {
        enrollSelect.innerHTML = '<option value="">Select Employee</option>' +
            employees.map(e => `<option value="${e.id}">${e.name} - ${e.role}</option>`).join('');
    }
}

// ============================================
// CERTIFICATION MODULE
// ============================================

function loadCertificationPage() {
    populateAssessmentDropdowns();
    updateCertificationStats();
    filterAssessments();
    filterCertificates();
}

function updateCertificationStats() {
    const assessments = storage.get('assessments') || [];
    const testResults = storage.get('testResults') || [];
    const certificates = storage.get('certificates') || [];
    
    const passed = testResults.filter(r => r.status === 'Pass').length;
    const failed = testResults.filter(r => r.status === 'Fail').length;
    const certified = testResults.filter(r => r.certificateIssued).length;
    
    document.getElementById('total-assessments-count').textContent = assessments.length;
    document.getElementById('total-passed').textContent = passed;
    document.getElementById('total-failed').textContent = failed;
    document.getElementById('certificates-issued').textContent = certified;
}

function showCreateAssessmentForm() {
    document.getElementById('assessment-form').reset();
    populateAssessmentDropdowns();
    document.getElementById('assessment-modal').style.display = 'block';
}

function populateAssessmentDropdowns() {
    const trainings = storage.get('trainings') || [];
    const employees = storage.get('employees') || [];
    
    // For creating assessments
    const assessmentTrainingSelect = document.getElementById('assessment-training');
    if (assessmentTrainingSelect) {
        assessmentTrainingSelect.innerHTML = '<option value="">Select Training</option>' +
            trainings.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
    }
    
    // For recording test results
    const resultEmployeeSelect = document.getElementById('result-employee');
    if (resultEmployeeSelect) {
        resultEmployeeSelect.innerHTML = '<option value="">Select Employee</option>' +
            employees.map(e => `<option value="${e.id}">${e.name} - ${e.role}</option>`).join('');
    }
    
    // For external certificates
    const extCertEmployeeSelect = document.getElementById('ext-cert-employee');
    if (extCertEmployeeSelect) {
        extCertEmployeeSelect.innerHTML = '<option value="">Select Employee</option>' +
            employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('');
    }
    
    // For assessment filter
    const assessmentFilterSelect = document.getElementById('assessment-filter');
    if (assessmentFilterSelect) {
        assessmentFilterSelect.innerHTML = '<option value="all">All Trainings</option>' +
            trainings.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
    }
    
    // For result assessment dropdown
    const resultAssessmentSelect = document.getElementById('result-assessment');
    if (resultAssessmentSelect) {
        const assessments = storage.get('assessments') || [];
        resultAssessmentSelect.innerHTML = '<option value="">Select Assessment</option>' +
            assessments.map(a => `<option value="${a.id}">${a.name} - ${a.trainingName} (${a.level})</option>`).join('');
    }
}

function saveAssessment(event) {
    event.preventDefault();
    
    const trainingId = parseInt(document.getElementById('assessment-training').value);
    const name = document.getElementById('assessment-name').value;
    const level = document.getElementById('assessment-level').value;
    const passingScore = parseInt(document.getElementById('assessment-passing').value);
    const totalMarks = parseInt(document.getElementById('assessment-total').value);
    const description = document.getElementById('assessment-description').value;
    
    const trainings = storage.get('trainings') || [];
    const training = trainings.find(t => t.id === trainingId);
    
    if (!training) {
        alert('Training not found');
        return;
    }
    
    const assessments = storage.get('assessments') || [];
    const nextId = storage.get('nextId');
    
    assessments.push({
        id: nextId.assessment,
        trainingId: trainingId,
        trainingName: training.name,
        name: name,
        level: level,
        passingScore: passingScore,
        totalMarks: totalMarks,
        description: description,
        createdDate: new Date().toISOString().split('T')[0]
    });
    
    nextId.assessment++;
    storage.set('assessments', assessments);
    storage.set('nextId', nextId);
    
    closeModal('assessment-modal');
    loadCertificationPage();
    showNotification('📝 Assessment created successfully!');
}

function filterAssessments() {
    const assessments = storage.get('assessments') || [];
    const trainingFilter = document.getElementById('assessment-filter').value;
    const levelFilter = document.getElementById('level-filter').value;
    
    let filtered = assessments;
    
    if (trainingFilter !== 'all') {
        filtered = filtered.filter(a => a.trainingId === parseInt(trainingFilter));
    }
    
    if (levelFilter !== 'all') {
        filtered = filtered.filter(a => a.level === levelFilter);
    }
    
    const container = document.getElementById('assessments-list');
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📝</div><h3>No assessments found</h3><p>Create an assessment to get started</p></div>';
        return;
    }
    
    // Get test results for stats
    const testResults = storage.get('testResults') || [];
    
    container.innerHTML = filtered.map(assessment => {
        const results = testResults.filter(r => r.assessmentId === assessment.id);
        const passed = results.filter(r => r.status === 'Pass').length;
        const failed = results.filter(r => r.status === 'Fail').length;
        
        return `
            <div class="assessment-card">
                <div class="assessment-header">
                    <div>
                        <div class="assessment-title">
                            ${assessment.name}
                            <span class="level-badge level-${assessment.level.split(' ')[1]}">${assessment.level}</span>
                        </div>
                        <div class="assessment-meta">
                            📚 ${assessment.trainingName} • 
                            ✅ Pass: ${assessment.passingScore}% • 
                            📊 Total: ${assessment.totalMarks} marks
                        </div>
                        ${assessment.description ? `<p style="color: #7f8c8d; font-size: 13px; margin-top: 8px;">${assessment.description}</p>` : ''}
                    </div>
                </div>
                <div class="assessment-stats">
                    <div class="assessment-stat">
                        <strong>${results.length}</strong>
                        Total Tests
                    </div>
                    <div class="assessment-stat">
                        <strong>${passed}</strong>
                        Passed
                    </div>
                    <div class="assessment-stat">
                        <strong>${failed}</strong>
                        Failed
                    </div>
                    <div class="assessment-stat">
                        <strong>${results.length > 0 ? Math.round((passed / results.length) * 100) : 0}%</strong>
                        Pass Rate
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function showRecordScoreForm() {
    document.getElementById('test-result-form').reset();
    document.getElementById('assessment-info-summary').style.display = 'none';
    document.getElementById('result-status-preview').style.display = 'none';
    populateAssessmentDropdowns();
    
    // Set today as default
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('result-date').value = today;
    
    document.getElementById('test-result-modal').style.display = 'block';
}

function loadAssessmentInfo() {
    const assessmentId = parseInt(document.getElementById('result-assessment').value);
    
    if (!assessmentId) {
        document.getElementById('assessment-info-summary').style.display = 'none';
        return;
    }
    
    const assessments = storage.get('assessments') || [];
    const assessment = assessments.find(a => a.id === assessmentId);
    
    if (!assessment) return;
    
    document.getElementById('info-training-name').textContent = assessment.trainingName;
    document.getElementById('info-level').textContent = assessment.level;
    document.getElementById('info-passing').textContent = assessment.passingScore;
    document.getElementById('info-total').textContent = assessment.totalMarks;
    document.getElementById('assessment-info-summary').style.display = 'block';
}

function calculatePercentage() {
    const assessmentId = parseInt(document.getElementById('result-assessment').value);
    const score = parseFloat(document.getElementById('result-score').value);
    
    if (!assessmentId || !score) {
        document.getElementById('result-percentage').value = '';
        document.getElementById('result-status-preview').style.display = 'none';
        return;
    }
    
    const assessments = storage.get('assessments') || [];
    const assessment = assessments.find(a => a.id === assessmentId);
    
    if (!assessment) return;
    
    const percentage = (score / assessment.totalMarks) * 100;
    const status = percentage >= assessment.passingScore ? 'Pass' : 'Fail';
    
    document.getElementById('result-percentage').value = percentage.toFixed(2) + '%';
    
    const preview = document.getElementById('result-status-preview');
    preview.style.display = 'block';
    preview.textContent = `Status: ${status} (${percentage.toFixed(1)}%)`;
    preview.style.background = status === 'Pass' ? '#d4edda' : '#f8d7da';
    preview.style.color = status === 'Pass' ? '#155724' : '#721c24';
}

function saveTestResult(event) {
    event.preventDefault();
    
    const assessmentId = parseInt(document.getElementById('result-assessment').value);
    const employeeId = parseInt(document.getElementById('result-employee').value);
    const score = parseFloat(document.getElementById('result-score').value);
    const testDate = document.getElementById('result-date').value;
    const remarks = document.getElementById('result-remarks').value;
    
    const assessments = storage.get('assessments') || [];
    const employees = storage.get('employees') || [];
    const testResults = storage.get('testResults') || [];
    const nextId = storage.get('nextId');
    
    const assessment = assessments.find(a => a.id === assessmentId);
    const employee = employees.find(e => e.id === employeeId);
    
    if (!assessment || !employee) {
        alert('Invalid assessment or employee');
        return;
    }
    
    const percentage = (score / assessment.totalMarks) * 100;
    const status = percentage >= assessment.passingScore ? 'Pass' : 'Fail';
    
    // Check if already tested
    const existing = testResults.find(r => r.assessmentId === assessmentId && r.employeeId === employeeId);
    if (existing) {
        if (!confirm('This employee already has a result for this assessment. Overwrite?')) {
            return;
        }
        // Update existing
        existing.score = score;
        existing.totalMarks = assessment.totalMarks;
        existing.percentage = percentage;
        existing.status = status;
        existing.testDate = testDate;
        existing.remarks = remarks;
    } else {
        // Add new
        testResults.push({
            id: nextId.testResult,
            assessmentId: assessmentId,
            assessmentName: assessment.name,
            assessmentLevel: assessment.level,
            trainingId: assessment.trainingId,
            trainingName: assessment.trainingName,
            employeeId: employeeId,
            employeeName: employee.name,
            score: score,
            totalMarks: assessment.totalMarks,
            percentage: percentage,
            status: status,
            testDate: testDate,
            remarks: remarks,
            certificateIssued: false,
            certificateNumber: null
        });
        nextId.testResult++;
    }
    
    storage.set('testResults', testResults);
    storage.set('nextId', nextId);
    
    closeModal('test-result-modal');
    loadCertificationPage();
    
    if (status === 'Pass') {
        showNotification('✅ Test result saved! Employee passed!');
        // Auto-issue certificate
        setTimeout(() => {
            if (confirm(`${employee.name} passed! Issue certificate now?`)) {
                issueCertificate(testResults[testResults.length - 1].id);
            }
        }, 500);
    } else {
        showNotification('📝 Test result saved');
    }
}

function filterCertificates() {
    const searchTerm = document.getElementById('cert-search').value.toLowerCase();
    const statusFilter = document.getElementById('result-status-filter').value;
    
    let testResults = storage.get('testResults') || [];
    
    // Filter by status
    if (statusFilter !== 'all') {
        if (statusFilter === 'certified') {
            testResults = testResults.filter(r => r.certificateIssued);
        } else {
            testResults = testResults.filter(r => r.status === statusFilter);
        }
    }
    
    // Filter by search
    if (searchTerm) {
        testResults = testResults.filter(r => 
            r.employeeName.toLowerCase().includes(searchTerm) ||
            r.trainingName.toLowerCase().includes(searchTerm) ||
            r.assessmentName.toLowerCase().includes(searchTerm)
        );
    }
    
    const container = document.getElementById('test-results-list');
    
    if (testResults.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📋</div><h3>No results found</h3><p>Record test scores to see results here</p></div>';
        return;
    }
    
    // Get impact assessments for linking
    const impactAssessments = storage.get('impactAssessments') || [];
    
    container.innerHTML = testResults.sort((a, b) => new Date(b.testDate) - new Date(a.testDate)).map(result => {
        // Check if impact assessment exists
        const hasImpact = impactAssessments.some(ia => 
            ia.employeeId === result.employeeId && ia.trainingId === result.trainingId
        );
        
        return `
            <div class="test-result-card ${result.status.toLowerCase()}">
                <div class="result-header">
                    <div>
                        <div class="result-employee">
                            ${result.employeeName}
                            ${result.certificateIssued ? '<span class="certified-badge">🏆 Certified</span>' : ''}
                        </div>
                        <div class="result-training">${result.trainingName} - ${result.assessmentName}</div>
                    </div>
                    <div class="result-score-display">
                        <div class="result-score-big ${result.status.toLowerCase()}">
                            ${result.score}/${result.totalMarks}
                        </div>
                        <div class="result-percentage">${result.percentage.toFixed(1)}%</div>
                    </div>
                </div>
                <div class="result-details">
                    <div class="result-detail-item">
                        <strong>Level</strong>
                        <span class="level-badge level-${result.assessmentLevel.split(' ')[1]}">${result.assessmentLevel}</span>
                    </div>
                    <div class="result-detail-item">
                        <strong>Status</strong>
                        <span class="test-result-badge result-${result.status.toLowerCase()}">${result.status}</span>
                    </div>
                    <div class="result-detail-item">
                        <strong>Test Date</strong>
                        <span>${new Date(result.testDate).toLocaleDateString('en-IN')}</span>
                    </div>
                    ${result.certificateIssued ? `
                    <div class="result-detail-item">
                        <strong>Certificate #</strong>
                        <span>${result.certificateNumber}</span>
                    </div>
                    ` : ''}
                </div>
                ${result.remarks ? `<p style="color: #7f8c8d; font-size: 13px; margin-top: 15px; padding-top: 15px; border-top: 1px solid #e9ecef;"><strong>Remarks:</strong> ${result.remarks}</p>` : ''}
                
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #e9ecef; display: flex; gap: 10px; flex-wrap: wrap;">
                    ${result.status === 'Pass' && !result.certificateIssued ? `
                        <button class="btn-issue-cert" onclick="issueCertificate(${result.id})">🏆 Issue Certificate</button>
                    ` : ''}
                    ${result.certificateIssued && !hasImpact ? `
                        <button class="btn btn-primary btn-small" onclick="assessImpactFromCertification(${result.employeeId}, ${result.trainingId}, '${result.employeeName}', '${result.trainingName}')">
                            📈 Assess Training Impact
                        </button>
                    ` : ''}
                    ${hasImpact ? `
                        <button class="btn btn-secondary btn-small" onclick="viewEmployeeImpact(${result.employeeId}, ${result.trainingId})">
                            📊 View Impact Results
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// Navigation from Certification to Impact Tracking
function assessImpactFromCertification(employeeId, trainingId, employeeName, trainingName) {
    if (confirm(`Assess training impact for ${employeeName}?\n\nTraining: ${trainingName}\nStatus: Certified\n\nBest assessed 30+ days after training completion.`)) {
        sessionStorage.setItem('impactContext', JSON.stringify({
            employeeId: employeeId,
            trainingId: trainingId,
            employeeName: employeeName,
            trainingName: trainingName,
            source: 'certification'
        }));
        
        navigateToPage('impact-tracking');
        showImpactAssessmentForm();
        
        setTimeout(() => {
            document.getElementById('impact-employee').value = employeeId;
            loadEmployeeTrainings();
            setTimeout(() => {
                document.getElementById('impact-training').value = trainingId;
            }, 100);
        }, 100);
    }
}

function viewEmployeeImpact(employeeId, trainingId) {
    navigateToPage('impact-tracking');
    
    setTimeout(() => {
        document.getElementById('impact-training-filter').value = trainingId;
        filterImpactReports();
        showNotification('📊 Showing impact results');
    }, 100);
}

function issueCertificate(resultId) {
    const testResults = storage.get('testResults') || [];
    const result = testResults.find(r => r.id === resultId);
    
    if (!result) return;
    
    if (result.status !== 'Pass') {
        alert('Cannot issue certificate - employee did not pass');
        return;
    }
    
    const certificates = storage.get('certificates') || [];
    const nextId = storage.get('nextId');
    
    // Generate certificate number
    const certNumber = `CERT-${new Date().getFullYear()}-${String(nextId.certificate).padStart(4, '0')}`;
    
    // Issue certificate
    certificates.push({
        id: nextId.certificate,
        employeeId: result.employeeId,
        employeeName: result.employeeName,
        certificateName: result.trainingName,
        assessmentName: result.assessmentName,
        trainingId: result.trainingId,
        level: result.assessmentLevel,
        score: result.score,
        totalMarks: result.totalMarks,
        percentage: result.percentage,
        issueDate: new Date().toISOString().split('T')[0],
        expiryDate: null,
        certificateNumber: certNumber,
        type: 'internal',
        status: 'active'
    });
    
    // Update test result
    result.certificateIssued = true;
    result.certificateNumber = certNumber;
    
    nextId.certificate++;
    storage.set('certificates', certificates);
    storage.set('testResults', testResults);
    storage.set('nextId', nextId);
    
    loadCertificationPage();
    showNotification(`🏆 Certificate ${certNumber} issued to ${result.employeeName}!`);
}

function showExternalCertificateForm() {
    document.getElementById('certificate-upload-form').reset();
    populateAssessmentDropdowns();
    
    // Set today as default
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('ext-cert-issue-date').value = today;
    
    document.getElementById('certificate-upload-modal').style.display = 'block';
}

function saveExternalCertificate(event) {
    event.preventDefault();
    
    const employeeId = parseInt(document.getElementById('ext-cert-employee').value);
    const certName = document.getElementById('ext-cert-name').value;
    const level = document.getElementById('ext-cert-level').value;
    const issueDate = document.getElementById('ext-cert-issue-date').value;
    const expiryDate = document.getElementById('ext-cert-expiry-date').value;
    const certNumber = document.getElementById('ext-cert-number').value;
    
    const employees = storage.get('employees') || [];
    const employee = employees.find(e => e.id === employeeId);
    
    if (!employee) {
        alert('Employee not found');
        return;
    }
    
    const certificates = storage.get('certificates') || [];
    const nextId = storage.get('nextId');
    
    certificates.push({
        id: nextId.certificate,
        employeeId: employeeId,
        employeeName: employee.name,
        certificateName: certName,
        assessmentName: null,
        trainingId: null,
        level: level,
        score: null,
        totalMarks: null,
        percentage: null,
        issueDate: issueDate,
        expiryDate: expiryDate || null,
        certificateNumber: certNumber || `EXT-${nextId.certificate}`,
        type: 'external',
        status: 'active'
    });
    
    nextId.certificate++;
    storage.set('certificates', certificates);
    storage.set('nextId', nextId);
    
    closeModal('certificate-upload-modal');
    loadCertificationPage();
    showNotification('✅ External certificate uploaded successfully!');
}

// ============================================
// IMPACT TRACKING MODULE
// ============================================

function loadImpactTrackingPage() {
    populateImpactDropdowns();
    updateImpactStats();
    filterImpactReports();
    loadTrainingSummary();
}

function populateImpactDropdowns() {
    const employees = storage.get('employees') || [];
    const trainings = storage.get('trainings') || [];
    const departments = [...new Set(employees.map(e => e.department))];
    
    // For impact assessment form
    const impactEmployeeSelect = document.getElementById('impact-employee');
    if (impactEmployeeSelect) {
        impactEmployeeSelect.innerHTML = '<option value="">Select Employee</option>' +
            employees.map(e => `<option value="${e.id}">${e.name} - ${e.role}</option>`).join('');
    }
    
    // For training filter
    const trainingFilterSelect = document.getElementById('impact-training-filter');
    if (trainingFilterSelect) {
        trainingFilterSelect.innerHTML = '<option value="all">All Trainings</option>' +
            trainings.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
    }
    
    // For department filter
    const deptFilterSelect = document.getElementById('impact-dept-filter');
    if (deptFilterSelect) {
        deptFilterSelect.innerHTML = '<option value="all">All Departments</option>' +
            departments.map(d => `<option value="${d}">${d}</option>`).join('');
    }
}

function loadEmployeeTrainings() {
    const employeeId = parseInt(document.getElementById('impact-employee').value);
    
    if (!employeeId) {
        document.getElementById('impact-training').innerHTML = '<option value="">Select Training</option>';
        return;
    }
    
    // Get trainings this employee completed
    const participants = storage.get('participants') || [];
    const completedTrainings = participants.filter(p => 
        p.employeeId === employeeId && p.completionStatus === 'Completed'
    );
    
    const trainingSelect = document.getElementById('impact-training');
    
    if (completedTrainings.length === 0) {
        trainingSelect.innerHTML = '<option value="">No completed trainings found</option>';
        return;
    }
    
    trainingSelect.innerHTML = '<option value="">Select Training</option>' +
        completedTrainings.map(p => 
            `<option value="${p.trainingId}">${p.trainingName}</option>`
        ).join('');
}

function showImpactAssessmentForm() {
    document.getElementById('impact-assessment-form').reset();
    document.getElementById('improvement-preview').style.display = 'none';
    populateImpactDropdowns();
    
    // Set today as default
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('impact-assessment-date').value = today;
    
    document.getElementById('impact-assessment-modal').style.display = 'block';
}

function calculateImpact() {
    const beforeScore = parseFloat(document.getElementById('impact-before-score').value);
    const afterScore = parseFloat(document.getElementById('impact-after-score').value);
    
    if (!beforeScore || !afterScore) {
        document.getElementById('improvement-preview').style.display = 'none';
        return;
    }
    
    const improvement = ((afterScore - beforeScore) / beforeScore) * 100;
    const improvementRounded = improvement.toFixed(1);
    
    const preview = document.getElementById('improvement-preview');
    preview.style.display = 'block';
    
    let statusClass = 'improvement-neutral';
    let statusIcon = '➡️';
    let statusText = 'No Change';
    
    if (improvement > 0) {
        statusClass = 'improvement-positive';
        statusIcon = '⬆️';
        statusText = 'Improved';
    } else if (improvement < 0) {
        statusClass = 'improvement-negative';
        statusIcon = '⬇️';
        statusText = 'Declined';
    }
    
    preview.className = statusClass;
    preview.textContent = `${statusIcon} ${statusText}: ${improvementRounded > 0 ? '+' : ''}${improvementRounded}%`;
}

function saveImpactAssessment(event) {
    event.preventDefault();
    
    const employeeId = parseInt(document.getElementById('impact-employee').value);
    const trainingId = parseInt(document.getElementById('impact-training').value);
    const assessmentDate = document.getElementById('impact-assessment-date').value;
    const beforeScore = parseFloat(document.getElementById('impact-before-score').value);
    const afterScore = parseFloat(document.getElementById('impact-after-score').value);
    const feedback = document.getElementById('impact-feedback').value;
    const improvements = document.getElementById('impact-improvements').value;
    const areas = document.getElementById('impact-areas').value;
    
    const employees = storage.get('employees') || [];
    const trainings = storage.get('trainings') || [];
    const impactAssessments = storage.get('impactAssessments') || [];
    const nextId = storage.get('nextId');
    
    const employee = employees.find(e => e.id === employeeId);
    const training = trainings.find(t => t.id === trainingId);
    
    if (!employee || !training) {
        alert('Invalid employee or training');
        return;
    }
    
    const improvement = ((afterScore - beforeScore) / beforeScore) * 100;
    
    // Check if assessment already exists
    const existing = impactAssessments.find(a => 
        a.employeeId === employeeId && a.trainingId === trainingId
    );
    
    if (existing) {
        if (!confirm('Impact assessment already exists for this employee and training. Overwrite?')) {
            return;
        }
        // Update existing
        existing.assessmentDate = assessmentDate;
        existing.beforeScore = beforeScore;
        existing.afterScore = afterScore;
        existing.improvementPercent = improvement;
        existing.feedback = feedback;
        existing.improvements = improvements;
        existing.areas = areas;
    } else {
        // Add new
        impactAssessments.push({
            id: nextId.impactAssessment || 1,
            employeeId: employeeId,
            employeeName: employee.name,
            employeeDepartment: employee.department,
            trainingId: trainingId,
            trainingName: training.name,
            assessmentDate: assessmentDate,
            beforeScore: beforeScore,
            afterScore: afterScore,
            improvementPercent: improvement,
            feedback: feedback,
            improvements: improvements,
            areas: areas,
            createdDate: new Date().toISOString().split('T')[0]
        });
        
        if (!nextId.impactAssessment) {
            nextId.impactAssessment = 2;
        } else {
            nextId.impactAssessment++;
        }
    }
    
    storage.set('impactAssessments', impactAssessments);
    storage.set('nextId', nextId);
    
    closeModal('impact-assessment-modal');
    loadImpactTrackingPage();
    
    const impactType = improvement > 0 ? 'positive improvement' : improvement < 0 ? 'performance decline' : 'no change';
    showNotification(`📊 Impact assessment saved! ${improvement.toFixed(1)}% ${impactType}`);
}

function updateImpactStats() {
    const impactAssessments = storage.get('impactAssessments') || [];
    
    if (impactAssessments.length === 0) {
        document.getElementById('total-impact-assessments').textContent = '0';
        document.getElementById('avg-improvement').textContent = '0%';
        document.getElementById('positive-impacts').textContent = '0';
        document.getElementById('top-training').textContent = 'N/A';
        return;
    }
    
    const totalAssessments = impactAssessments.length;
    const avgImprovement = impactAssessments.reduce((sum, a) => sum + a.improvementPercent, 0) / totalAssessments;
    const positiveImpacts = impactAssessments.filter(a => a.improvementPercent > 0).length;
    
    // Find top training
    const trainingImpacts = {};
    impactAssessments.forEach(a => {
        if (!trainingImpacts[a.trainingName]) {
            trainingImpacts[a.trainingName] = [];
        }
        trainingImpacts[a.trainingName].push(a.improvementPercent);
    });
    
    let topTraining = 'N/A';
    let topAvg = -Infinity;
    
    for (const [training, improvements] of Object.entries(trainingImpacts)) {
        const avg = improvements.reduce((sum, i) => sum + i, 0) / improvements.length;
        if (avg > topAvg) {
            topAvg = avg;
            topTraining = training;
        }
    }
    
    document.getElementById('total-impact-assessments').textContent = totalAssessments;
    document.getElementById('avg-improvement').textContent = (avgImprovement > 0 ? '+' : '') + avgImprovement.toFixed(1) + '%';
    document.getElementById('positive-impacts').textContent = positiveImpacts;
    document.getElementById('top-training').textContent = topTraining;
}

function filterImpactReports() {
    const impactAssessments = storage.get('impactAssessments') || [];
    const trainingFilter = document.getElementById('impact-training-filter').value;
    const deptFilter = document.getElementById('impact-dept-filter').value;
    const typeFilter = document.getElementById('impact-type-filter').value;
    
    let filtered = impactAssessments;
    
    // Filter by training
    if (trainingFilter !== 'all') {
        filtered = filtered.filter(a => a.trainingId === parseInt(trainingFilter));
    }
    
    // Filter by department
    if (deptFilter !== 'all') {
        filtered = filtered.filter(a => a.employeeDepartment === deptFilter);
    }
    
    // Filter by improvement type
    if (typeFilter !== 'all') {
        if (typeFilter === 'positive') {
            filtered = filtered.filter(a => a.improvementPercent > 0);
        } else if (typeFilter === 'high') {
            filtered = filtered.filter(a => a.improvementPercent > 20);
        } else if (typeFilter === 'negative') {
            filtered = filtered.filter(a => a.improvementPercent < 0);
        }
    }
    
    const container = document.getElementById('impact-reports-list');
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📊</div><h3>No impact assessments found</h3><p>Record impact assessments to see results here</p></div>';
        return;
    }
    
    container.innerHTML = filtered.sort((a, b) => new Date(b.assessmentDate) - new Date(a.assessmentDate)).map(assessment => {
        const impactClass = assessment.improvementPercent > 0 ? 'positive' : assessment.improvementPercent < 0 ? 'negative' : 'neutral';
        const improvementClass = assessment.improvementPercent > 0 ? 'improvement-positive' : assessment.improvementPercent < 0 ? 'improvement-negative' : 'improvement-neutral';
        
        return `
            <div class="impact-card ${impactClass}">
                <div class="impact-header">
                    <div>
                        <div class="impact-employee">${assessment.employeeName}</div>
                        <div class="impact-training">${assessment.trainingName} • ${assessment.employeeDepartment}</div>
                    </div>
                    <div class="impact-improvement ${improvementClass}">
                        ${assessment.improvementPercent > 0 ? '⬆️ +' : assessment.improvementPercent < 0 ? '⬇️ ' : '➡️ '}${assessment.improvementPercent.toFixed(1)}%
                    </div>
                </div>
                
                <div class="comparison-grid">
                    <div class="comparison-side comparison-before">
                        <h4>Before Training</h4>
                        <div class="comparison-score before">${assessment.beforeScore}</div>
                        <div class="comparison-label">Performance Score</div>
                    </div>
                    <div class="comparison-side comparison-after">
                        <h4>After Training</h4>
                        <div class="comparison-score after">${assessment.afterScore}</div>
                        <div class="comparison-label">Performance Score</div>
                    </div>
                </div>
                
                <div class="impact-feedback-section">
                    <h5>Manager Feedback</h5>
                    <p>${assessment.feedback}</p>
                    
                    ${assessment.improvements ? `
                        <h5 style="margin-top: 15px;">Key Improvements</h5>
                        <ul class="impact-improvements-list">
                            ${assessment.improvements.split('\n').filter(i => i.trim()).map(i => `<li>${i}</li>`).join('')}
                        </ul>
                    ` : ''}
                    
                    ${assessment.areas ? `
                        <h5 style="margin-top: 15px;">Areas for Further Development</h5>
                        <p>${assessment.areas}</p>
                    ` : ''}
                </div>
                
                <div class="impact-meta">
                    <span>Assessment Date: ${new Date(assessment.assessmentDate).toLocaleDateString('en-IN')}</span>
                    <span>Recorded: ${new Date(assessment.createdDate).toLocaleDateString('en-IN')}</span>
                </div>
            </div>
        `;
    }).join('');
}

function loadTrainingSummary() {
    const impactAssessments = storage.get('impactAssessments') || [];
    
    if (impactAssessments.length === 0) {
        document.getElementById('training-summary-list').innerHTML = 
            '<div class="empty-state"><div class="empty-state-icon">📈</div><p>No training summaries available yet</p></div>';
        return;
    }
    
    // Group by training
    const trainingSummaries = {};
    
    impactAssessments.forEach(assessment => {
        const key = assessment.trainingName;
        
        if (!trainingSummaries[key]) {
            trainingSummaries[key] = {
                trainingName: assessment.trainingName,
                assessments: [],
                totalImprovement: 0,
                avgBefore: 0,
                avgAfter: 0
            };
        }
        
        trainingSummaries[key].assessments.push(assessment);
        trainingSummaries[key].totalImprovement += assessment.improvementPercent;
    });
    
    // Calculate averages
    Object.values(trainingSummaries).forEach(summary => {
        const count = summary.assessments.length;
        summary.avgImprovement = summary.totalImprovement / count;
        summary.avgBefore = summary.assessments.reduce((sum, a) => sum + a.beforeScore, 0) / count;
        summary.avgAfter = summary.assessments.reduce((sum, a) => sum + a.afterScore, 0) / count;
        summary.positiveCount = summary.assessments.filter(a => a.improvementPercent > 0).length;
    });
    
    const container = document.getElementById('training-summary-list');
    
    container.innerHTML = Object.values(trainingSummaries)
        .sort((a, b) => b.avgImprovement - a.avgImprovement)
        .map(summary => `
            <div class="training-summary-card">
                <div class="training-summary-header">
                    <div class="training-summary-title">${summary.trainingName}</div>
                    <span class="impact-improvement ${summary.avgImprovement > 0 ? 'improvement-positive' : 'improvement-negative'}">
                        ${summary.avgImprovement > 0 ? '⬆️ +' : '⬇️ '}${summary.avgImprovement.toFixed(1)}% Avg
                    </span>
                </div>
                <div class="training-summary-stats">
                    <div class="training-summary-stat">
                        <strong>${summary.assessments.length}</strong>
                        <span>Assessments</span>
                    </div>
                    <div class="training-summary-stat">
                        <strong>${summary.avgBefore.toFixed(1)}</strong>
                        <span>Avg Before</span>
                    </div>
                    <div class="training-summary-stat">
                        <strong>${summary.avgAfter.toFixed(1)}</strong>
                        <span>Avg After</span>
                    </div>
                    <div class="training-summary-stat">
                        <strong>${summary.positiveCount}/${summary.assessments.length}</strong>
                        <span>Improved</span>
                    </div>
                </div>
            </div>
        `).join('');
}

function refreshImpactView() {
    loadImpactTrackingPage();
    showNotification('🔄 Impact data refreshed');
}

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2c3e50;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    loadDashboard();
});
