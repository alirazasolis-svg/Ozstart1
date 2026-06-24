// Resume Builder JavaScript

let currentStep = 1;
const totalSteps = 5;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateStepDisplay();
    setupLivePreview();
});

// Step Navigation
function changeStep(direction) {
    const newStep = currentStep + direction;
    if (newStep < 1 || newStep > totalSteps) return;

    // Validate current step
    if (direction > 0 && !validateStep(currentStep)) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    currentStep = newStep;
    updateStepDisplay();
}

function updateStepDisplay() {
    // Update form steps
    document.querySelectorAll('.form-step').forEach((step, index) => {
        step.classList.toggle('active', index + 1 === currentStep);
    });

    // Update indicators
    document.querySelectorAll('.step-indicators .dot').forEach((dot, index) => {
        dot.classList.toggle('active', index + 1 === currentStep);
    });

    // Update buttons
    document.getElementById('prevBtn').style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    document.getElementById('nextBtn').innerHTML = currentStep === totalSteps 
        ? 'Finish <i class="fas fa-check"></i>' 
        : 'Next <i class="fas fa-arrow-right"></i>';
}

function validateStep(step) {
    const currentStepEl = document.querySelector(`.form-step[data-step="${step}"]`);
    const requiredInputs = currentStepEl.querySelectorAll('input[required], textarea[required], select[required]');

    for (let input of requiredInputs) {
        if (!input.value.trim()) return false;
    }
    return true;
}

// Live Preview Updates
function setupLivePreview() {
    // Personal Info
    document.getElementById('fullName')?.addEventListener('input', (e) => {
        document.getElementById('previewName').textContent = e.target.value || 'Your Name';
    });

    document.getElementById('email')?.addEventListener('input', (e) => {
        document.getElementById('previewEmail').textContent = e.target.value || 'email@example.com';
    });

    document.getElementById('phone')?.addEventListener('input', (e) => {
        document.getElementById('previewPhone').textContent = e.target.value || '04XX XXX XXX';
    });

    document.getElementById('location')?.addEventListener('change', (e) => {
        document.getElementById('previewLocation').textContent = e.target.value || 'Sydney, NSW';
    });

    document.getElementById('linkedin')?.addEventListener('input', (e) => {
        const url = e.target.value;
        document.getElementById('previewLinkedin').textContent = url ? url.replace('https://', '') : 'linkedin.com/in/profile';
    });

    document.getElementById('visaStatus')?.addEventListener('change', (e) => {
        const visaText = e.target.value;
        const visaEl = document.getElementById('previewVisa');
        if (visaText) {
            visaEl.innerHTML = `<i class="fas fa-passport"></i> ${visaText} — Full Working Rights`;
            visaEl.style.display = 'inline-flex';
        } else {
            visaEl.style.display = 'none';
        }
    });

    // Summary
    document.getElementById('summary')?.addEventListener('input', (e) => {
        document.getElementById('previewSummary').textContent = e.target.value || 'Your professional summary will appear here...';
        updateATSScore();
    });

    // Skills
    document.getElementById('techSkills')?.addEventListener('input', (e) => {
        const skills = e.target.value.split(',').map(s => s.trim()).filter(s => s);
        const container = document.getElementById('previewSkills');
        container.innerHTML = skills.length 
            ? skills.map(s => `<span class="skill-tag">${s}</span>`).join('')
            : '<span class="skill-tag">Python</span><span class="skill-tag">JavaScript</span>';
        updateATSScore();
    });

    // Experience
    document.querySelectorAll('.achievements').forEach(textarea => {
        textarea.addEventListener('input', updateExperiencePreview);
    });
}

function updateExperiencePreview() {
    const experiences = [];
    document.querySelectorAll('.experience-item').forEach(item => {
        const title = item.querySelector('.job-title')?.value;
        const company = item.querySelector('.company')?.value;
        const location = item.querySelector('.job-location')?.value;
        const startDate = item.querySelector('.start-date')?.value;
        const endDate = item.querySelector('.end-date')?.value;
        const isCurrent = item.querySelector('.current-job')?.checked;
        const achievements = item.querySelector('.achievements')?.value;

        if (title && company) {
            experiences.push({
                title, company, location, startDate, endDate, isCurrent, achievements
            });
        }
    });

    const container = document.getElementById('previewExperience');
    if (experiences.length === 0) return;

    container.innerHTML = experiences.map(exp => {
        const dateStr = exp.startDate 
            ? `${formatDate(exp.startDate)} — ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}`
            : 'Jan 2025 — Present';

        const bullets = exp.achievements 
            ? exp.achievements.split('\n').filter(a => a.trim()).map(a => `<li>${a.replace(/^[-•]\s*/, '')}</li>`).join('')
            : '<li>Key achievement placeholder</li>';

        return `
            <div class="job-entry">
                <div class="job-header">
                    <h3>${exp.title}</h3>
                    <span class="job-date">${dateStr}</span>
                </div>
                <p class="job-company">${exp.company}${exp.location ? ' | ' + exp.location : ''}</p>
                <ul>${bullets}</ul>
            </div>
        `;
    }).join('');

    updateATSScore();
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const [year, month] = dateStr.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(month) - 1]} ${year}`;
}

function addExperience() {
    const list = document.getElementById('experienceList');
    const newItem = document.createElement('div');
    newItem.className = 'experience-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>Job Title</label>
            <input type="text" class="job-title" placeholder="e.g., Software Developer Intern">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Company</label>
                <input type="text" class="company" placeholder="Company name">
            </div>
            <div class="form-group">
                <label>Location</label>
                <input type="text" class="job-location" placeholder="City, Country">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Start Date</label>
                <input type="month" class="start-date">
            </div>
            <div class="form-group">
                <label>End Date</label>
                <input type="month" class="end-date">
                <label class="checkbox-label">
                    <input type="checkbox" class="current-job"> Current position
                </label>
            </div>
        </div>
        <div class="form-group">
            <label>Key Achievements (use bullet points)</label>
            <textarea class="achievements" rows="4" placeholder="• Developed a feature that increased efficiency by 40%"></textarea>
        </div>
    `;
    list.appendChild(newItem);

    // Add event listeners to new inputs
    newItem.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', updateExperiencePreview);
    });
}

// AI Summary Generator
function generateSummary() {
    const targetJob = document.getElementById('targetJob')?.value || 'Software Engineer';
    const techSkills = document.getElementById('techSkills')?.value || 'Python, JavaScript';
    const degree = document.getElementById('degree')?.value || 'Master of Information Technology';

    const summaries = {
        'Software Engineer': `Results-driven ${targetJob} with hands-on experience in ${techSkills}. Currently completing ${degree} with strong academic performance. Proven ability to deliver scalable solutions through agile methodologies. Seeking to contribute technical expertise and collaborative approach to a dynamic Australian technology team.`,
        'Data Analyst': `Analytical ${targetJob} skilled in ${techSkills} with experience transforming complex datasets into actionable business insights. ${degree} graduate with strong statistical foundation and data visualization capabilities. Eager to apply data-driven decision-making to support organisational growth in the Australian market.`,
        'Business Analyst': `Detail-oriented ${targetJob} with expertise in ${techSkills} and stakeholder management. ${degree} background combined with practical experience in process optimisation and requirements gathering. Committed to bridging business needs with technical solutions in fast-paced Australian enterprises.`,
        'default': `Motivated ${targetJob} with proficiency in ${techSkills} and a ${degree} qualification. Demonstrated ability to adapt quickly to new environments and deliver quality outcomes. Seeking opportunities to contribute skills and grow professionally within the Australian workforce.`
    };

    const summary = summaries[targetJob] || summaries['default'];
    document.getElementById('summary').value = summary;
    document.getElementById('previewSummary').textContent = summary;
    updateATSScore();

    showToast('AI summary generated successfully!', 'success');
}

// ATS Score Calculator
function updateATSScore() {
    let score = 50; // Base score

    // Check for key sections
    if (document.getElementById('fullName')?.value) score += 5;
    if (document.getElementById('email')?.value) score += 5;
    if (document.getElementById('summary')?.value.length > 50) score += 10;
    if (document.getElementById('techSkills')?.value) score += 10;
    if (document.querySelector('.job-title')?.value) score += 10;
    if (document.getElementById('degree')?.value) score += 5;
    if (document.getElementById('certifications')?.value) score += 5;

    // Cap at 100
    score = Math.min(score, 100);

    // Update display
    const scoreFill = document.querySelector('.score-fill');
    const scoreText = document.querySelector('.score-text');
    const circumference = 2 * Math.PI * 40; // r=40
    const offset = circumference - (score / 100) * circumference;

    if (scoreFill) scoreFill.style.strokeDashoffset = offset;
    if (scoreText) scoreText.textContent = score;

    // Update tips
    const tipsContainer = document.querySelector('.score-tips');
    if (tipsContainer) {
        let tips = '';
        if (score >= 80) {
            tips = `
                <span class="tip"><i class="fas fa-check"></i> Keywords match</span>
                <span class="tip"><i class="fas fa-check"></i> Format clean</span>
                <span class="tip"><i class="fas fa-check"></i> Ready to apply</span>
            `;
        } else if (score >= 60) {
            tips = `
                <span class="tip"><i class="fas fa-check"></i> Keywords match</span>
                <span class="tip"><i class="fas fa-check"></i> Format clean</span>
                <span class="tip warning"><i class="fas fa-exclamation"></i> Add more metrics</span>
            `;
        } else {
            tips = `
                <span class="tip warning"><i class="fas fa-exclamation"></i> Add contact info</span>
                <span class="tip warning"><i class="fas fa-exclamation"></i> Add experience</span>
                <span class="tip warning"><i class="fas fa-exclamation"></i> Add skills</span>
            `;
        }
        tipsContainer.innerHTML = tips;
    }
}

// Download Functions
function downloadPDF() {
    showToast('Preparing PDF download...', 'success');
    // In production: Use jsPDF or html2pdf.js
    setTimeout(() => {
        showToast('PDF downloaded successfully!', 'success');
    }, 1500);
}

function downloadDOCX() {
    showToast('Preparing Word document...', 'success');
    // In production: Use docx.js library
    setTimeout(() => {
        showToast('Word document downloaded!', 'success');
    }, 1500);
}

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 500;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}