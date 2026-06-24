// Employer Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize charts
    initApplicationsChart();

    // Filter tabs
    document.querySelectorAll('.filter-tabs .tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.filter-tabs .tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// Modal Functions
function showPostJobModal() {
    document.getElementById('postJobModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePostJobModal() {
    document.getElementById('postJobModal').classList.remove('active');
    document.body.style.overflow = '';
}

function submitJob() {
    closePostJobModal();
    showToast('Job posted successfully! It will be live after review.', 'success');
}

// Close modal on outside click
document.getElementById('postJobModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closePostJobModal();
    }
});

// Applications Chart (Canvas)
function initApplicationsChart() {
    const canvas = document.getElementById('applicationsChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Sample data
    const data = [12, 19, 15, 25, 32, 28, 45, 38, 52, 48, 67, 55];
    const labels = ['Jun 1', 'Jun 3', 'Jun 5', 'Jun 7', 'Jun 9', 'Jun 11', 'Jun 13', 'Jun 15', 'Jun 17', 'Jun 19', 'Jun 21', 'Jun 23'];

    const maxValue = Math.max(...data);
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid lines
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();

        // Y-axis labels
        ctx.fillStyle = '#9CA3AF';
        ctx.font = '12px Inter';
        ctx.textAlign = 'right';
        ctx.fillText(Math.round(maxValue - (maxValue / 5) * i), padding - 10, y + 4);
    }

    // Draw line
    ctx.strokeStyle = '#6366F1';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - (value / maxValue) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            // Smooth curve
            const prevX = padding + (chartWidth / (data.length - 1)) * (index - 1);
            const prevY = padding + chartHeight - (data[index - 1] / maxValue) * chartHeight;
            const cpX = (prevX + x) / 2;
            ctx.bezierCurveTo(cpX, prevY, cpX, y, x, y);
        }
    });
    ctx.stroke();

    // Draw gradient fill
    ctx.lineTo(width - padding, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.2)');
    gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw points
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - (value / maxValue) * chartHeight;

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#6366F1';
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
    });

    // X-axis labels
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '11px Inter';
    ctx.textAlign = 'center';
    labels.forEach((label, index) => {
        if (index % 2 === 0) {
            const x = padding + (chartWidth / (data.length - 1)) * index;
            ctx.fillText(label, x, height - 10);
        }
    });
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
        z-index: 99999;
        animation: slideIn 0.3s ease;
        font-family: Inter, sans-serif;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Responsive chart redraw
window.addEventListener('resize', () => {
    initApplicationsChart();
});