export type Item = [string, string, string]; // icon, title, desc
export type Block =
  | { t: 'features'; title: string; sub?: string; items: Item[]; cols?: 2 | 3 | 4 }
  | { t: 'split'; title: string; sub?: string; items: [string, string][] }
  | { t: 'steps'; title: string; sub?: string; items: [string, string][] }
  | { t: 'stats'; title: string; sub?: string; items: [string, string][] }
  | { t: 'cards'; title: string; sub?: string; items: [string, string, string?][] }
  | { t: 'faq'; title: string; items: [string, string][] }
  | { t: 'compare'; title: string; sub?: string; cols: [string, string]; rows: [string, string, string][] }
  | { t: 'prose'; title?: string; html: string }
  | { t: 'cta'; title: string; sub?: string };
export type PageDef = { title: string; eyebrow?: string; h1: string; sub: string; blocks: Block[]; legal?: boolean };

const cta = (title = 'Get better answers to tough questions', sub?: string): Block => ({ t: 'cta', title, sub });

export const PAGES: Record<string, PageDef> = {
  'tax-research': {
    title: 'Tax Research', eyebrow: 'Platform', h1: 'Go from question to defensible answer in seconds',
    sub: 'Ask a tax question in plain language and get a structured, sourced analysis you can verify, refine and turn into client-ready work.',
    blocks: [
      { t: 'features', title: 'Research that feels like talking to a colleague', cols: 2, items: [
        ['search', 'Conversational by design', 'Describe the facts the way you would to a senior colleague. Follow up, narrow the issue and change direction without starting over.'],
        ['book', 'Sources you can open', 'Answers are grounded in live web sources. Every citation links out so you can read the passage before you rely on it.'],
        ['file', 'Bring in client files', 'Attach PDFs and text documents. TaxScholar reads them alongside your question so the answer reflects your client’s actual facts.'],
        ['globe', 'Federal, state and international', 'Choose the jurisdiction focus for each question, from federal code and IRS guidance to state conformity and treaty positions.'],
        ['pen', 'Memos and emails in one click', 'Convert any answer into a client memo, a file note or a plain-English email without retyping the analysis.'],
        ['clock', 'A history you can search', 'Every research thread is saved to your workspace so you can return to a conclusion months later and see exactly how you got there.'],
      ] },
      { t: 'split', title: 'Answers structured for review', sub: 'Each response follows a consistent shape so a reviewer can scan it in seconds.', items: [
        ['Short answer first', 'The conclusion leads, with the level of confidence and the single biggest caveat stated plainly.'],
        ['Analysis and authority', 'The reasoning is laid out step by step, tied to the statutes, regulations, rulings and cases that support each step.'],
        ['Open issues and next steps', 'Facts to confirm, positions that could be challenged and the follow-up questions worth asking next.'],
        ['Sources list', 'A deduplicated list of citations with links, so you can verify before you send.'],
      ] },
      { t: 'faq', title: 'Your questions, answered', items: [
        ['Can I rely on the answer without checking it?', 'No. TaxScholar is a research assistant. It accelerates finding and organizing authority, but a qualified professional must review every conclusion and its sources before it is used for a client.'],
        ['What happens to the files I upload?', 'Files are stored in a private bucket scoped to your account. Only you can access them, and you can delete them at any time from your library.'],
        ['Does it cover state tax questions?', 'Yes. Select State or International as the focus, and mention the specific jurisdictions in your question for the most precise results.'],
      ] },
      cta(),
    ],
  },
  'agentic-workflows': {
    title: 'Agentic Workflows', eyebrow: 'New', h1: 'The future of tax work starts here',
    sub: 'Pre-built workflows that take the facts you provide and produce partner-ready first drafts, so you never start from a blank page.',
    blocks: [
      { t: 'steps', title: 'Never start from zero', items: [
        ['Get a head start', 'Pick the workflow that matches the job and answer a few focused questions about the client and the facts.'],
        ['Tailor to your clients', 'Add the specifics: entity type, jurisdiction, tax year, the story so far. The draft is shaped around them.'],
        ['Put TaxScholar to work', 'The workflow researches, analyzes and drafts in one pass, producing a structured deliverable with issues flagged.'],
        ['Review, refine, and hit reply', 'Edit, export to Word or print, and send. Your judgment is the last step, exactly where it belongs.'],
      ] },
      { t: 'features', title: 'Built to handle the tax work already on your plate', cols: 3, items: [
        ['file', 'Tax return review', 'A reviewer’s checklist of risk areas, missing facts and positions worth a second look, tailored to the return type.'],
        ['mail', 'Notice response', 'Analyze an IRS or state notice and draft a response letter with the supporting position and a document checklist.'],
        ['scale', 'Engagement letter', 'Draft a scoped engagement letter with clear deliverables, assumptions and limitations of the work.'],
        ['globe', 'SALT nexus memo', 'Assess multi-state nexus exposure from sales, payroll and property facts, with registration next steps.'],
        ['pen', 'Client email', 'Turn technical analysis into a clear, courteous client email that explains the outcome and what happens next.'],
        ['brain', 'Research memo', 'Convert a tax question into a formal memo with issue, facts, authority, analysis and conclusion sections.'],
      ] },
      { t: 'features', title: 'Proven processes. Review-ready outputs.', cols: 2, items: [
        ['layers', 'Consistent structure', 'Every workflow produces the same predictable sections so reviews are faster and quality is uniform across your team.'],
        ['check', 'Flags what it does not know', 'Missing facts and assumptions are called out explicitly rather than glossed over, so nothing slips through silently.'],
        ['file', 'Saved to your library', 'Every deliverable is stored in your workspace, ready to reopen, edit, copy or export.'],
        ['lock', 'Private to you', 'Inputs and outputs are scoped to your account with row-level security. Nobody else can read them.'],
      ] },
      cta('See what you’ve been missing'),
    ],
  },
  'how-it-works': {
    title: 'How it works', eyebrow: 'Platform', h1: 'Tired of researching like it’s 1999?',
    sub: 'Spend less time searching and more time advising. Here is how TaxScholar takes you from tax question to answer, and where those answers come from.',
    blocks: [
      { t: 'features', title: 'Spend less time searching, more time advising', cols: 2, items: [
        ['search', 'Just ask', 'No Boolean strings, no keyword guessing. Ask the question in the words you would use with a client.'],
        ['gauge', 'Instant, defensible answers', 'Receive a structured analysis in seconds, with the authority behind each conclusion.'],
        ['book', 'Sources you can verify', 'Citations link to the underlying material so you can confirm the passage and the date.'],
        ['mail', 'Turn tax speak into client speak', 'Translate technical analysis into plain language for the client with one click.'],
      ] },
      { t: 'stats', title: 'Impact traditional tax research tools could only dream of', items: [['1', 'Place for research, files and drafting'], ['6', 'Workflow templates built in'], ['0', 'Boolean search strings required']] },
      { t: 'features', title: 'Features that feel like they were made for you', cols: 2, items: [
        ['book', 'Source-grounded answers', 'Responses are generated with live web grounding and return the sources used, so you can check the work.'],
        ['file', 'Include relevant client files', 'Attach client documents to a question so the analysis starts from the real facts.'],
        ['layers', 'Projects', 'Group research threads, files and deliverables by client matter to keep everything findable.'],
        ['pen', 'Tax writing', 'Generate memos, letters and emails, then export them as Word, Markdown or print to PDF.'],
      ] },
      { t: 'faq', title: 'Your questions, answered', items: [
        ['Where do the answers come from?', 'TaxScholar uses Google’s Gemini models with live search grounding. Answers cite the web sources the model consulted, which you can open and verify.'],
        ['Is the model making up citations?', 'Grounded citations are returned by the search layer rather than typed by the model, but any AI can still misread a source. Always open and confirm the authority before relying on it.'],
        ['Can I use it for client work?', 'Yes, as a research and drafting aid under professional review. TaxScholar does not provide tax, legal or accounting advice.'],
      ] },
      cta('Tax research you can rely on'),
    ],
  },
  services: {
    title: 'Services', eyebrow: 'New', h1: 'Get expert help with your rollout',
    sub: 'Whether you are a team of one or a growing firm, we help you set up TaxScholar so your people use it from the first week.',
    blocks: [
      { t: 'features', title: 'Support that gets your team using it', cols: 3, items: [
        ['users', 'Onboarding', 'A guided walkthrough of research, files and workflows tailored to your practice areas.'],
        ['book', 'Prompt coaching', 'Practical patterns for asking better questions and getting sharper, better-scoped answers.'],
        ['layers', 'Workflow design', 'Identify the recurring jobs in your practice that deserve a repeatable workflow.'],
        ['chart', 'Adoption reviews', 'A periodic look at how your team uses the platform and where more time can be recovered.'],
        ['lock', 'Security review', 'Walk through how data is stored, isolated and handled so your risk team is comfortable.'],
        ['mail', 'Ongoing support', 'Reach us with questions any time through the contact form and we will respond promptly.'],
      ] },
      { t: 'cta', title: 'Talk to us about your rollout', sub: 'Tell us about your firm and we will recommend where to start.' },
    ],
  },
  security: {
    title: 'Security', eyebrow: 'Trust', h1: 'How TaxScholar protects your data',
    sub: 'Tax work is confidential. TaxScholar is built so your questions, files and deliverables stay yours.',
    blocks: [
      { t: 'features', title: 'Security built into the foundations', cols: 3, items: [
        ['lock', 'Per-account isolation', 'Every record is protected by PostgreSQL row-level security, so queries can only ever return your own data.'],
        ['shield', 'Private file storage', 'Uploads live in a private storage bucket in a folder tied to your user ID. Files are never publicly addressable.'],
        ['layers', 'Encrypted in transit and at rest', 'All traffic uses TLS and data is encrypted at rest by the underlying Supabase and Google Cloud infrastructure.'],
        ['brain', 'Server-side AI calls', 'AI provider keys never reach the browser. Requests are authenticated, validated and rate-limited on the server.'],
        ['check', 'Verified payments', 'Plans are activated by signed payment-provider webhooks, never by a browser redirect. Card data is handled by Stripe.'],
        ['users', 'You control deletion', 'Delete files, threads and deliverables from your workspace whenever you choose.'],
      ] },
      { t: 'split', title: 'What you should know', items: [
        ['AI processing', 'Questions and attached files are sent to Google’s Gemini API to generate answers. Review Google’s API terms and your own professional-confidentiality obligations before uploading client data.'],
        ['No model training by TaxScholar', 'TaxScholar does not use your content to train its own models.'],
        ['Responsible disclosure', 'If you believe you have found a vulnerability, please report it through the contact form and give us a reasonable time to respond before disclosure.'],
        ['Certifications', 'TaxScholar has not yet completed a third-party audit such as SOC 2. We will not claim certifications we do not hold.'],
      ] },
      cta('Questions about security?', 'Send us your security questionnaire and we will answer it honestly.'),
    ],
  },
  'solutions/sole-practitioner': {
    title: 'Sole Practitioners', eyebrow: 'Firm type', h1: 'Get back to the people behind the numbers',
    sub: 'For your clients, tax is personal. Skip the research grind and spend your hours on the conversations that matter.',
    blocks: [
      { t: 'features', title: 'Built for a practice of one', cols: 3, items: [
        ['clock', 'Fast turnaround', 'Answer client questions the same day instead of letting research pile up on your desk.'],
        ['mail', 'Straight talk', 'Explain complex rules in plain English so clients understand their position and trust your advice.'],
        ['book', 'Verifiable answers', 'Back every position with sources you can open, cite in your file, and stand behind.'],
      ] },
      { t: 'steps', title: 'A whole new way to work', items: [['Find an answer', 'Ask the question and get a structured, sourced analysis in seconds.'], ['Explain your work', 'Turn the analysis into a memo or email that shows your reasoning clearly.'], ['Grow client trust', 'Respond faster and with more documentation than clients expect from a small practice.']] },
      { t: 'faq', title: 'Your questions, answered', items: [['Which plan fits a sole practitioner?', 'Solo is designed for one preparer. Professional adds capacity and the full workflow library if you run a busy practice.'], ['Can I cancel any time?', 'Yes. Manage your subscription from the billing page of your workspace.']] },
      cta('Start answering complex questions instantly today'),
    ],
  },
  'solutions/local-firm': {
    title: 'Local Firms', eyebrow: 'Firm type', h1: 'A spare brain for your whole team',
    sub: 'Let TaxScholar take on the grunt work so your people can take on the real work.',
    blocks: [
      { t: 'features', title: 'Why local firms choose TaxScholar', cols: 3, items: [
        ['users', 'Lift every preparer', 'Give junior staff a reliable starting point and senior staff back their review time.'],
        ['layers', 'Consistent work product', 'Workflows produce uniform memos and letters regardless of who runs them.'],
        ['chart', 'Capacity without hiring', 'Absorb busy-season volume without adding headcount.'],
      ] },
      cta(),
    ],
  },
  'solutions/regional-firm': {
    title: 'Regional Firms', eyebrow: 'Firm type', h1: 'The next level for your firm',
    sub: 'Your old tax research tool got you where you are. Now it’s time for a tool that can take your firm further.',
    blocks: [
      { t: 'features', title: 'Scale expertise across offices', cols: 3, items: [
        ['globe', 'Multi-jurisdiction depth', 'Handle federal, multi-state and cross-border questions from one workspace.'],
        ['pen', 'Standardized deliverables', 'Raise the floor on quality with the same structured outputs in every office.'],
        ['gauge', 'Faster reviews', 'Reviewers see issues and open items flagged up front instead of hunting for them.'],
      ] },
      cta(),
    ],
  },
  'solutions/national-firm': {
    title: 'National Firms', eyebrow: 'Firm type', h1: 'Compound your competitive advantage',
    sub: 'Your competitors are already using AI-powered tax research. That advantage compounds every quarter.',
    blocks: [
      { t: 'features', title: 'Enterprise-grade thinking, practical today', cols: 3, items: [
        ['briefcase', 'National tax office leverage', 'Give specialists a faster first pass on novel questions and spend their time on judgment.'],
        ['lock', 'Security you can review', 'Our security page describes exactly how data is isolated and handled.'],
        ['users', 'Rollout support', 'Our services team helps design adoption across practice groups.'],
      ] },
      cta('Talk to us about a firm-wide rollout', 'For larger deployments, contact us to discuss your needs.'),
    ],
  },
  'solutions/advisory': {
    title: 'Advisory', eyebrow: 'Use case', h1: 'Deliver the strategic advice your clients need',
    sub: 'Research alternatives, test positions and explain trade-offs, with sources behind every recommendation.',
    blocks: [
      { t: 'features', title: 'Advisory work, accelerated', cols: 2, items: [
        ['scale', 'Compare alternatives', 'Ask how different structures or elections change the outcome, then pressure-test each path.'],
        ['book', 'Document the position', 'Keep a sourced memo in the file for every recommendation you make.'],
        ['mail', 'Explain it clearly', 'Convert technical analysis into a client-ready summary of options and next steps.'],
        ['globe', 'Cross-border questions', 'Frame international and treaty questions with the right jurisdictional focus.'],
      ] },
      cta(),
    ],
  },
  'solutions/compliance': {
    title: 'Compliance', eyebrow: 'Use case', h1: 'Stay ahead of the busy season rush',
    sub: 'Resolve return questions quickly, review with confidence and respond to notices without the scramble.',
    blocks: [
      { t: 'features', title: 'Compliance without the bottleneck', cols: 3, items: [
        ['file', 'Return review', 'A tailored checklist of risk areas and open facts before anything is filed.'],
        ['mail', 'Notice responses', 'Draft IRS and state notice responses with the supporting position and document list.'],
        ['clock', 'Quick answers', 'Settle the one-off technical question in minutes, not an afternoon.'],
      ] },
      cta(),
    ],
  },
  'solutions/tax-writing': {
    title: 'Tax Writing', eyebrow: 'Use case', h1: 'Keep clients informed at every stage of work',
    sub: 'Turn analysis into the memos, emails and letters that keep clients confident and your file documented.',
    blocks: [
      { t: 'features', title: 'From analysis to the written word', cols: 3, items: [
        ['pen', 'Memos', 'Formal research memos with issue, facts, authority, analysis and conclusion.'],
        ['mail', 'Client emails', 'Warm, clear explanations without the jargon.'],
        ['file', 'Letters and engagement terms', 'Structured letters with clear scope and assumptions.'],
      ] },
      cta(),
    ],
  },
  'solutions/training': {
    title: 'Training', eyebrow: 'Use case', h1: 'Empower your team to do their best work',
    sub: 'Help newer staff learn the reasoning behind the answer, not only the answer itself.',
    blocks: [
      { t: 'features', title: 'A teaching tool as well as a research tool', cols: 3, items: [
        ['book', 'Reasoning, shown', 'Every answer lays out the steps and the authority, so learners see how conclusions are reached.'],
        ['users', 'Learn by following up', 'Encourage staff to keep asking “why” until the rule makes sense.'],
        ['chart', 'Build review habits', 'Teach people to open every source and verify before they rely on it.'],
      ] },
      cta(),
    ],
  },
  about: {
    title: 'About us', eyebrow: 'Company', h1: 'The TaxScholar story',
    sub: 'We are building the research tool tax professionals actually want to open every morning.',
    blocks: [
      { t: 'prose', html: '<p>Tax research is still too slow. Practitioners lose hours to keyword searches, dense databases and tabs that never end, when the real value of their work is judgment: understanding a client’s situation and advising them well.</p><p>TaxScholar exists to give that time back. We combine modern AI with live source grounding so that every answer arrives with the authority behind it, and we connect research to the work that follows: the memo, the notice response, the client email.</p><p>We are intentionally honest about what the technology can and cannot do. TaxScholar is an assistant. It finds, reads and organizes; you decide and sign.</p>' },
      { t: 'cards', title: 'Our values', items: [
        ['Customer focused', 'We build what practitioners need to get through busy season, not what looks impressive in a demo.'],
        ['Honest about limits', 'We say plainly what the product can and cannot do, and we never claim credentials we do not hold.'],
        ['Open to better ideas', 'The best suggestions often come from the people using the product every day.'],
        ['Team over self', 'We win together and share credit generously.'],
        ['Move fast, fix things', 'We ship improvements steadily and correct mistakes quickly.'],
      ] },
      cta('Join us on the journey'),
    ],
  },
  careers: {
    title: 'Careers', eyebrow: 'Company', h1: 'Help us rethink tax research',
    sub: 'We are a small team with a big problem to solve.',
    blocks: [
      { t: 'cards', title: 'How we work', items: [['Small, senior and focused', 'Everyone ships. Few meetings, lots of ownership.'], ['Practitioner-first', 'We stay close to the people who use the product.'], ['Remote-friendly', 'We care about the work, not where it happens.']] },
      { t: 'cta', title: 'Interested in working with us?', sub: 'We do not have open roles listed right now. Send us a note through the contact page and tell us what you would build.' },
    ],
  },
  resources: {
    title: 'Resources', eyebrow: 'Resources', h1: 'Learn how to get more from every research session',
    sub: 'Guides, checklists and explainers for tax professionals adopting AI in their practice.',
    blocks: [
      { t: 'cards', title: 'Explore', sub: 'Start with the topic closest to your practice.', items: [
        ['Tax Research Hub', 'Practical guides on structuring research questions, verifying sources and documenting positions.', '/tax-research-hub'],
        ['Compare: General-purpose AI', 'Why a purpose-built, source-grounded tool differs from a general chatbot.', '/compare/general-purpose-ai'],
        ['Compare: Legacy tax publishers', 'How conversational research compares with keyword-driven databases.', '/compare/legacy-tax-publishers'],
        ['Agentic workflows', 'See the workflow templates available inside the product.', '/agentic-workflows'],
        ['Security overview', 'Exactly how your data is stored, isolated and processed.', '/security'],
        ['Academic access', 'Information for students and faculty.', '/academic-access'],
      ] },
      cta(),
    ],
  },
  'tax-research-hub': {
    title: 'Tax Research Hub', eyebrow: 'Resources', h1: 'The Tax Research Hub',
    sub: 'Working guides for asking better questions and documenting your conclusions.',
    blocks: [
      { t: 'cards', title: 'Guides', items: [
        ['Write a research question that gets a useful answer', 'State the entity, jurisdiction, tax year and the exact facts that could change the answer. Then say what decision the answer will inform.'],
        ['Verify before you rely', 'Open every citation, confirm it is current and applies to your facts, and note anything the answer assumed.'],
        ['Document the position', 'Convert the research into a memo while the reasoning is fresh, and save it with the client file.'],
        ['Using AI under professional standards', 'AI output is a draft. Review it with the same skepticism you would apply to work from a new hire.'],
        ['Handling client confidentiality', 'Redact or minimize identifying data you do not need, and understand where your data is processed.'],
        ['Building repeatable workflows', 'Find the jobs you do every month and standardize them so quality does not depend on who is on the clock.'],
      ] },
      cta(),
    ],
  },
  partners: {
    title: 'Partners', eyebrow: 'Partners', h1: 'Partner with TaxScholar',
    sub: 'We work with associations, training providers and technology companies that serve tax professionals.',
    blocks: [
      { t: 'features', title: 'Ways to partner', cols: 3, items: [
        ['users', 'Associations and communities', 'Bring practical AI tools to your members.'],
        ['book', 'Education and training', 'Collaborate on curricula and continuing-education content.'],
        ['layers', 'Technology integrations', 'Connect TaxScholar with the systems your clients already use.'],
      ] },
      { t: 'cta', title: 'Start a conversation', sub: 'Tell us about your organization through the contact page.' },
    ],
  },
  'academic-access': {
    title: 'Academic Access', eyebrow: 'Education', h1: 'TaxScholar for students and faculty',
    sub: 'Tomorrow’s tax professionals should learn alongside the tools they will use.',
    blocks: [
      { t: 'features', title: 'Supporting tax education', cols: 3, items: [
        ['book', 'In the classroom', 'Let students explore how authority supports a conclusion.'],
        ['pen', 'In research', 'Speed literature and authority gathering for academic projects.'],
        ['users', 'In clinics', 'Support tax clinics serving the public with a reliable first pass.'],
      ] },
      { t: 'cta', title: 'Request academic access', sub: 'Contact us from an institutional email and tell us how you would use TaxScholar.' },
    ],
  },
  'compare/general-purpose-ai': {
    title: 'TaxScholar vs. General-purpose AI', eyebrow: 'Compare', h1: 'TaxScholar vs. general-purpose AI',
    sub: 'A general chatbot can talk about tax. A purpose-built tool is designed to be checked.',
    blocks: [
      { t: 'compare', title: 'Side by side', cols: ['TaxScholar', 'General chatbot'], rows: [
        ['Source grounding', 'Live search grounding with links to sources', 'Often answers from memory without citations'],
        ['Output structure', 'Short answer, analysis, open issues, sources', 'Free-form text'],
        ['Client files', 'Attach and analyze alongside your question', 'Varies by product'],
        ['Workflows', 'Templates for memos, notices, letters and more', 'You write the prompts each time'],
        ['History and projects', 'Saved per client matter in your workspace', 'Chat history only'],
        ['Professional framing', 'Built around review and verification', 'General purpose'],
      ] },
      cta(),
    ],
  },
  'compare/legacy-tax-publishers': {
    title: 'TaxScholar vs. Legacy tax publishers', eyebrow: 'Compare', h1: 'TaxScholar vs. legacy tax publishers',
    sub: 'Traditional databases are deep, but they make you do the reading. TaxScholar does the first pass.',
    blocks: [
      { t: 'compare', title: 'Side by side', cols: ['TaxScholar', 'Legacy database'], rows: [
        ['Search style', 'Ask in plain language', 'Keyword and Boolean queries'],
        ['Time to first answer', 'Seconds', 'Depends on the researcher'],
        ['Drafting', 'Built in', 'Separate tools'],
        ['Pricing', 'Simple monthly plans from $47', 'Often annual contracts'],
        ['Depth of editorial content', 'Grounded on public web authority', 'Licensed editorial libraries'],
      ] },
      { t: 'prose', html: '<p>Be honest about trade-offs: licensed publishers may hold proprietary editorial content that public sources do not. Many practitioners use TaxScholar to speed the first pass and keep a legacy subscription for deep dives.</p>' },
      cta(),
    ],
  },
  'compare/manual-research': {
    title: 'TaxScholar vs. Manual research', eyebrow: 'Compare', h1: 'TaxScholar vs. manual research',
    sub: 'Manual research still has its place. It just should not be where your hours go first.',
    blocks: [
      { t: 'compare', title: 'Side by side', cols: ['TaxScholar', 'Manual'], rows: [
        ['First pass', 'Generated in seconds', 'Hours of reading'],
        ['Documentation', 'Memo generated from the answer', 'Written from scratch'],
        ['Consistency', 'Same structure every time', 'Varies by person'],
        ['Final judgment', 'Yours', 'Yours'],
      ] },
      cta(),
    ],
  },
  privacy: { title: 'Privacy Policy', h1: 'Privacy Policy', sub: 'How TaxScholar collects, uses and protects information.', legal: true, blocks: [{ t: 'prose', html: '<p><strong>Last updated: December 2026.</strong></p><h2>Information we collect</h2><p>Account details (name, email), content you submit (research questions, uploaded files, generated documents), usage data (such as counts of questions asked) and subscription status. Payment card details are handled by Stripe and are never stored by us.</p><h2>How we use it</h2><p>To provide and secure the service, generate AI responses, enforce plan limits, provide support and improve the product.</p><h2>AI processing</h2><p>Your questions and attached files are sent to Google’s Gemini API to generate responses. Avoid uploading information you are not permitted to share with such processors.</p><h2>Retention and deletion</h2><p>You can delete threads, files and documents from your workspace. To delete your account and data, contact us through the contact page.</p><h2>Sharing</h2><p>We use infrastructure providers (Supabase, Google, Stripe, our hosting provider) to run the service. We do not sell personal information.</p><h2>Contact</h2><p>Use the contact page for privacy questions.</p><p><em>This policy is a template and should be reviewed by counsel before launch.</em></p>' }] },
  terms: { title: 'Terms of Use', h1: 'Terms of Use', sub: 'The rules for using TaxScholar.', legal: true, blocks: [{ t: 'prose', html: '<p><strong>Last updated: December 2026.</strong></p><h2>Not professional advice</h2><p>TaxScholar is a research and drafting aid. It does not provide legal, tax or accounting advice. You are responsible for reviewing all output and verifying sources before relying on it.</p><h2>Acceptable use</h2><p>Do not misuse the service, attempt to access others’ data, or upload content you have no right to share.</p><h2>Accounts</h2><p>Keep your credentials secure. You are responsible for activity under your account.</p><h2>Availability and changes</h2><p>The service is provided as is. We may update features and plan limits from time to time.</p><p><em>These terms are a template and should be reviewed by counsel before launch.</em></p>' }] },
  cookies: { title: 'Cookie Notice', h1: 'Cookie Notice', sub: 'How we use cookies.', legal: true, blocks: [{ t: 'prose', html: '<p>TaxScholar uses only essential cookies needed to keep you signed in and secure your session. We do not use advertising cookies.</p>' }] },
  'subscriber-agreement': { title: 'Subscriber Agreement', h1: 'Subscriber Agreement', sub: 'Terms that apply to paid plans.', legal: true, blocks: [{ t: 'prose', html: '<h2>Plans and billing</h2><p>Paid plans are billed through Stripe. A plan activates after payment is confirmed by Stripe.</p><h2>Usage limits</h2><p>Each plan includes a monthly allowance of AI research questions. Limits reset monthly.</p><h2>Cancellation and refunds</h2><p>You may cancel at any time to stop future renewals. Access continues through the paid period. Fees already paid are non-refundable unless required by law.</p><p><em>This agreement is a template and should be reviewed by counsel before launch.</em></p>' }] },
};
