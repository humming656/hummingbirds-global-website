export type Faq = { question: string; answer: string }
export type Step = { title: string; text: string }

export type ServicePage = {
  slug: string
  title: string
  shortTitle: string
  eyebrow: string
  summary: string
  image: string
  alt: string
  deliverables: string[]
  steps: Step[]
  note: string
  faqs: Faq[]
  emailSubject: string
  emailBody: string
}

export const servicePages: ServicePage[] = [
  {
    slug: 'visa-consultancy',
    title: 'Visa Consultancy',
    shortTitle: 'Visa services',
    eyebrow: 'Online advice · Careful file preparation',
    summary: 'Visit, student and work visa guidance built around your real purpose, documents and timeline—not a generic checklist.',
    image: '/images/visa-students.webp',
    alt: 'International students together outside a university building',
    deliverables: [
      'Visit visa purpose, itinerary and supporting-file planning',
      'Student admission, financial evidence and study-plan review',
      'Work visa employment and sponsor-document coordination',
      'Online file review for gaps, inconsistencies and next steps',
    ],
    steps: [
      { title: 'Tell us the real case', text: 'Share your destination, visa type, timeline and current circumstances through the online enquiry.' },
      { title: 'Resolve the gaps first', text: 'We identify missing evidence, inconsistent details and questions that should be answered before submission.' },
      { title: 'Review the organised file', text: 'You see the document structure, supporting narrative and remaining actions before you decide how to proceed.' },
    ],
    note: 'Visa decisions rest with the relevant embassy or immigration authority. We do not promise approval, appointments or processing times.',
    faqs: [
      { question: 'Can everything start online?', answer: 'Yes. Initial advice, case discussion, checklists and file review can all begin remotely.' },
      { question: 'Can I ask for a review before applying?', answer: 'Yes. Choose Online Advice & File Review in the enquiry and explain what you have prepared so far.' },
    ],
    emailSubject: 'Visa consultancy enquiry — website',
    emailBody: 'Name:\n\nVisa type: Visit / Student / Work / File review\n\nDestination:\n\nPreferred timeline:\n\nCurrent situation and documents:\n',
  },
  {
    slug: 'real-estate',
    title: 'Real Estate',
    shortTitle: 'Real estate',
    eyebrow: 'Sale and purchase coordination',
    summary: 'Clear property requirement matching, buyer and seller coordination, and practical attention to the documents and next steps.',
    image: '/images/real-estate.webp',
    alt: 'Contemporary residential property with landscaped gardens',
    deliverables: [
      'Buyer requirement and budget discussion',
      'Seller and property-information coordination',
      'Viewing and inspection coordination',
      'Ownership and transaction-document readiness checks',
    ],
    steps: [
      { title: 'Define the requirement', text: 'Tell us the location, property type, budget and whether you are buying or selling.' },
      { title: 'Coordinate the details', text: 'We organise the available property information, questions, viewing requirements and next actions.' },
      { title: 'Move carefully', text: 'Condition, ownership documents and transaction responsibilities are reviewed before you commit.' },
    ],
    note: 'Our physical office is in progress. Current property enquiries begin online; no public office address is listed yet.',
    faqs: [
      { question: 'Do you handle both buyers and sellers?', answer: 'Yes. The enquiry can begin from either side, with the requirement and available property details made clear first.' },
      { question: 'Can I request a viewing online?', answer: 'Yes. Share the property or requirement first so suitability and viewing coordination can be discussed.' },
    ],
    emailSubject: 'Real estate enquiry — website',
    emailBody: 'Name:\n\nI am: Buying / Selling\n\nPreferred location and budget:\n\nProperty or requirement:\n',
  },
  {
    slug: 'car-sales-purchases',
    title: 'Car Sales & Purchases',
    shortTitle: 'Cars',
    eyebrow: 'Vehicle sourcing · Sale assistance',
    summary: 'Vehicle sourcing, sale and purchase assistance with attention to condition, inspection, ownership documents and a clear process.',
    image: '/images/car-sales.webp',
    alt: 'Premium vehicles displayed inside a modern showroom',
    deliverables: [
      'Vehicle requirement and budget discussion',
      'Seller and buyer coordination',
      'Inspection and condition-review planning',
      'Ownership and transaction-document coordination',
    ],
    steps: [
      { title: 'Describe the vehicle', text: 'Share the make, model, budget and whether you want to buy, sell or source a particular vehicle.' },
      { title: 'Check the essentials', text: 'Condition, inspection requirements, ownership documents and the questions for the other party are clarified.' },
      { title: 'Coordinate the transaction', text: 'Next steps, responsibilities and documentation are kept visible before a decision is made.' },
    ],
    note: 'Our showroom is in progress. Vehicle enquiries currently begin online; no public showroom address is listed yet.',
    faqs: [
      { question: 'Can you help source a specific vehicle?', answer: 'Yes. Include the preferred make, model, year range, budget and any non-negotiable requirements.' },
      { question: 'Can I sell my current vehicle?', answer: 'Yes. Share its basic details, condition, ownership status and clear photos when requested during follow-up.' },
    ],
    emailSubject: 'Car sale or purchase enquiry — website',
    emailBody: 'Name:\n\nI want to: Buy / Sell / Source a vehicle\n\nMake, model and year range:\n\nBudget and location:\n\nVehicle or requirement:\n',
  },
  {
    slug: 'commodity-trading',
    title: 'Commodity Trading',
    shortTitle: 'Commodities',
    eyebrow: 'Research-led · Risk-aware',
    summary: 'Commodity market activity shaped by research, disciplined planning and an honest view of risk—not fixed-return promises.',
    image: '/images/commodities.webp',
    alt: 'Gold bullion bars representing commodity markets',
    deliverables: [
      'Commodity market and instrument discussion',
      'Research and market-context review',
      'Risk, exposure and scenario planning',
      'Clear explanation of assumptions and uncertainties',
    ],
    steps: [
      { title: 'Start with the objective', text: 'The discussion begins with your requirement, market context and the risks you actually understand.' },
      { title: 'Challenge the assumptions', text: 'Research, downside scenarios and exposure are considered before any decision.' },
      { title: 'Keep risk visible', text: 'Market activity is reviewed without presenting certainty, fixed profits or guaranteed outcomes.' },
    ],
    note: 'Commodity markets involve risk. We do not offer guaranteed returns, fixed profits or risk-free trading claims.',
    faqs: [
      { question: 'Do you promise a monthly return?', answer: 'No. Market outcomes cannot be guaranteed, and we do not present fixed-return claims.' },
      { question: 'What should I include in an enquiry?', answer: 'Explain the commodity or market area you want to discuss and the question you are trying to answer.' },
    ],
    emailSubject: 'Commodity trading enquiry — website',
    emailBody: 'Name:\n\nCommodity or market area:\n\nWhat I would like to discuss:\n',
  },
  {
    slug: 'it-software-services',
    title: 'IT & Software Services',
    shortTitle: 'IT & software',
    eyebrow: 'Websites · Apps · Business systems',
    summary: 'Business websites, apps, custom software and restaurant ordering or management systems designed around real workflows.',
    image: '/images/it-services.svg',
    alt: 'Business website, restaurant software and mobile app interfaces',
    deliverables: [
      'Business websites and installable web apps',
      'Custom internal tools and business software',
      'Restaurant ordering and management systems',
      'Enquiry databases, admin dashboards and ongoing improvements',
    ],
    steps: [
      { title: 'Map the workflow', text: 'We start with your customers, daily process, current problems and the result the software must produce.' },
      { title: 'Build the useful core first', text: 'The first release focuses on the main user journey rather than a long list of shallow features.' },
      { title: 'Test and improve', text: 'Desktop, mobile, forms and real workflows are checked before release, then improved in clear iterations.' },
    ],
    note: 'Project scope is agreed around the actual requirement. No inflated feature list is needed to make a useful first release.',
    faqs: [
      { question: 'Can you build restaurant software?', answer: 'Yes. Ordering and management workflows can be shaped around the restaurant’s menu, staff and daily operations.' },
      { question: 'Can an existing website be upgraded?', answer: 'Yes. Share the current website and what you want to add, remove or improve.' },
    ],
    emailSubject: 'IT and software project enquiry — website',
    emailBody: 'Name:\n\nProject type: Website / App / Restaurant software / Other business software\n\nCurrent process or website:\n\nWhat I would like to build or improve:\n',
  },
]

export type DestinationPage = {
  slug: string
  country: string
  city: string
  code: string
  summary: string
  image: string
  alt: string
  focus: string[]
  documents: string[]
  mistakes: string[]
  officialLabel: string
  officialUrl: string
}

export const destinationPages: DestinationPage[] = [
  {
    slug: 'united-kingdom', country: 'United Kingdom', city: 'London', code: 'UK',
    summary: 'Plan a UK visit, study or work file around a clear purpose, consistent evidence and a credible explanation of your circumstances.',
    image: '/images/visa-travel.webp', alt: 'International travel concept with passport and world landmarks',
    focus: ['Visit purpose and realistic itinerary', 'Study admission and financial narrative', 'Work and sponsor-document consistency', 'Home circumstances and previous travel history'],
    documents: ['Passport and travel history', 'Purpose-specific itinerary or admission evidence', 'Financial evidence with an explainable source', 'Employment, business, study or family circumstances'],
    mistakes: ['Generic cover letters that do not match the evidence', 'Unexplained deposits or inconsistent financial information', 'An itinerary that does not fit the applicant’s situation'],
    officialLabel: 'UK Government — coming to the UK', officialUrl: 'https://www.gov.uk/apply-to-come-to-the-uk',
  },
  {
    slug: 'canada', country: 'Canada', city: 'Toronto', code: 'CA',
    summary: 'Prepare a Canadian visitor, study or work application with a coherent purpose, traceable funds and documents that support the whole story.',
    image: '/images/visa-students.webp', alt: 'Students discussing their plans on a university campus',
    focus: ['Clear temporary purpose and timeline', 'Study plan connected to previous education', 'Employment and sponsor evidence where relevant', 'Family, travel and financial consistency'],
    documents: ['Passport and previous visas or refusals', 'Purpose, admission or employment documents', 'Bank evidence and source-of-funds explanation', 'Proof of current responsibilities and circumstances'],
    mistakes: ['Treating a template study plan as a personal explanation', 'Ignoring previous refusals or travel history', 'Submitting financial evidence without explaining how it was built'],
    officialLabel: 'Government of Canada — Immigration and citizenship', officialUrl: 'https://www.canada.ca/en/services/immigration-citizenship.html',
  },
  {
    slug: 'australia', country: 'Australia', city: 'Sydney', code: 'AU',
    summary: 'Build an Australian visit, student or work file that explains genuine intent, personal circumstances and the evidence behind the application.',
    image: '/images/visa-review.webp', alt: 'Visa documents and laptop arranged for an online review',
    focus: ['Genuine purpose and personal circumstances', 'Study or employment logic', 'Financial and sponsorship clarity', 'Consistent forms and supporting statements'],
    documents: ['Passport and travel history', 'Purpose-specific supporting evidence', 'Financial and employment documents', 'Family, education and current responsibility evidence'],
    mistakes: ['Copying a statement that does not reflect the applicant', 'Contradictions between forms and supporting documents', 'Submitting too much evidence without a clear structure'],
    officialLabel: 'Australian Department of Home Affairs', officialUrl: 'https://immi.homeaffairs.gov.au/',
  },
  {
    slug: 'germany', country: 'Germany', city: 'Berlin', code: 'DE',
    summary: 'Prepare German visit, study or work documents with particular attention to purpose, chronology and consistency across the file.',
    image: '/images/visa-work.webp', alt: 'Professionals reviewing employment documents in a meeting',
    focus: ['Visit or employment purpose', 'Education and work chronology', 'Sponsor or host documentation where relevant', 'Clear translations and document organisation'],
    documents: ['Passport and civil documents as applicable', 'Employment, admission or itinerary evidence', 'Financial and accommodation information', 'Supporting letters that match the documentary record'],
    mistakes: ['Unclear gaps in education or employment chronology', 'Host, sponsor and applicant documents telling different stories', 'Unstructured scans or untranslated supporting evidence'],
    officialLabel: 'German Federal Foreign Office — Visa', officialUrl: 'https://www.auswaertiges-amt.de/en/visa-service',
  },
  {
    slug: 'united-arab-emirates', country: 'United Arab Emirates', city: 'Dubai', code: 'AE',
    summary: 'Organise UAE visit or employment documents with accurate personal details, a clear route and realistic expectations about the process.',
    image: '/images/visa-travel.webp', alt: 'Aircraft, passport and destination landmarks for travel planning',
    focus: ['Correct visit or employment route', 'Passport and personal-detail accuracy', 'Sponsor or host information where relevant', 'Attestation and supporting-document coordination'],
    documents: ['Passport and photograph meeting current requirements', 'Purpose-specific host or employer information', 'Travel or employment supporting evidence', 'Attested documents where the route requires them'],
    mistakes: ['Assuming every nationality or profession follows the same route', 'Name or passport-number mismatches across documents', 'Paying anyone who claims to sell an appointment or guarantee a visa'],
    officialLabel: 'UAE Government — Visa and Emirates ID', officialUrl: 'https://u.ae/en/information-and-services/visa-and-emirates-id',
  },
]

export type GuideSection = { heading: string; body: string[]; bullets?: string[] }
export type Guide = { slug: string; title: string; category: string; readTime: string; summary: string; sections: GuideSection[] }

export const guides: Guide[] = [
  {
    slug: 'visit-visa-file-preparation', title: 'How to prepare a visit visa file that makes sense', category: 'Visit visas', readTime: '5 min read',
    summary: 'A practical way to connect your purpose, itinerary, finances and personal circumstances without relying on a generic cover letter.',
    sections: [
      { heading: 'Start with one credible purpose', body: ['A visit file is easier to understand when the main purpose is specific and everything else supports it. Tourism, a family visit and a business trip should not share the same generic narrative.', 'Your itinerary should be realistic for your budget, available leave and previous travel pattern.'], bullets: ['Who is travelling and why?', 'Why these dates and this destination?', 'Who pays, and is that affordable?', 'What responsibilities require the traveller to return?'] },
      { heading: 'Make the evidence agree', body: ['The form, cover letter, bank evidence, employment documents and bookings should tell the same story. More documents do not automatically make a stronger file.', 'Check names, dates, passport numbers, employment details and financial figures before organising the final file.'], bullets: ['Use a short document index', 'Explain unusual deposits or sponsorship', 'Avoid irrelevant or repetitive evidence', 'Keep scans complete and readable'] },
      { heading: 'Review before submission', body: ['Read the application as if you know nothing about the traveller. If an answer cannot be understood from the documents, it probably needs a clearer explanation.', 'Requirements vary by destination and can change. Always confirm the current official checklist before applying.'] },
    ],
  },
  {
    slug: 'student-visa-financial-evidence', title: 'Student visa financial evidence: build a traceable story', category: 'Student visas', readTime: '6 min read',
    summary: 'How to connect admission costs, available funds and the source of those funds with a study plan that belongs to the applicant.',
    sections: [
      { heading: 'Understand the full cost first', body: ['The financial story should reflect the actual tuition, living costs and other relevant expenses—not just the first figure on an admission letter.', 'A sponsor relationship and contribution should be clear rather than hidden inside an unexplained bank balance.'], bullets: ['Tuition and payment schedule', 'Living and accommodation planning', 'Available funds and who controls them', 'A realistic explanation of how the funds accumulated'] },
      { heading: 'Connect money to the study plan', body: ['A study plan should explain why the course fits the applicant’s education, work and future direction. Financial evidence supports that plan; it does not replace it.', 'Large or recent transactions should be explained with supporting evidence where available.'] },
      { heading: 'Keep the documents consistent', body: ['Names, relationships, income figures and sponsor details should agree across letters, bank records and application forms.', 'Official financial requirements differ by destination and may change. Use the current authority guidance for the exact amount and format.'] },
    ],
  },
  {
    slug: 'work-visa-document-consistency', title: 'Work visa documents: remove contradictions before submission', category: 'Work visas', readTime: '5 min read',
    summary: 'A checklist for aligning the applicant, employer, role, chronology and supporting evidence before the file is submitted.',
    sections: [
      { heading: 'Align the role and the applicant', body: ['The employment offer, contract, applicant experience and application forms should make sense together. Job title, duties, employer identity and dates need particular attention.', 'If a role represents a major change, the supporting narrative should explain the connection honestly.'], bullets: ['Employer legal name and contact details', 'Role, duties and employment dates', 'Applicant education and relevant experience', 'Passport and identity-detail consistency'] },
      { heading: 'Check chronology and supporting records', body: ['Create a simple timeline of education, employment and travel. Unexplained gaps or contradictory dates can create avoidable questions.', 'Where the process depends on an approval, resolution or deadline, verify that it remains valid before booking the next step.'] },
      { heading: 'Keep the process honest', body: ['Do not buy an appointment from anyone claiming to sell a slot, and do not assume a previous approval guarantees the final visa decision.', 'Use the current official route for the destination and keep proof of submissions, payments and correspondence organised.'] },
    ],
  },
]

export type CaseNote = { tag: string; title: string; context: string; work: string[]; result: string }
export const caseNotes: CaseNote[] = [
  {
    tag: 'Spain · Work visa coordination',
    title: 'From a favourable resolution to a careful submission plan.',
    context: 'A Spanish national work visa file supported by a favourable UGE resolution required accurate document and deadline coordination.',
    work: ['Resolution and employer documents organised', 'The one-month request deadline identified', 'Consular and appointment next steps reviewed'],
    result: 'The favourable resolution and the correct submission route were documented clearly. This case note does not claim that a visa was issued.',
  },
  {
    tag: 'Belgium · Application coordination',
    title: 'Two files coordinated through dispatch and passport collection.',
    context: 'Two Belgium applications needed submission tracking and clear coordination through the final collection step.',
    work: ['Application packs and dispatch details coordinated', 'Collection instructions checked', 'Passports collected at VFS Islamabad on 19 October 2026'],
    result: 'The dispatch and passport-collection process was completed. Collection is not presented as evidence of a visa decision.',
  },
  {
    tag: 'Hummingbirds · Digital platform',
    title: 'A multi-business website built around real enquiries.',
    context: 'Hummingbirds needed one credible home for five different businesses without making the company look like a generic consultancy.',
    work: ['Five service divisions with distinct enquiry routes', 'Responsive British-green editorial design', 'Installable PWA, Gmail handoff and secure full-stack development'],
    result: 'A live, mobile-friendly company website that can be installed as an app and improved through structured content and code updates.',
  },
]
