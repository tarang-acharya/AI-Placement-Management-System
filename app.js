const jobs = [
  { id: 1, title: 'Frontend Engineer', company: 'Novus Labs', code: 'NL', logo: 'novus', location: 'Bengaluru · Hybrid', type: 'Full-time', package: '₹12–15 LPA', deadline: '18 Aug', match: 92, skills: ['React', 'TypeScript', 'API design'], minCgpa: 7.5, applicants: 42, description: 'Build intuitive, accessible product experiences for a fast-growing climate intelligence platform.' },
  { id: 2, title: 'Data Analyst Intern', company: 'Bolt Finance', code: 'BF', logo: 'bolt', location: 'Mumbai · On-site', type: 'Internship', package: '₹45k / month', deadline: '21 Aug', match: 88, skills: ['SQL', 'Python', 'Tableau'], minCgpa: 7.0, applicants: 57, description: 'Turn product and customer data into decision-ready stories for finance teams.' },
  { id: 3, title: 'Software Engineer I', company: 'PixelCraft', code: 'PC', logo: 'pixel', location: 'Pune · Hybrid', type: 'Full-time', package: '₹10–13 LPA', deadline: '26 Aug', match: 84, skills: ['Java', 'Spring Boot', 'AWS'], minCgpa: 7.0, applicants: 68, description: 'Ship reliable services and thoughtful user experiences across the PixelCraft suite.' },
  { id: 4, title: 'Product Design Intern', company: 'Flowspace', code: 'FS', logo: 'flow', location: 'Remote · India', type: 'Internship', package: '₹35k / month', deadline: '30 Aug', match: 79, skills: ['Figma', 'Research', 'Prototyping'], minCgpa: 6.5, applicants: 29, description: 'Research, prototype and refine workflow tools used by creative teams.' },
  { id: 5, title: 'Cloud Associate', company: 'Novus Labs', code: 'NL', logo: 'novus', location: 'Chennai · Hybrid', type: 'Full-time', package: '₹8–10 LPA', deadline: '4 Sep', match: 76, skills: ['AWS', 'Docker', 'Python'], minCgpa: 7.0, applicants: 36, description: 'Support cloud delivery, automation and observability for production teams.' },
  { id: 6, title: 'Business Intelligence Intern', company: 'Bolt Finance', code: 'BF', logo: 'bolt', location: 'Mumbai · On-site', type: 'Internship', package: '₹40k / month', deadline: '7 Sep', match: 73, skills: ['Excel', 'SQL', 'Power BI'], minCgpa: 6.5, applicants: 33, description: 'Create insight-rich dashboards for operations and commercial planning.' }
];

const baseState = {
  role: 'student',
  savedJobs: [3],
  applications: [
    { jobId: 2, status: 'Interview scheduled', applied: '09 Aug 2026', updated: 'Today' },
    { jobId: 3, status: 'Under review', applied: '06 Aug 2026', updated: 'Yesterday' },
    { jobId: 5, status: 'Applied', applied: '04 Aug 2026', updated: '04 Aug' }
  ],
  approvals: [
    { id: 's1', kind: 'Student', name: 'Riya Sharma', detail: 'CSE · 8.42 CGPA · 2027', initials: 'RS', type: 'student' },
    { id: 's2', kind: 'Student', name: 'Zoya Khan', detail: 'IT · 8.05 CGPA · 2027', initials: 'ZK', type: 'student' },
    { id: 'r1', kind: 'Recruiter', name: 'AsterWorks', detail: 'SaaS · Recruiting partner · 12 Aug', initials: 'AW', type: 'recruiter' },
    { id: 's3', kind: 'Student', name: 'Dev Malhotra', detail: 'ECE · 7.91 CGPA · 2027', initials: 'DM', type: 'student' },
    { id: 'r2', kind: 'Recruiter', name: 'BlueOrbit', detail: 'Fintech · Recruiting partner · 11 Aug', initials: 'BO', type: 'recruiter' }
  ],
  shortlisted: [],
  ats: 78,
  resumeName: 'aarav-patel-resume.pdf'
};

const roles = {
  student: { label: 'Student portal', title: 'Student workspace', name: 'Aarav Patel', subtitle: "Student · CSE '27", initials: 'AP', className: 'student' },
  recruiter: { label: 'Recruiter portal', title: 'Recruiter workspace', name: 'Ananya Rao', subtitle: 'Novus Labs · Hiring', initials: 'AR', className: 'recruiter' },
  tpo: { label: 'TPO portal', title: 'Placement cell', name: 'Dr. Meera Shah', subtitle: 'Training & Placement', initials: 'MS', className: 'tpo' },
  admin: { label: 'Administrator portal', title: 'Administrator console', name: 'Sana Iqbal', subtitle: 'Platform administrator', initials: 'SI', className: 'admin' }
};

const viewLabels = {
  overview: 'Overview', opportunities: 'Opportunities', applications: 'Applications', resume: 'Resume studio', interviews: 'Interviews',
  talent: 'Talent intelligence', jobs: 'Manage jobs', approvals: 'Approvals', drives: 'Placement drives', reports: 'Reports',
  platform: 'System health', users: 'Users & access', audit: 'Audit trail', help: 'Help center'
};

let state = loadState();
let currentView = 'overview';

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('pathpilot-demo-state'));
    return saved ? { ...baseState, ...saved } : structuredClone(baseState);
  } catch { return structuredClone(baseState); }
}
function saveState() { localStorage.setItem('pathpilot-demo-state', JSON.stringify(state)); }
function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]); }
function jobById(id) { return jobs.find(job => job.id === Number(id)); }
function scoreClass(score) { return score >= 80 ? 'status-good' : score >= 70 ? 'status-violet' : 'status-warn'; }
function statusClass(status) { return status.includes('Interview') || status === 'Shortlisted' ? 'status-violet' : status === 'Under review' ? 'status-warn' : status === 'Rejected' ? 'status-rose' : status === 'Selected' ? 'status-good' : 'status-slate'; }
function logo(job) { return `<div class="company-logo ${job.logo}">${job.code}</div>`; }
function avatar(initials, role = 'student') { return `<span class="avatar avatar-${role}">${initials}</span>`; }
function shortDate() { return '09 Aug 2026'; }

function render() {
  const persona = roles[state.role];
  document.getElementById('profile-name').textContent = persona.name;
  document.getElementById('profile-role').textContent = persona.subtitle;
  document.querySelector('#profile-button .avatar').textContent = persona.initials;
  document.querySelector('#profile-button .avatar').className = `avatar avatar-${persona.className}`;
  document.getElementById('role-switch').innerHTML = `${persona.label} <span>⌄</span>`;
  document.getElementById('application-count').textContent = state.applications.length;
  document.getElementById('approval-count').textContent = state.approvals.length;
  document.querySelectorAll('.role-only').forEach(element => {
    const allowed = element.dataset.roles.split(' ');
    element.hidden = !allowed.includes(state.role);
  });
  document.querySelectorAll('.nav-item[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === currentView));
  document.getElementById('breadcrumb').innerHTML = `${persona.title} <span>/</span> ${viewLabels[currentView] || 'Overview'}`;
  document.getElementById('view-root').innerHTML = renderView(currentView);
}

function heading(eyebrow, title, description, action = '') {
  return `<div class="view-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
}

function renderView(view) {
  switch (view) {
    case 'opportunities': return renderOpportunities();
    case 'applications': return renderApplications();
    case 'resume': return renderResume();
    case 'interviews': return renderInterviews();
    case 'talent': return renderTalent();
    case 'jobs': return renderJobs();
    case 'approvals': return renderApprovals();
    case 'drives': return renderDrives();
    case 'reports': return renderReports();
    case 'platform': return renderPlatform();
    case 'users': return renderUsers();
    case 'audit': return renderAudit();
    case 'help': return renderHelp();
    default: return renderOverview();
  }
}

function renderOverview() {
  if (state.role === 'recruiter') return renderRecruiterOverview();
  if (state.role === 'tpo') return renderTpoOverview();
  if (state.role === 'admin') return renderAdminOverview();
  return `${heading('Your placement journey', 'Good morning, Aarav.', 'Here is where you stand and what is worth your attention today.', '<button class="button button-primary" data-view="opportunities">Explore roles <span>→</span></button>')}
    <div class="metrics-grid">
      <article class="card metric"><p class="metric-label">Profile readiness</p><div class="metric-value">84%</div><p class="metric-note"><span class="up">+12%</span> since last month</p><div class="score-ring"><b>84%</b></div><div class="metric-accent"></div></article>
      <article class="card metric"><p class="metric-label">ATS compatibility</p><div class="metric-value">${state.ats}<small>/100</small></div><p class="metric-note">Good - 3 quick wins found</p><span class="spark">⌁⌁⌁</span><div class="metric-accent" style="background:#0eab9a"></div></article>
      <article class="card metric"><p class="metric-label">Active applications</p><div class="metric-value">${state.applications.length}</div><p class="metric-note">1 moves this week</p><span class="spark" style="color:#6655e8">◢</span><div class="metric-accent" style="background:#efaa35"></div></article>
      <article class="card metric"><p class="metric-label">Employability score</p><div class="metric-value">81<small>/100</small></div><p class="metric-note"><span class="up">Top 18%</span> of your cohort</p><span class="spark" style="color:#efaa35">↗</span><div class="metric-accent" style="background:#dd5b72"></div></article>
    </div>
    <div class="dashboard-grid">
      <section class="card section-card"><div class="section-top"><div><h2 class="card-title">Recommended for you</h2><p class="card-subtitle">Matched against your skills, goals and active resume.</p></div><button class="text-link" data-view="opportunities">View all roles →</button></div><div class="job-list">${jobs.slice(0, 3).map(renderJobRow).join('')}</div></section>
      <aside><section class="card section-card"><div class="section-top"><div><h2 class="card-title">Your inbox</h2><p class="card-subtitle">The updates that need your attention.</p></div><button class="text-link" data-action="show-notifications">Mark all read</button></div><div class="notice-list"><div class="notice"><i class="notice-dot"></i><div><b>Interview confirmed with Bolt Finance</b><p>Your product analytics round is scheduled for Tuesday.</p><time>18 minutes ago</time></div></div><div class="notice"><i class="notice-dot" style="background:#efaa35"></i><div><b>New match: Frontend Engineer</b><p>Novus Labs is an exceptionally strong fit for your profile.</p><time>2 hours ago</time></div></div><div class="notice"><i class="notice-dot" style="background:#0eab9a"></i><div><b>Resume analysis is complete</b><p>Your ATS score rose 6 points after the latest changes.</p><time>Yesterday</time></div></div></div></section><section class="card upcoming-card"><span class="status status-violet" style="background:rgba(255,255,255,.14);color:#fff">Next up</span><h2 class="card-title" style="margin-top:12px">Product analytics interview</h2><p>Bolt Finance · Round 1</p><div class="upcoming-meta"><span>◷ Tue, 11:00 AM</span><span>⌖ Meeting room B</span></div></section></aside>
    </div>`;
}

function renderJobRow(job) {
  const applied = state.applications.some(application => application.jobId === job.id);
  return `<div class="job-row">${logo(job)}<div><strong>${job.title}</strong><p>${job.company} · ${job.location} · ${job.package}</p><div class="progress" style="margin-top:8px"><i style="width:${job.match}%"></i></div></div><div class="match"><b>${job.match}% match</b><small>${applied ? 'Applied' : 'Strong fit'}</small></div></div>`;
}

function renderOpportunities() {
  return `${heading('Discover opportunities', 'Find your next great fit.', 'Personalized matches combine your skills, resume quality and eligibility.')}
    <div class="toolbar"><label class="search-field"><span>⌕</span><input id="job-search" type="search" placeholder="Search roles, companies or skills" autocomplete="off" /></label><div class="filters"><select class="filter" aria-label="Location"><option>All locations</option><option>Bengaluru</option><option>Mumbai</option><option>Pune</option><option>Remote</option></select><select class="filter" aria-label="Employment type"><option>All types</option><option>Full-time</option><option>Internship</option></select><button class="button" data-action="sort-jobs">Sort: best match ↓</button></div></div>
    <div class="opportunity-grid" id="opportunity-grid">${jobs.map(renderJobCard).join('')}</div>`;
}
function renderJobCard(job) {
  const applied = state.applications.some(application => application.jobId === job.id);
  const saved = state.savedJobs.includes(job.id);
  return `<article class="card opportunity" data-job-card="${job.id}"><button class="save-job ${saved ? 'saved' : ''}" data-action="save-job" data-id="${job.id}" aria-label="Save ${job.title}">${saved ? '♥' : '♡'}</button>${logo(job)}<span class="status ${scoreClass(job.match)}">${job.match}% match</span><h3>${job.title}</h3><p>${job.company} · ${job.location}</p><div class="tag-row">${job.skills.slice(0, 3).map(skill => `<span class="tag">${skill}</span>`).join('')}</div><div class="opportunity-footer"><div><small>${job.type} · ${job.package}</small><br><small>Closes ${job.deadline}</small></div><button class="button ${applied ? 'button-quiet' : 'button-primary'}" data-action="apply-job" data-id="${job.id}" ${applied ? 'disabled' : ''}>${applied ? 'Applied' : 'View role'}</button></div></article>`;
}

function renderApplications() {
  return `${heading('Applications', 'Track every opportunity.', 'You will always know what is next in your hiring journey.', '<button class="button button-primary" data-view="opportunities">Find opportunities</button>')}
    <section class="card table-wrap"><table class="data-table"><thead><tr><th>Opportunity</th><th>Applied</th><th>Stage</th><th>Last update</th><th></th></tr></thead><tbody>${state.applications.map(application => {
      const job = jobById(application.jobId); if (!job) return ''; return `<tr><td>${logo(job)} <strong>${job.title}</strong><br><span style="margin-left:45px;font-size:10px">${job.company}</span></td><td>${application.applied}</td><td><span class="status ${statusClass(application.status)}">${application.status}</span></td><td>${application.updated}</td><td><button class="button" data-action="application-detail" data-id="${job.id}">Details</button></td></tr>`;
    }).join('')}</tbody></table></section>`;
}

function renderResume() {
  const analysis = `Your resume is in good shape. Adding a concise impact statement and two role-specific keywords could unlock more interviews.`;
  return `${heading('AI resume studio', 'Make every first impression count.', 'Upload a PDF or DOCX resume to receive an ATS score, skill extraction and focused improvements.')}
    <div class="resume-layout"><div><section class="card upload-zone"><input type="file" id="resume-input" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" /><div class="upload-icon">⇧</div><h3>Drop your resume here or click to browse</h3><p>Current active resume: <strong>${escapeHtml(state.resumeName)}</strong></p><small>PDF or DOCX · Maximum 10 MB · Your file stays private to your placement workflow</small></section><section class="card analysis-card"><div class="section-top"><div><h2 class="card-title">Latest AI analysis</h2><p class="card-subtitle">Model v2.4 · ${shortDate()}</p></div><span class="status status-good">Complete</span></div><div class="score-summary"><div class="score-large">${state.ats}</div><div><strong style="font-size:12px">Good ATS compatibility</strong><p class="card-subtitle">Up 6 points from your previous version.</p></div></div><div class="progress"><i style="width:${state.ats}%"></i></div><div class="insight-list" style="margin-top:20px"><div class="insight"><span>✓</span><div><strong>Strong technical foundation</strong><br>React, JavaScript and API keywords are well represented.</div></div><div class="insight"><span>!</span><div><strong>Increase measurable outcomes</strong><br>Add numbers to two project bullets to improve credibility and relevance.</div></div><div class="insight"><span>+</span><div><strong>Tailor your headline</strong><br>${analysis}</div></div></div></section></div>
      <aside><section class="card side-summary"><h2 class="card-title">Skills detected</h2><p class="card-subtitle">Mapped to the approved skills library.</p><div style="margin-top:17px">${['React', 'JavaScript', 'Python', 'SQL', 'Figma', 'Git'].map(skill => `<span class="skill-pill">${skill}</span>`).join('')}</div></section><section class="card side-summary"><h2 class="card-title">Your highest-impact gaps</h2><p class="card-subtitle">Based on the roles you are targeting.</p><div style="margin-top:17px">${['TypeScript', 'Docker', 'AWS'].map(skill => `<span class="skill-pill missing">+ ${skill}</span>`).join('')}</div><button class="button button-quiet" style="margin-top:11px" data-action="show-learning">View learning plan</button></section><section class="card side-summary"><h2 class="card-title">Readiness checklist</h2><div class="readiness-row"><span>Contact information</span><b style="color:var(--teal)">Complete</b></div><div class="readiness-row"><span>Project impact</span><b style="color:var(--amber)">Improve</b></div><div class="readiness-row"><span>Role keywords</span><b style="color:var(--amber)">Improve</b></div><div class="readiness-row"><span>Formatting & readability</span><b style="color:var(--teal)">Strong</b></div></section></aside></div>`;
}

function renderInterviews() {
  return `${heading('Interviews', 'Bring your best self to every conversation.', 'Schedules, preparation notes and outcomes in one place.')}
    <div class="dashboard-grid"><section class="card section-card"><div class="section-top"><div><h2 class="card-title">Upcoming interviews</h2><p class="card-subtitle">Add each invitation to your calendar once confirmed.</p></div><button class="button button-quiet" data-action="calendar">Add to calendar</button></div><div class="job-list"><div class="job-row">${logo(jobs[1])}<div><strong>Product analytics round</strong><p>Bolt Finance · Tuesday, 11 Aug · 11:00 AM · Meeting room B</p><div class="tag-row" style="margin:8px 0 0"><span class="tag">Panel: Maya Kulkarni</span><span class="tag">45 minutes</span></div></div><span class="status status-violet">Confirmed</span></div><div class="job-row">${logo(jobs[2])}<div><strong>Technical screening</strong><p>PixelCraft · Friday, 14 Aug · 2:30 PM · Video interview</p><div class="tag-row" style="margin:8px 0 0"><span class="tag">Java & APIs</span><span class="tag">60 minutes</span></div></div><span class="status status-warn">Awaiting confirmation</span></div></div></section><aside><section class="card section-card"><h2 class="card-title">Preparation nudge</h2><p class="card-subtitle" style="line-height:1.55;margin-top:9px">For Bolt Finance, revisit cohort retention, SQL joins and a product decision you influenced.</p><button class="button button-primary" style="margin-top:17px" data-action="prep">Open prep plan</button></section><section class="card section-card" style="margin-top:20px"><h2 class="card-title">Past interview</h2><div class="readiness-row"><span>PixelCraft · HR round</span><span class="status status-good">Passed</span></div></section></aside></div>`;
}

function renderRecruiterOverview() {
  return `${heading('Hiring pulse', 'Good morning, Ananya.', 'Your pipeline is active and the strongest candidates are ready to review.', '<button class="button button-primary" data-view="jobs">Post a role</button>')}
    <div class="metrics-grid"><article class="card metric"><p class="metric-label">Open roles</p><div class="metric-value">4</div><p class="metric-note"><span class="up">+1</span> this month</p><span class="spark">◈</span><div class="metric-accent"></div></article><article class="card metric"><p class="metric-label">New applicants</p><div class="metric-value">31</div><p class="metric-note">8 since yesterday</p><span class="spark" style="color:var(--teal)">↗</span><div class="metric-accent" style="background:#0eab9a"></div></article><article class="card metric"><p class="metric-label">Shortlisted</p><div class="metric-value">${state.shortlisted.length + 12}</div><p class="metric-note">Across active pipelines</p><span class="spark" style="color:#efaa35">◎</span><div class="metric-accent" style="background:#efaa35"></div></article><article class="card metric"><p class="metric-label">Interview conversion</p><div class="metric-value">24%</div><p class="metric-note"><span class="up">+3.2%</span> over last drive</p><span class="spark" style="color:#dd5b72">⌁</span><div class="metric-accent" style="background:#dd5b72"></div></article></div>
    <div class="dashboard-grid"><section class="card section-card"><div class="section-top"><div><h2 class="card-title">Priority candidates</h2><p class="card-subtitle">AI-ranked for the Frontend Engineer opening.</p></div><button class="text-link" data-view="talent">Review ranking →</button></div>${renderCandidateRows().slice(0, 3).join('')}</section><aside><section class="card section-card"><h2 class="card-title">Action queue</h2><div class="notice-list" style="margin-top:17px"><div class="notice"><i class="notice-dot"></i><div><b>8 new applications</b><p>Frontend Engineer · Today</p></div></div><div class="notice"><i class="notice-dot" style="background:#efaa35"></i><div><b>2 interviews await feedback</b><p>Data analyst intern · Due today</p></div></div><div class="notice"><i class="notice-dot" style="background:#0eab9a"></i><div><b>Offer accepted</b><p>Priyanka Nair · Software Engineer I</p></div></div></div></section></aside></div>`;
}

const candidates = [
  { id: 'c1', rank: 1, name: 'Aarav Patel', initials: 'AP', dept: 'CSE · 8.6 CGPA', ats: 88, match: 94, skills: 'React, TypeScript, APIs' },
  { id: 'c2', rank: 2, name: 'Nikhil Gupta', initials: 'NG', dept: 'IT · 8.4 CGPA', ats: 85, match: 91, skills: 'React, Node.js, AWS' },
  { id: 'c3', rank: 3, name: 'Maya Menon', initials: 'MM', dept: 'CSE · 9.1 CGPA', ats: 81, match: 88, skills: 'TypeScript, Figma, React' },
  { id: 'c4', rank: 4, name: 'Ishaan Kapoor', initials: 'IK', dept: 'ECE · 8.2 CGPA', ats: 79, match: 84, skills: 'JavaScript, Java, Git' },
  { id: 'c5', rank: 5, name: 'Saanvi Roy', initials: 'SR', dept: 'CSE · 8.0 CGPA', ats: 76, match: 80, skills: 'React, CSS, SQL' }
];
function renderCandidateRows() { return candidates.map(candidate => `<div class="candidate-row"><div class="rank-num">#${candidate.rank}</div><div class="candidate-name">${avatar(candidate.initials, 'student')}<span><strong>${candidate.name}</strong><small>${candidate.dept}</small></span></div><div class="rank-score"><b>${candidate.match}%</b><small>role match</small></div><div class="rank-score"><b>${candidate.ats}</b><small>ATS score</small></div><button class="button ${state.shortlisted.includes(candidate.id) ? 'button-quiet' : 'button-primary'}" data-action="shortlist" data-id="${candidate.id}">${state.shortlisted.includes(candidate.id) ? 'Shortlisted' : 'Shortlist'}</button></div>`); }

function renderTalent() {
  return `${heading('Talent intelligence', 'See the signal behind every candidate.', 'The ranking is advisory, explainable and always under your control.', '<button class="button" data-action="export-ranking">Export shortlist</button>')}
    <div class="rank-layout"><section class="card"><div class="section-top" style="padding:20px 20px 0"><div><h2 class="card-title">Frontend Engineer · ${jobs[0].applicants} applicants</h2><p class="card-subtitle">Ranked using the active model and role requirements.</p></div><span class="status status-good">Model active</span></div><div class="ranking-list">${renderCandidateRows().join('')}</div></section><aside><section class="card explain-card"><h3>Why this ranking?</h3><p>Scores combine resume fit, verified academics, demonstrated skills and project relevance. Hiring teams may override any recommendation.</p>${[{label:'Skill match',value:35},{label:'ATS compatibility',value:25},{label:'Project relevance',value:20},{label:'Academic readiness',value:12},{label:'Experience',value:8}].map(item => `<div class="weight-item"><div><span>${item.label}</span><b>${item.value}%</b></div><div class="progress"><i style="width:${item.value * 2.5}%;background:#6655e8"></i></div></div>`).join('')}<button class="button button-quiet" style="margin-top:20px" data-action="model-details">View model details</button></section><section class="card side-summary"><h2 class="card-title">Fair-use guardrail</h2><p class="card-subtitle" style="line-height:1.5;margin-top:9px">AI suggestions assist selection. Final decisions stay with your recruiting team and all overrides are logged.</p></section></aside></div>`;
}

function renderJobs() {
  return `${heading('Manage jobs', 'Keep your hiring pipeline moving.', 'Create, update and monitor opportunities published to eligible students.', '<button class="button button-primary" data-action="new-job">＋ Create job</button>')}
    <section class="card table-wrap"><table class="data-table"><thead><tr><th>Role</th><th>Status</th><th>Applicants</th><th>Deadline</th><th>Actions</th></tr></thead><tbody>${jobs.slice(0,4).map(job => `<tr><td>${logo(job)} <strong>${job.title}</strong><br><span style="margin-left:45px;font-size:10px">${job.location}</span></td><td><span class="status status-good">Open</span></td><td>${job.applicants}</td><td>${job.deadline} 2026</td><td><button class="button" data-action="edit-job" data-id="${job.id}">Edit</button></td></tr>`).join('')}</tbody></table></section>`;
}

function renderTpoOverview() {
  return `${heading('Placement command center', 'Good morning, Dr. Shah.', 'A clear view of the drive, participation and actions requiring approval.', '<button class="button button-primary" data-view="drives">Create drive</button>')}
    <div class="metrics-grid"><article class="card metric"><p class="metric-label">Verified students</p><div class="metric-value">2,847</div><p class="metric-note"><span class="up">+42</span> this week</p><span class="spark">♙</span><div class="metric-accent"></div></article><article class="card metric"><p class="metric-label">Active drives</p><div class="metric-value">8</div><p class="metric-note">3 close this month</p><span class="spark" style="color:var(--teal)">◇</span><div class="metric-accent" style="background:#0eab9a"></div></article><article class="card metric"><p class="metric-label">Offers released</p><div class="metric-value">316</div><p class="metric-note"><span class="up">68%</span> acceptance rate</p><span class="spark" style="color:#efaa35">↗</span><div class="metric-accent" style="background:#efaa35"></div></article><article class="card metric"><p class="metric-label">Placement rate</p><div class="metric-value">71.4%</div><p class="metric-note"><span class="up">+5.2%</span> vs. last year</p><span class="spark" style="color:#dd5b72">⌁</span><div class="metric-accent" style="background:#dd5b72"></div></article></div>
    <div class="dashboard-grid"><section class="card section-card"><div class="section-top"><div><h2 class="card-title">Approvals waiting</h2><p class="card-subtitle">Verify registrations before candidates or companies enter a drive.</p></div><button class="text-link" data-view="approvals">Open queue →</button></div>${state.approvals.slice(0,3).map(renderQueueMini).join('')}</section><aside><section class="card section-card"><h2 class="card-title">This week</h2><div class="notice-list" style="margin-top:17px"><div class="notice"><i class="notice-dot"></i><div><b>Novus Labs drive goes live</b><p>124 eligible students have been notified.</p></div></div><div class="notice"><i class="notice-dot" style="background:#efaa35"></i><div><b>12 profile reviews overdue</b><p>Deadline: 10 Aug, 6:00 PM.</p></div></div></div></section></aside></div>`;
}
function renderQueueMini(item) { return `<div class="queue-row">${avatar(item.initials,item.type === 'student' ? 'student':'recruiter')}<div><strong>${item.name}</strong><p>${item.kind} · ${item.detail}</p></div><span class="status status-warn">Pending</span></div>`; }

function renderApprovals() {
  return `${heading('Approvals', 'Keep placement data trusted.', 'Review student and recruiter registrations before they enter the platform.')}
    <div class="approval-layout"><section class="card queue-card"><div class="section-top"><div><h2 class="card-title">Pending verification · ${state.approvals.length}</h2><p class="card-subtitle">Every decision is recorded in the audit log.</p></div><button class="button" data-action="filter-approvals">Filter</button></div>${state.approvals.length ? state.approvals.map(item => `<div class="queue-row">${avatar(item.initials,item.type === 'student' ? 'student':'recruiter')}<div><strong>${item.name}</strong><p>${item.kind} · ${item.detail}</p></div><div class="queue-actions"><button class="button button-danger" data-action="reject-approval" data-id="${item.id}">Reject</button><button class="button button-primary" data-action="approve" data-id="${item.id}">Approve</button></div></div>`).join('') : '<div class="empty-state"><h2>All caught up.</h2><p>There are no registrations waiting for verification.</p></div>'}</section><aside><section class="card mini-kpi"><p class="metric-label">Verification completion</p><div class="metric-value">96.3%</div><p class="metric-note"><span class="up">+1.4%</span> in the current drive</p><div class="progress" style="margin-top:15px"><i style="width:96.3%"></i></div></section><section class="card side-summary"><h2 class="card-title">Document checks</h2><div class="readiness-row"><span>Student records</span><b>98.1%</b></div><div class="readiness-row"><span>Recruiter profiles</span><b>94.6%</b></div><div class="readiness-row"><span>Suspicious flagged</span><b style="color:var(--rose)">3</b></div></section></aside></div>`;
}

function renderDrives() { return `${heading('Placement drives', 'Coordinate every campus hiring event.', 'Define eligibility once, then notify the right students automatically.', '<button class="button button-primary" data-action="new-drive">＋ Create drive</button>')}<section class="card table-wrap"><table class="data-table"><thead><tr><th>Drive</th><th>Company</th><th>Eligible students</th><th>Timeline</th><th>Status</th></tr></thead><tbody><tr><td><strong>Frontend careers day</strong><br><small>Full-time · CSE, IT</small></td><td>Novus Labs</td><td>124</td><td>12–18 Aug 2026</td><td><span class="status status-good">Active</span></td></tr><tr><td><strong>Data & finance week</strong><br><small>Internship · All departments</small></td><td>Bolt Finance</td><td>328</td><td>10–21 Aug 2026</td><td><span class="status status-good">Active</span></td></tr><tr><td><strong>Engineering open house</strong><br><small>Full-time · CSE, ECE</small></td><td>PixelCraft</td><td>206</td><td>15–26 Aug 2026</td><td><span class="status status-warn">Scheduled</span></td></tr></tbody></table></section>`; }
function renderReports() { return `${heading('Reports & analytics', 'Make placement decisions with confidence.', 'A live overview of participation, hiring outcomes and readiness trends.', '<button class="button button-primary" data-action="export-report">Export report</button>')}<div class="health-grid"><article class="card health-card"><b>71.4%</b><p>Overall placement rate</p><div class="progress"><i style="width:71.4%"></i></div></article><article class="card health-card"><b>₹10.8L</b><p>Average package</p><div class="progress"><i style="width:78%;background:#0eab9a"></i></div></article><article class="card health-card"><b>₹32L</b><p>Highest package</p><div class="progress"><i style="width:92%;background:#efaa35"></i></div></article><article class="card health-card"><b>84</b><p>Participating companies</p><div class="progress"><i style="width:64%;background:#dd5b72"></i></div></article></div><section class="card section-card"><div class="section-top"><div><h2 class="card-title">Department readiness</h2><p class="card-subtitle">Placement rate by department.</p></div><span class="status status-good">Updated today</span></div><div class="department-list">${[{d:'Computer science', n:82},{d:'Information tech.',n:77},{d:'Electronics',n:68},{d:'Mechanical',n:59}].map(item => `<div class="department-row"><span>${item.d}</span><div class="progress"><i style="width:${item.n}%"></i></div><b>${item.n}%</b></div>`).join('')}</div></section>`; }

function renderAdminOverview() { return `${heading('Platform snapshot', 'Everything is operating normally.', 'Monitor the services and safeguards behind every placement decision.', '<button class="button button-primary" data-view="platform">Open system health</button>')}<div class="health-grid">${healthCards()}</div><div class="dashboard-grid"><section class="card section-card"><div class="section-top"><div><h2 class="card-title">Recent audit events</h2><p class="card-subtitle">High-signal activity across the platform.</p></div><button class="text-link" data-view="audit">View audit trail →</button></div>${renderAuditRows(4)}</section><aside><section class="card section-card"><h2 class="card-title">AI model status</h2><div class="readiness-row"><span>Resume parser v2.4</span><span class="status status-good">Active</span></div><div class="readiness-row"><span>Ranker v1.9</span><span class="status status-good">Active</span></div><div class="readiness-row"><span>Recommendation v1.6</span><span class="status status-warn">Review due</span></div></section></aside></div>`; }
function healthCards() { return `<article class="card health-card"><b style="color:var(--teal)">99.98%</b><p>API availability · last 30 days</p><div class="progress"><i style="width:99%;background:#0eab9a"></i></div></article><article class="card health-card"><b>184 ms</b><p>Median API response</p><div class="progress"><i style="width:28%"></i></div></article><article class="card health-card"><b>42%</b><p>Storage utilization</p><div class="progress"><i style="width:42%;background:#efaa35"></i></div></article><article class="card health-card"><b>2,281</b><p>Active sessions</p><div class="progress"><i style="width:56%;background:#dd5b72"></i></div></article>`; }
function renderPlatform() { return `${heading('System health', 'A calm platform is a trusted platform.', 'Live health signals and configurable safeguards across the placement system.', '<button class="button" data-action="refresh-health">↻ Refresh status</button>')}<div class="health-grid">${healthCards()}</div><div class="config-grid"><section class="card config-card"><h2 class="card-title">Service availability</h2><p class="card-subtitle">Current checks from the platform monitor.</p><div class="config-row"><span>Web application</span><span class="status status-good">Operational</span></div><div class="config-row"><span>SQL Server database</span><span class="status status-good">Operational</span></div><div class="config-row"><span>AI inference service</span><span class="status status-good">Operational</span></div><div class="config-row"><span>Notification gateway</span><span class="status status-warn">Degraded</span></div></section><section class="card config-card"><h2 class="card-title">Security controls</h2><p class="card-subtitle">Role-based settings recorded in the audit trail.</p><label class="config-row"><span>Require MFA for administrators</span><input class="switch" type="checkbox" checked></label><label class="config-row"><span>Enforce strong password policy</span><input class="switch" type="checkbox" checked></label><label class="config-row"><span>Rate-limit login attempts</span><input class="switch" type="checkbox" checked></label><label class="config-row"><span>Maintenance mode</span><input class="switch" type="checkbox"></label></section></div>`; }
function renderUsers() { return `${heading('Users & access', 'Manage roles responsibly.', 'Role-based access protects student data and keeps critical actions accountable.', '<button class="button button-primary" data-action="new-user">＋ Add user</button>')}<section class="card table-wrap"><table class="data-table"><thead><tr><th>User</th><th>Role</th><th>Status</th><th>Last active</th><th></th></tr></thead><tbody>${[{name:'Aarav Patel',init:'AP',role:'Student',time:'Now'},{name:'Ananya Rao',init:'AR',role:'Recruiter',time:'12 min ago'},{name:'Dr. Meera Shah',init:'MS',role:'TPO',time:'34 min ago'},{name:'Sana Iqbal',init:'SI',role:'Administrator',time:'1 hr ago'}].map(user=>`<tr><td>${avatar(user.init, user.role === 'Student' ? 'student' : user.role === 'Recruiter' ? 'recruiter' : user.role === 'TPO' ? 'tpo':'admin')} <strong>${user.name}</strong></td><td>${user.role}</td><td><span class="status status-good">Active</span></td><td>${user.time}</td><td><button class="button" data-action="manage-user">Manage</button></td></tr>`).join('')}</tbody></table></section>`; }
function renderAuditRows(limit) { const entries=[['Student registration verified','Dr. Meera Shah','2 minutes ago','Success'],['Candidate shortlisted for Frontend Engineer','Ananya Rao','11 minutes ago','Success'],['AI resume analysis completed','Aarav Patel','18 minutes ago','Success'],['Login attempt rate-limited','Unknown IP','36 minutes ago','Blocked'],['Eligibility rule updated','Dr. Meera Shah','1 hour ago','Success']].slice(0,limit); return `<div class="notice-list">${entries.map(item=>`<div class="notice"><i class="notice-dot" style="background:${item[3] === 'Blocked' ? '#dd5b72':'#0eab9a'}"></i><div><b>${item[0]}</b><p>${item[1]} · <span class="status ${item[3] === 'Blocked' ? 'status-rose':'status-good'}" style="vertical-align:middle;padding:2px 5px">${item[3]}</span></p><time>${item[2]}</time></div></div>`).join('')}</div>`; }
function renderAudit() { return `${heading('Audit trail', 'A complete record of important actions.', 'Searchable, immutable logs support accountability and investigation.', '<button class="button" data-action="export-audit">Export logs</button>')}<section class="card section-card">${renderAuditRows(5)}</section>`; }
function renderHelp() { return `${heading('Help center', 'How can we help?', 'Guidance for every step of your placement journey.') }<div class="opportunity-grid"><article class="card opportunity"><div class="upload-icon">✦</div><h3>Improve your resume</h3><p>Learn how ATS scoring works and see what makes a strong placement resume.</p><button class="button button-quiet" data-action="help-resume">Open guide</button></article><article class="card opportunity"><div class="upload-icon">◈</div><h3>Apply with confidence</h3><p>Understand eligibility, applications and what each stage means.</p><button class="button button-quiet" data-action="help-apply">Open guide</button></article><article class="card opportunity"><div class="upload-icon">?</div><h3>Contact the placement cell</h3><p>Get help with a drive, registration or an account concern.</p><button class="button button-quiet" data-action="contact">Contact support</button></article></div>`; }

function openModal(title, body, actions = '<button class="button" data-action="close-modal">Close</button>') { document.getElementById('modal-layer').innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}"><button class="modal-close" data-action="close-modal" aria-label="Close">×</button><h2>${title}</h2>${body}<div class="modal-actions">${actions}</div></div>`; document.getElementById('modal-layer').classList.add('open'); }
function closeModal() { document.getElementById('modal-layer').classList.remove('open'); document.getElementById('modal-layer').innerHTML = ''; }
function toast(message) { const root=document.getElementById('toast-region'); const item=document.createElement('div'); item.className='toast'; item.innerHTML=`<span>✦</span>${escapeHtml(message)}`; root.appendChild(item); setTimeout(()=>item.remove(), 3600); }
function roleModal() { openModal('Switch demo portal', '<p>Explore the role-based experiences specified in the SRS. Demo actions are stored only in this browser.</p><div class="role-options">'+Object.entries(roles).map(([key,role])=>`<button class="role-option" data-action="switch-role" data-role="${key}">${avatar(role.initials,role.className)}<span><strong>${role.label}</strong><small>${role.subtitle}</small></span></button>`).join('')+'</div>'); }

function applyJob(id) { const job=jobById(id); if (!job) return; if (state.applications.some(application => application.jobId === job.id)) return toast('You have already applied to this role.'); if (8.6 < job.minCgpa) return openModal('Eligibility check', `<p>Your current CGPA does not meet the ${job.minCgpa} minimum for this role. Explore a different opportunity or contact the placement cell if you believe this record is incorrect.</p>`); state.applications.unshift({jobId:job.id,status:'Applied',applied:shortDate(),updated:'Just now'}); saveState(); render(); toast(`Application submitted to ${job.company}.`); }
function switchRole(role) { state.role=role; currentView='overview'; saveState(); closeModal(); render(); toast(`Switched to the ${roles[role].label}.`); }
function resolveApproval(id, approved) { const item=state.approvals.find(item => item.id===id); state.approvals=state.approvals.filter(item=>item.id!==id); saveState(); render(); toast(`${item?.name || 'Registration'} ${approved ? 'approved' : 'rejected'} and recorded in the audit trail.`); }
function uploadResume(file) { if (!file) return; const allowed=['application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document']; if (!allowed.includes(file.type) && !/\.(pdf|docx)$/i.test(file.name)) return toast('Use a PDF or DOCX resume.'); if (file.size > 10*1024*1024) return toast('The resume must be 10 MB or smaller.'); state.resumeName=file.name; state.ats=Math.min(92,state.ats+2); saveState(); toast('Resume uploaded. AI analysis is running…'); setTimeout(()=>{ render(); toast(`Analysis complete. Your ATS score is now ${state.ats}.`); }, 900); }

document.addEventListener('click', event => {
  const trigger=event.target.closest('[data-view], [data-action]');
  if (!trigger) return;
  if (trigger.dataset.view) { currentView=trigger.dataset.view; document.getElementById('sidebar').classList.remove('open'); document.getElementById('backdrop').classList.remove('open'); render(); return; }
  const action=trigger.dataset.action;
  if (action==='close-modal') return closeModal();
  if (action==='switch-role') return switchRole(trigger.dataset.role);
  if (action==='apply-job') return applyJob(trigger.dataset.id);
  if (action==='save-job') { const id=Number(trigger.dataset.id); state.savedJobs=state.savedJobs.includes(id)?state.savedJobs.filter(saved=>saved!==id):[...state.savedJobs,id]; saveState(); render(); return toast(state.savedJobs.includes(id)?'Job saved for later.':'Removed from saved jobs.'); }
  if (action==='shortlist') { const id=trigger.dataset.id; state.shortlisted=state.shortlisted.includes(id)?state.shortlisted.filter(saved=>saved!==id):[...state.shortlisted,id]; saveState(); render(); return toast(state.shortlisted.includes(id)?'Candidate shortlisted and logged.':'Candidate removed from shortlist.'); }
  if (action==='approve') return resolveApproval(trigger.dataset.id,true);
  if (action==='reject-approval') return openModal('Reject registration?', '<p>This will keep the account inactive and create an audit record. You can restore access later from the user-management console.</p>', `<button class="button" data-action="close-modal">Cancel</button><button class="button button-danger" data-action="confirm-reject" data-id="${trigger.dataset.id}">Reject registration</button>`);
  if (action==='confirm-reject') { const id=trigger.dataset.id; closeModal(); return resolveApproval(id,false); }
  if (action==='application-detail') { const job=jobById(trigger.dataset.id); return openModal(job.title, `<p>${job.description}</p><p><strong>Current stage:</strong> ${state.applications.find(application=>application.jobId===job.id)?.status || 'Applied'}<br><strong>Next step:</strong> We will notify you as soon as the hiring team updates your application.</p>`); }
  if (action==='show-notifications') return toast('All notifications are marked as read.');
  if (action==='sort-jobs') return toast('Opportunities are sorted by your AI match score.');
  if (action==='show-learning') return openModal('Three-week skill plan', '<p><strong>Week 1:</strong> Build a typed React component with TypeScript.<br><strong>Week 2:</strong> Containerize a small project with Docker.<br><strong>Week 3:</strong> Deploy it to AWS and add the outcome to your resume.</p>');
  if (action==='calendar') return toast('Interview calendar file prepared for download in the production integration.');
  if (action==='prep') return openModal('Bolt Finance prep plan', '<p>Practice three SQL join scenarios, prepare a concise story about a product decision you influenced, and bring two questions about how the analytics team measures success.</p>');
  if (action==='export-ranking' || action==='export-report' || action==='export-audit') return toast('Your export has been prepared in the production workflow.');
  if (action==='model-details') return openModal('Candidate ranking model', '<p><strong>Version:</strong> ranker-v1.9<br><strong>Validation accuracy:</strong> 86.4%<br><strong>Last reviewed:</strong> 31 Jul 2026</p><p>The model excludes protected characteristics and produces an auditable factor breakdown for each score.</p>');
  if (action==='new-job' || action==='edit-job') return openModal(action==='new-job'?'Create a job':'Edit job', '<p>Job posting fields include title, description, eligibility rules, required skills, package, location, deadline and drive assignment. This MVP presents the workflow; connect the form to the secured jobs API for production.</p>');
  if (action==='new-drive') return openModal('Create placement drive', '<p>Define the company, dates, eligible departments, passing year, minimum CGPA and allowed backlogs. Eligible students will be notified automatically after publishing.</p>');
  if (action==='filter-approvals') return toast('Showing all pending student and recruiter approvals.');
  if (action==='refresh-health') return toast('System health refreshed. All critical services are operational.');
  if (action==='new-user' || action==='manage-user') return openModal(action==='new-user'?'Add platform user':'Manage user access', '<p>In production, user lifecycle actions require role validation, MFA confirmation for administrators and immutable audit logging.</p>');
  if (action==='help-resume'||action==='help-apply'||action==='contact') return openModal(action==='contact'?'Contact the placement cell':'Placement guide', action==='contact'?'<p>Email placement@campus.edu or visit the placement cell between 10 AM and 4 PM on weekdays.</p>':'<p>This guide will be connected to the knowledge base in the production version. For now, use the interactive resume studio and application tracker to explore the workflow.</p>');
});

document.addEventListener('input', event => { if (event.target.id==='job-search') { const query=event.target.value.trim().toLowerCase(); document.getElementById('opportunity-grid').innerHTML=jobs.filter(job=>`${job.title} ${job.company} ${job.skills.join(' ')}`.toLowerCase().includes(query)).map(renderJobCard).join('') || '<div class="card empty-state" style="grid-column:1/-1"><h2>No roles found</h2><p>Try a skill, company or job title instead.</p></div>'; } });
document.addEventListener('change', event => { if (event.target.id==='resume-input') uploadResume(event.target.files[0]); });
document.getElementById('role-switch').addEventListener('click', roleModal);
document.getElementById('profile-button').addEventListener('click', roleModal);
document.getElementById('notification-button').addEventListener('click', ()=>toast('You have 3 new placement updates.'));
document.getElementById('search-button').addEventListener('click', ()=>{ currentView='opportunities'; render(); setTimeout(()=>document.getElementById('job-search')?.focus(),0); });
document.getElementById('menu-button').addEventListener('click', ()=>{ document.getElementById('sidebar').classList.add('open'); document.getElementById('backdrop').classList.add('open'); });
document.getElementById('backdrop').addEventListener('click', ()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('backdrop').classList.remove('open'); });
document.getElementById('modal-layer').addEventListener('click', event=>{ if(event.target.id==='modal-layer') closeModal(); });

render();
