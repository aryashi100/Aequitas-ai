export const mockCandidates = [
  {
    id: 'CAND-001',
    role: 'Senior Software Engineer',
    score: 92,
    status: 'Shortlisted',
    fairnessScore: 98,
    tags: ['React', 'Node.js', 'System Design'],
    biasFlags: 0,
  },
  {
    id: 'CAND-002',
    role: 'Product Manager',
    score: 88,
    status: 'Screening',
    fairnessScore: 95,
    tags: ['Agile', 'Roadmapping', 'User Research'],
    biasFlags: 0,
  },
  {
    id: 'CAND-003',
    role: 'Data Scientist',
    score: 95,
    status: 'Interview',
    fairnessScore: 82, // Potential issue here
    tags: ['Python', 'Machine Learning', 'SQL'],
    biasFlags: 1, // Alert
  },
  {
    id: 'CAND-004',
    role: 'Frontend Developer',
    score: 75,
    status: 'Rejected',
    fairnessScore: 99,
    tags: ['Vue', 'CSS', 'JavaScript'],
    biasFlags: 0,
  },
  {
    id: 'CAND-005', // SMOTE Generated
    role: 'Senior Software Engineer',
    score: 89,
    status: 'Screening',
    fairnessScore: 100,
    tags: ['React', 'AWS', 'System Design'],
    biasFlags: 0,
    isSynthetic: true, // Visual indicator
  }
];

export const auditLogs = [
  { time: '10:00 AM', action: 'Data Sanitization Completed', status: 'Success' },
  { time: '10:15 AM', action: 'Four-Fifths Rule Check: Failed (Engineering)', status: 'Warning' },
  { time: '10:16 AM', action: 'Triggering SMOTE Balancer', status: 'Info' },
  { time: '10:20 AM', action: 'Synthetic Profiles Generated (+50)', status: 'Success' },
  { time: '10:25 AM', action: 'Four-Fifths Rule Check: Passed', status: 'Success' }
];

export const fairnessMetrics = [
  { group: 'Group A', selectionRate: 45 },
  { group: 'Group B', selectionRate: 42 },
  { group: 'Group C', selectionRate: 15 }, // Issue: Low selection rate
  { group: 'Group D', selectionRate: 40 },
];

export const mockJobs = [
  { id: 'JOB-101', title: 'Senior Software Engineer', department: 'Engineering', match: 92, tags: ['React', 'Node.js'] },
  { id: 'JOB-102', title: 'Full Stack Developer', department: 'Product', match: 85, tags: ['JavaScript', 'AWS'] },
  { id: 'JOB-103', title: 'Frontend Specialist', department: 'Engineering', match: 78, tags: ['UI/UX', 'CSS'] }
];
