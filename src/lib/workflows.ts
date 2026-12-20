export type Field = { name: string; label: string; type?: 'text' | 'textarea' | 'select'; options?: string[]; placeholder?: string; required?: boolean };
export type Workflow = { id: string; title: string; desc: string; icon: string; grounded: boolean; minPlan: 'solo' | 'pro'; fields: Field[]; instructions: string };

const common: Field[] = [
  { name: 'client', label: 'Client or matter name', placeholder: 'e.g. Harbor Dental LLC', required: true },
  { name: 'jurisdiction', label: 'Jurisdiction(s)', placeholder: 'e.g. Federal; Texas; Ohio', required: true },
  { name: 'year', label: 'Tax year', placeholder: '2025', required: true },
];

export const WORKFLOWS: Workflow[] = [
  { id: 'research-memo', title: 'Research memo', desc: 'Formal memo with issue, facts, authority, analysis and conclusion.', icon: 'pen', grounded: true, minPlan: 'solo',
    fields: [...common, { name: 'issue', label: 'Tax issue / question', type: 'textarea', required: true }, { name: 'facts', label: 'Relevant facts', type: 'textarea', required: true }],
    instructions: 'Write a formal tax research memorandum with sections: Heading (To/From/Date/Re), Issue, Short Answer, Facts, Authority, Analysis, Conclusion, and Open Items. Cite only authority you are confident exists.' },
  { id: 'client-email', title: 'Client email', desc: 'Plain-English email that explains the outcome and next steps.', icon: 'mail', grounded: false, minPlan: 'solo',
    fields: [{ name: 'client', label: 'Client name', required: true }, { name: 'tone', label: 'Tone', type: 'select', options: ['Warm and reassuring', 'Direct and concise', 'Formal'], required: true }, { name: 'conclusion', label: 'Conclusion or analysis to explain', type: 'textarea', required: true }, { name: 'nextSteps', label: 'Next steps / what you need from the client', type: 'textarea' }],
    instructions: 'Write a clear client email with a subject line. Avoid jargon, explain any necessary term in one sentence, state the outcome first, then what the client needs to do and by when. Do not make guarantees.' },
  { id: 'notice-response', title: 'Notice response', desc: 'Analyze an IRS or state notice and draft the response letter.', icon: 'file', grounded: true, minPlan: 'solo',
    fields: [{ name: 'agency', label: 'Agency', type: 'select', options: ['IRS', 'State department of revenue', 'Other'], required: true }, { name: 'noticeType', label: 'Notice type / number', placeholder: 'e.g. CP2000', required: true }, { name: 'year', label: 'Tax year', required: true }, { name: 'summary', label: 'What the notice says', type: 'textarea', required: true }, { name: 'position', label: 'Client facts and your position', type: 'textarea', required: true }],
    instructions: 'Produce: (1) a brief analysis of the notice and the likely issue, (2) a response letter ready for review with placeholders in [brackets] for identifiers, (3) a checklist of supporting documents, (4) the response deadline considerations. Never fabricate notice details not provided.' },
  { id: 'engagement-letter', title: 'Engagement letter', desc: 'Scoped engagement letter with deliverables and limitations.', icon: 'scale', grounded: false, minPlan: 'pro',
    fields: [{ name: 'firm', label: 'Firm name', required: true }, { name: 'client', label: 'Client name', required: true }, { name: 'services', label: 'Services in scope', type: 'textarea', required: true }, { name: 'fees', label: 'Fee arrangement', placeholder: 'e.g. Fixed fee of $2,500' }, { name: 'assumptions', label: 'Key assumptions or exclusions', type: 'textarea' }],
    instructions: 'Draft a professional engagement letter with: Scope of Services, Client Responsibilities, Fees and Billing, Timeline, Limitations and Exclusions, Confidentiality, Termination, and Signature blocks. Flag that the firm should have counsel review the final text.' },
  { id: 'salt-nexus', title: 'SALT nexus memo', desc: 'Multi-state nexus exposure analysis with registration next steps.', icon: 'globe', grounded: true, minPlan: 'pro',
    fields: [{ name: 'client', label: 'Client / entity', required: true }, { name: 'states', label: 'States of concern', placeholder: 'e.g. CA, TX, NY, FL', required: true }, { name: 'activity', label: 'Business activity and sales / payroll / property by state', type: 'textarea', required: true }, { name: 'taxes', label: 'Taxes to consider', type: 'select', options: ['Sales and use', 'Income / franchise', 'Both'], required: true }],
    instructions: 'For each state listed, analyze physical presence and economic nexus thresholds (cite the state authority where known, and state when thresholds should be re-verified), Public Law 86-272 where relevant, exposure estimate drivers, voluntary disclosure options, and registration next steps. Include a summary table.' },
  { id: 'return-review', title: 'Tax return review', desc: 'Reviewer checklist of risk areas and missing facts.', icon: 'check', grounded: false, minPlan: 'pro',
    fields: [{ name: 'returnType', label: 'Return type', type: 'select', options: ['1040', '1120', '1120-S', '1065', '990', 'Estate / trust 1041', 'Other'], required: true }, { name: 'year', label: 'Tax year', required: true }, { name: 'profile', label: 'Taxpayer profile and notable items', type: 'textarea', required: true }, { name: 'concerns', label: 'Specific concerns (optional)', type: 'textarea' }],
    instructions: 'Produce a reviewer checklist grouped by area (income, deductions, credits, basis/capital, state, elections, disclosures and forms). For each item give why it matters and what to verify. End with a list of missing facts and the top 5 audit-risk areas for this profile.' },
];
export const workflowById = (id: string) => WORKFLOWS.find((w) => w.id === id);
