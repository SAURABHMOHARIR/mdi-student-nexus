const UI = {
    // Helper to clear content
    clearContent() {
        document.getElementById('content-area').innerHTML = '';
    },

    // Render Dashboard
    renderDashboard() {
        this.clearContent();
        document.getElementById('page-title').innerText = 'Dashboard';

        const container = document.getElementById('content-area');

        // Welcome Section
        const welcomeHtml = `
            <div class="card" style="margin-bottom: 2rem; background: linear-gradient(135deg, var(--primary), var(--primary-light)); color: white; border: none;">
                <h2 style="color: white; margin-bottom: 0.5rem;">Welcome back, ${DATA.user.name}</h2>
                <p style="opacity: 0.9;">Ready to conquer the day? Here's what's happening at MDI.</p>
            </div>
        `;

        // News Feed
        let newsHtml = `
            <div class="grid-2">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Latest Campus News</h3>
                        <a href="#community" class="btn btn-sm btn-outline">View All</a>
                    </div>
                    <div class="news-feed">
        `;

        DATA.news.forEach(item => {
            newsHtml += `
                <div class="news-item">
                    <div class="news-date">${item.date}</div>
                    <div class="news-content">
                        <h4>${item.title}</h4>
                        <p>${item.summary}</p>
                    </div>
                </div>
            `;
        });

        newsHtml += `
                    </div>
                </div>
                
                <div class="card">
                     <div class="card-header">
                        <h3 class="card-title">Quick Actions</h3>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <a href="#academics" class="btn btn-outline" style="justify-content: center; padding: 2rem; flex-direction: column; gap: 1rem;">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                            Access Notes
                        </a>
                        <a href="#careers" class="btn btn-outline" style="justify-content: center; padding: 2rem; flex-direction: column; gap: 1rem;">
                           <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                           Job Portal
                        </a>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = welcomeHtml + newsHtml;
    },

    // Render Academics
    renderAcademics() {
        this.clearContent();
        document.getElementById('page-title').innerText = 'Academics Library';
        const container = document.getElementById('content-area');

        let html = `
            <div class="grid-2" style="align-items: start;">
                <!-- Section 1: Notes & Resources -->
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Notes & Free Resources</h3>
                    </div>
                    <div class="resource-list">
        `;

        DATA.resources.notes.forEach(note => {
            html += `
                <a href="#" class="resource-item">
                    <div>
                        <div style="font-weight: 500;">${note.title}</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${note.subject}</div>
                    </div>
                    <span class="tag blue">${note.type}</span>
                </a>
            `;
        });

        html += `   </div>
                </div>

                <!-- Section 2: Previous Year Papers -->
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Previous Year Papers</h3>
                    </div>
                    <div class="resource-list">
        `;

        DATA.resources.papers.forEach(paper => {
            html += `
                <a href="${paper.link}" class="resource-item">
                    <div>
                        <div style="font-weight: 500;">${paper.subject}</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${paper.year} • ${paper.term}</div>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                </a>
            `;
        });

        html += `   </div>
                </div>
            </div>

            <!-- Section 3: Cheatsheets (Full Width) -->
            <div class="card" style="margin-top: 2rem;">
                <div class="card-header">
                    <h3 class="card-title">Concept Cheatsheets</h3>
                </div>
                <div>
        `;

        DATA.resources.cheatsheets.forEach((term, index) => {
            html += `
                <div class="accordion-item ${index === 0 ? 'active' : ''}"> <!-- Open first by default for demo -->
                    <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
                        <span>${term.term}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>
                    <div class="accordion-content">
                        ${term.subjects.map(sub => `
                            <div style="margin-bottom: 1rem;">
                                <h5 style="color: var(--primary); margin-bottom: 0.5rem;">${sub.name}</h5>
                                <p>${sub.content}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        });

        html += `   </div>
                </div>`;

        container.innerHTML = html;
    },

    // Render Careers
    renderCareers() {
        this.clearContent();
        document.getElementById('page-title').innerText = 'Career Center';
        const container = document.getElementById('content-area');

        let html = `
            <div class="grid-3" style="margin-bottom: 2rem;">
        `;

        // Jobs
        DATA.jobs.forEach(job => {
            html += `
                <div class="card job-card">
                    <div class="job-header">
                        <div class="company-logo">${job.company[0]}</div>
                        <div>
                            <div style="font-weight: 600;">${job.role}</div>
                            <div style="font-size: 0.85rem; color: var(--text-muted);">${job.company}</div>
                        </div>
                    </div>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        <span class="tag green">${job.type}</span>
                        <span class="tag fade">${job.location}</span>
                    </div>
                    <div style="margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 0.75rem; color: var(--text-muted);">${job.posted}</span>
                        <button class="btn btn-primary btn-sm">Apply</button>
                    </div>
                </div>
            `;
        });

        html += `</div>
            <h3 style="margin-bottom: 1rem; font-family: var(--font-heading);">Skill Building Courses</h3>
            <div class="grid-3">
        `;

        DATA.courses.forEach(course => {
            html += `
                <div class="card">
                    <h4 style="margin-bottom: 0.5rem;">${course.title}</h4>
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;">${course.platform} • ${course.duration}</p>
                    <a href="#" class="btn btn-outline btn-sm" style="width: 100%; justify-content: center;">Start Learning</a>
                </div>
             `;
        });

        html += `</div>`;
        container.innerHTML = html;
    },

    // Render Community
    renderCommunity() {
        this.clearContent();
        document.getElementById('page-title').innerText = 'Discussion Forum';
        const container = document.getElementById('content-area');

        let html = `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Recent Discussions</h3>
                    <button class="btn btn-primary btn-sm">+ New Post</button>
                </div>
                <div>
        `;

        DATA.forum.forEach(post => {
            html += `
                <div class="forum-thread">
                    <div class="vote-box">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
                        <span>${post.votes}</span>
                    </div>
                    <div style="flex: 1;">
                        <h4 style="margin-bottom: 0.25rem;">${post.title}</h4>
                        <div style="font-size: 0.75rem; color: var(--text-muted); display: flex; gap: 0.5rem; align-items: center;">
                            <span class="tag amber" style="padding: 0.125rem 0.5rem; border-radius: 4px;">${post.tag}</span>
                            <span>Posted by ${post.author}</span>
                            <span>•</span>
                            <span>${post.replies} replies</span>
                        </div>
                    </div>
                </div>
            `;
        });

        html += `</div></div>`;
        container.innerHTML = html;
    }
};
