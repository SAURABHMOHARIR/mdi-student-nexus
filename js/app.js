// App Router and Initialization

function handleNavigation() {
    const hash = window.location.hash || '#dashboard';
    const target = hash.substring(1);

    // Update Nav Active State
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('active');
        if (el.dataset.target === target) {
            el.classList.add('active');
        }
    });

    // Render View
    switch (target) {
        case 'dashboard':
            UI.renderDashboard();
            break;
        case 'academics':
            UI.renderAcademics();
            break;
        case 'careers':
            UI.renderCareers();
            break;
        case 'community':
            UI.renderCommunity();
            break;
        default:
            UI.renderDashboard();
    }
}

// Event Listeners
window.addEventListener('hashchange', handleNavigation);
window.addEventListener('DOMContentLoaded', () => {
    handleNavigation(); // Initial Render
});
