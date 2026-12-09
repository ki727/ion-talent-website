/**
 * Opportunity data model for the ION Talent Opportunities page.
 *
 * All roles default to "Talent Network" status. ION Talent can promote any
 * individual role to "Live Opportunity" by changing its status field.
 * Salary ranges are labelled "Indicative market range" and represent current
 * market guidance for active and upcoming searches, not confirmed client
 * budgets or guaranteed offers.
 */

export type OpportunityStatus = "Talent Network" | "Live Opportunity" | "Paused"

export type OpportunityFunction =
  | "Finance"
  | "Cybersecurity"
  | "Cloud and Infrastructure"
  | "Data and AI"
  | "Enterprise Technology"
  | "Technology"
  | "Technology Sales"
  | "Project and Programme Management"
  | "Engineering and Operations"
  | "HR and People"
  | "Legal and Compliance"
  | "Supply Chain and Procurement"
  | "Transformation and Strategy"

export type EmploymentType = "Permanent" | "Contract" | "Executive Search"

export interface Opportunity {
  id: string
  slug: string
  title: string
  status: OpportunityStatus
  function: OpportunityFunction
  /** Single primary city where this role is based. */
  locationLabel: string
  employmentLabel: string
  employmentTypes: EmploymentType[]
  seniority: string
  /** Concise card summary. */
  description: string
  /** Indicative market salary range — market guidance only. */
  salaryRange: string
  /** Sector or discipline shown on card. */
  sector: string
  /** Detailed overview shown in the role panel. */
  overview: string
  /** Key responsibilities. */
  responsibilities: string[]
  /** Candidate requirements. */
  requirements: string[]
  /** Package notes. */
  packageNotes: string
}

export const FUNCTIONS: OpportunityFunction[] = [
  "Finance",
  "Cybersecurity",
  "Cloud and Infrastructure",
  "Data and AI",
  "Enterprise Technology",
  "Technology",
  "Technology Sales",
  "Project and Programme Management",
  "Engineering and Operations",
  "HR and People",
  "Legal and Compliance",
  "Supply Chain and Procurement",
  "Transformation and Strategy",
]

export const EMPLOYMENT_TYPES: EmploymentType[] = [
  "Permanent",
  "Contract",
  "Executive Search",
]

export const SENIORITIES: string[] = [
  "Specialist",
  "Senior Specialist",
  "Senior",
  "Manager",
  "Senior Manager",
  "Director",
  "VP / Head of",
  "C-Suite / Executive",
]

export const opportunities: Opportunity[] = [
  {
    "id": "senior-information-security-specialist-qatar",
    "slug": "senior-information-security-specialist-qatar",
    "title": "Senior Information Security Specialist – Qatarisation",
    "status": "Talent Network",
    "function": "Cybersecurity",
    "sector": "Financial Services / Information Security",
    "locationLabel": "Doha",
    "employmentLabel": "Permanent",
    "employmentTypes": [
      "Permanent"
    ],
    "seniority": "Senior Specialist",
    "salaryRange": "To be discussed",
    "description": "Information security governance, cyber risk, regulatory compliance and security operations within the financial services sector in Qatar.",
    "overview": "ION Talent is keen to engage with Qatari information security professionals for a Doha-based opportunity within the financial services sector.\n\nThe remit combines security governance, risk and compliance with technical security assurance and operational resilience. It would suit a hands-on specialist with experience protecting enterprise information assets and working with business and technology stakeholders in a regulated environment.",
    "responsibilities": [
      "Develop and maintain information security policies, control frameworks and governance reporting.",
      "Conduct information security risk assessments, third-party security reviews and regulatory gap analyses.",
      "Support incident response, vulnerability management, security testing and remediation activities.",
      "Advise technology and business teams on security controls, data protection and secure project delivery.",
      "Coordinate security awareness initiatives and report security risks and control effectiveness to relevant stakeholders.",
      "Work with internal audit, compliance and technology teams to strengthen security assurance and regulatory alignment."
    ],
    "requirements": [
      "Qatari nationals, in line with the Qatarisation focus of this opportunity.",
      "5–7 years of relevant information security or cybersecurity experience.",
      "Bachelor’s degree in Information Technology, Computer Science, Cybersecurity or a related discipline.",
      "At least one relevant professional certification, such as CISSP, GIAC, CISA or CISM.",
      "Practical knowledge of security frameworks such as ISO 27001, PCI DSS, COBIT or ITIL, with experience in risk and control assessments.",
      "Familiarity with security monitoring, vulnerability assessment, incident response and enterprise security technologies.",
      "Banking or financial services experience and knowledge of Qatar Central Bank requirements are preferred.",
      "Strong stakeholder management and communication skills, with fluency in Arabic and English."
    ],
    "packageNotes": "Compensation and benefits to be discussed."
  },
  {
    id: "business-development-manager-industrial-solutions",
    slug: "business-development-manager-industrial-solutions",
    title: "Business Development Manager – Industrial Solutions",
    status: "Talent Network",
    function: "Technology Sales",
    sector: "Industrial Engineering / Technology Sales",
    locationLabel: "Dammam",
    employmentLabel: "Permanent",
    employmentTypes: [
      "Permanent"
    ],
    seniority: "Manager",
    salaryRange: "To be discussed",
    description: "Technical business development and commercial growth across Saudi Arabia within the industrial engineering and technology sector.",
    overview: "An exciting opportunity within an established multinational engineering and technology organisation with a strong international presence and an extensive portfolio of industrial solutions.\n\nThe opportunity is suited to an ambitious commercial professional looking to drive business growth across Saudi Arabia, develop strategic customer relationships and advance their career within a global engineering environment.",
    responsibilities: [
      "Drive business development and commercial growth across Saudi Arabia.",
      "Identify new market opportunities and develop strategic customer relationships.",
      "Manage complex technical sales engagements and commercial negotiations.",
      "Develop relationships with industrial end users, OEMs and engineering partners.",
      "Collaborate with international technical and commercial teams.",
      "Contribute to regional sales strategies and market development."
    ],
    requirements: [
      "6+ years of technical sales or business development experience.",
      "Background in industrial electrical equipment, power distribution, automation or engineered solutions.",
      "Strong knowledge of the Saudi Arabian industrial market.",
      "Proven track record of revenue generation and customer development.",
      "Degree in engineering or a related technical discipline preferred.",
      "Fluency in English and Arabic."
    ],
    packageNotes: "Compensation and benefits to be discussed."
  },
  {
    id: "business-development-manager-cybersecurity",
    slug: "business-development-manager-cybersecurity",
    title: "Business Development Manager – Cybersecurity",
    status: "Live Opportunity",
    function: "Technology Sales",
    sector: "Cybersecurity / Technology Sales",
    locationLabel: "Dubai",
    employmentLabel: "Permanent",
    employmentTypes: [
      "Permanent"
    ],
    seniority: "Manager",
    salaryRange: "To be discussed",
    description: "Regional business development with a focus on enterprise cybersecurity, compliance and professional assurance services across the GCC.",
    overview: "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced business development professionals specialising in cybersecurity and professional services for this Dubai-based opportunity. The remit focuses on enterprise revenue growth, strategic account development and new business acquisition across the region. A strong network of technology, risk and procurement decision-makers and a demonstrable record of securing complex B2B contracts are particularly valued.",
    responsibilities: [
      "Generate new business and develop strategic accounts across the GCC",
      "Identify opportunities for cybersecurity, information security, compliance and management-system assurance services",
      "Own the commercial sales cycle from prospecting and qualification through proposals, negotiation and contract award",
      "Build relationships with senior technology, risk, compliance and procurement stakeholders across enterprise and public-sector organisations",
      "Maintain an accurate pipeline, revenue forecast and territory plan, working closely with technical and delivery teams"
    ],
    requirements: [
      "12+ years of B2B services sales or business development experience, with evidence of personally winning enterprise contracts",
      "Commercial experience in cybersecurity services, management-system certification, risk advisory, business assurance or IT and cloud consultancy",
      "Familiarity with ISO 27001 and related compliance, information security or independent assurance services",
      "Established GCC customer relationships and a strong track record of new business acquisition and revenue growth",
      "Experience managing complex tenders, commercial proposals, negotiations and CRM-based sales forecasting",
      "Strong communication and stakeholder management skills, with flexibility to travel across the GCC"
    ],
    packageNotes: "Compensation and benefits to be discussed during the recruitment process."
  },
  // ── Finance ──────────────────────────────────────────────────────────────
  {
    id: "cfo-finance-director",
    slug: "cfo-finance-director",
    title: "CFO / Finance Director",
    status: "Talent Network",
    function: "Finance",
    sector: "Finance",
    locationLabel: "Abu Dhabi",
    employmentLabel: "Permanent · Executive Search",
    employmentTypes: ["Permanent", "Executive Search"],
    seniority: "C-Suite / Executive",
    salaryRange: "AED 500,000 – 900,000 per annum",
    description:
      "Executive finance leadership across financial strategy, governance, capital allocation and business performance.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced CFOs and Finance Directors for opportunities in Abu Dhabi. The remit covers financial strategy, reporting, capital allocation, treasury and governance, working closely with executive leadership to drive sustainable growth. Experience leading complex finance functions and advising boards on commercial and investment decisions is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Own the full finance function: reporting, planning, treasury, tax and compliance",
      "Partner with the CEO and board on strategic and commercial decisions",
      "Lead financial transformation, systems modernisation and ERP programmes",
      "Manage investor relations, capital markets and fundraising activity",
      "Build and develop high-performing finance teams across multiple geographies",
    ],
    requirements: [
      "ACA, ACCA, CPA or equivalent professional qualification",
      "Minimum 15 years progressive finance leadership experience",
      "Proven CFO or Finance Director tenure in a comparable organisation",
      "Strong GCC or MENA market exposure highly preferred",
      "Experience operating at board level with external stakeholders",
      "Experience overseeing IFRS reporting, cash flow forecasting, capital allocation and financial controls across multiple entities",
    ],
    packageNotes:
      "Packages are structured as total annual compensation including base, performance bonus, benefits and allowances. Equity and LTIP components apply for certain executive mandates.",
  },
  {
    id: "financial-controller",
    slug: "financial-controller",
    title: "Financial Controller",
    status: "Talent Network",
    function: "Finance",
    sector: "Finance",
    locationLabel: "London",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Senior Manager",
    salaryRange: "Competitive London market package",
    description:
      "Financial control, group consolidation, statutory reporting and governance across complex multi-entity businesses.",
    overview:
      "As part of our ongoing recruitment activity in the UK, ION Talent is keen to engage with experienced Financial Controllers for opportunities in London. The remit covers financial reporting, group consolidation, internal controls and the development of efficient month-end processes. Professionals combining strong technical accounting knowledge with commercial judgement and experience in complex multi-entity environments are particularly encouraged to register. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead month-end close, group consolidation and statutory reporting",
      "Own internal controls, governance and audit relationships",
      "Manage IFRS compliance and external audit processes",
      "Drive finance process improvement and automation",
      "Partner with FP&A and commercial teams on business performance",
    ],
    requirements: [
      "ACA, ACCA, CIMA, CPA or equivalent professional qualification",
      "8+ years in financial control, preferably with Big Four grounding",
      "Strong IFRS knowledge and multi-entity consolidation experience",
      "ERP proficiency (SAP, Oracle or similar)",
      "UK statutory reporting and financial control experience preferred",
      "Practical knowledge of UK GAAP (FRS 102) or IFRS, balance sheet reconciliations and audit readiness",
    ],
    packageNotes:
      "Competitive London-market salary and benefits, depending on employer and experience.",
  },
  {
    id: "fpa-manager-director",
    slug: "fpa-manager-director",
    title: "FP&A Manager / Director",
    status: "Talent Network",
    function: "Finance",
    sector: "Finance",
    locationLabel: "London",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Director",
    salaryRange: "AED 240,000 – 420,000 per annum",
    description:
      "Financial planning, forecasting, scenario modelling and senior commercial business partnering.",
    overview:
      "As part of our ongoing recruitment activity in the UK, ION Talent is keen to engage with experienced FP&A Managers and Directors for opportunities in London. The remit focuses on financial planning, performance reporting, scenario modelling and translating financial data into commercial decisions. Experience partnering with senior stakeholders in growing or complex businesses and improving planning and reporting capability is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead annual planning, rolling forecasts and budget cycles",
      "Build board-quality financial models and scenario analyses",
      "Deliver commercial insights to senior leadership and business units",
      "Manage and develop a team of analysts and business partners",
      "Drive continuous improvement in reporting tools and processes",
    ],
    requirements: [
      "CFA, ACA, ACCA, CPA or CIMA qualified",
      "6+ years in FP&A, commercial finance or business partnering",
      "Advanced financial modelling and Excel or BI tool proficiency",
      "Experience presenting analysis at ExCo or board level",
      "Technology sector or high-growth environment experience preferred",
      "Experience with integrated three-statement models, variance analysis and planning platforms such as Anaplan, Adaptive Planning or equivalent",
    ],
    packageNotes:
      "Competitive base, target bonus 15–25%, full expatriate package for international candidates.",
  },
  {
    id: "tax-audit-compliance",
    slug: "tax-audit-compliance",
    title: "Tax, Audit and Financial Compliance",
    status: "Talent Network",
    function: "Finance",
    sector: "Finance",
    locationLabel: "Riyadh",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Senior Manager",
    salaryRange: "AED 200,000 – 360,000 per annum",
    description:
      "Corporate tax, VAT, internal audit and financial compliance across regulated and complex businesses.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced tax, audit and financial compliance professionals for opportunities in Riyadh. The remit covers tax governance, regulatory reporting, internal controls and the identification and management of financial compliance risks. Practical experience interpreting Saudi regulatory requirements and advising commercial stakeholders is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Manage KSA corporate tax compliance, filings and planning",
      "Lead or support internal audit programmes and control frameworks",
      "Own regulatory reporting, VAT and indirect tax obligations",
      "Engage external auditors and tax advisers",
      "Advise on transfer pricing, cross-border structuring and compliance risk",
    ],
    requirements: [
      "CTA, ADIT, ACA or equivalent tax or audit qualification",
      "5+ years in tax, audit or financial compliance in the GCC",
      "Strong knowledge of KSA ZATCA, VAT and corporate tax regulations",
      "Big Four or major advisory firm background preferred",
      "Knowledge of Zakat and e-invoicing requirements where relevant; CIA, CISA or ACCA beneficial for audit-focused profiles",
    ],
    packageNotes:
      "Market-rate packages with full statutory benefits. Roles span Big Four, boutique advisory and in-house positions.",
  },

  // ── Cybersecurity ────────────────────────────────────────────────────────
  {
    id: "head-cybersecurity-ciso",
    slug: "head-cybersecurity-ciso",
    title: "Head of Cybersecurity / CISO",
    status: "Talent Network",
    function: "Cybersecurity",
    sector: "Cybersecurity",
    locationLabel: "Riyadh",
    employmentLabel: "Permanent · Executive Search",
    employmentTypes: ["Permanent", "Executive Search"],
    seniority: "VP / Head of",
    salaryRange: "AED 420,000 – 750,000 per annum",
    description:
      "Enterprise cybersecurity strategy, operational resilience, security governance and executive risk leadership.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced CISOs and Heads of Cybersecurity for opportunities in Riyadh. The remit covers enterprise security strategy, operational resilience, security operations and board-level risk governance. Senior leaders with a record of building security functions and delivering transformation in complex or regulated environments are particularly encouraged to register. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Define and own the enterprise cybersecurity strategy and roadmap",
      "Build, lead and mentor a high-performing security function",
      "Manage security operations, threat intelligence and incident response",
      "Oversee GRC, regulatory compliance and risk reporting to the board",
      "Drive security architecture across cloud, on-premises and OT environments",
    ],
    requirements: [
      "CISSP, CISM or equivalent senior security qualification",
      "12+ years in cybersecurity, with at least 4 in a senior leadership role",
      "Demonstrated board-level engagement and stakeholder management",
      "Broad technical depth across SOC, architecture, GRC and IAM",
      "Experience in regulated industries or critical national infrastructure preferred",
      "Experience aligning security programmes with Saudi NCA ECC, ISO 27001 or NIST CSF; familiarity with SAMA requirements where applicable",
    ],
    packageNotes:
      "Executive packages include substantial base, performance bonus, housing, schooling and medical. Equity upside available for technology company mandates.",
  },
  {
    id: "cybersecurity-architect",
    slug: "cybersecurity-architect",
    title: "Cybersecurity Architect",
    status: "Talent Network",
    function: "Cybersecurity",
    sector: "Cybersecurity",
    locationLabel: "Amsterdam",
    employmentLabel: "Permanent · Contract",
    employmentTypes: ["Permanent", "Contract"],
    seniority: "Senior Specialist",
    salaryRange: "AED 280,000 – 480,000 per annum",
    description:
      "Enterprise and cloud security architecture, zero-trust design and security-by-design delivery.",
    overview:
      "As part of our ongoing recruitment activity in Europe, ION Talent is keen to engage with experienced Cybersecurity Architects for opportunities in Amsterdam. The remit focuses on secure enterprise and cloud architecture, risk-based technology design and integrating security controls into transformation programmes. Experience translating business and regulatory requirements into practical, scalable security solutions is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Design and own security architecture for enterprise and cloud environments",
      "Develop security standards, patterns and reference architectures",
      "Evaluate security tools and technologies against business requirements",
      "Engage with delivery teams to embed security by design",
      "Support third-party risk assessments and vendor security reviews",
    ],
    requirements: [
      "CISSP, SABSA, TOGAF or equivalent architecture certification",
      "8+ years in security roles, minimum 4 in an architecture capacity",
      "Deep expertise across cloud security (AWS, Azure or GCP)",
      "Strong understanding of zero-trust, SASE and micro-segmentation",
      "Experience in large-scale enterprise or public sector programmes preferred",
      "Practical knowledge of IAM, network segmentation, threat modelling and cloud-native security controls; CCSP advantageous",
    ],
    packageNotes:
      "Permanent and fixed-term contract options. Contract rates typically USD 120–180 per day equivalent.",
  },
  {
    id: "grc-information-security-manager",
    slug: "grc-information-security-manager",
    title: "GRC and Information Security Manager",
    status: "Talent Network",
    function: "Cybersecurity",
    sector: "Cybersecurity",
    locationLabel: "Riyadh",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Manager",
    salaryRange: "AED 200,000 – 320,000 per annum",
    description:
      "Information security governance, risk management, control assurance and regulatory compliance.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced GRC and Information Security Managers for opportunities in Riyadh. The remit focuses on information security governance, control assurance, risk assessments and regulatory compliance. Professionals with practical experience embedding security frameworks and communicating risk to senior stakeholders are particularly encouraged to register. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Own the information security risk register and control framework",
      "Lead ISO 27001, NIST CSF and regulatory compliance programmes",
      "Conduct risk assessments, gap analyses and maturity reviews",
      "Manage security awareness training and phishing simulation",
      "Prepare board and regulatory risk reporting",
    ],
    requirements: [
      "CISM, CRISC, ISO 27001 Lead Auditor or equivalent",
      "5+ years in information security GRC",
      "Practical knowledge of UAE and KSA regulatory frameworks",
      "Strong written communication and executive reporting skills",
      "Experience with Saudi NCA ECC, ISO 27001 ISMS, control testing and remediation tracking",
    ],
    packageNotes:
      "Competitive package including performance bonus and full medical cover.",
  },

  // ── Cloud and Infrastructure ──────────────────────────────────────────────
  {
    id: "cloud-solutions-architect",
    slug: "cloud-solutions-architect",
    title: "Cloud and Solutions Architect",
    status: "Talent Network",
    function: "Cloud and Infrastructure",
    sector: "Cloud and Infrastructure",
    locationLabel: "Dubai",
    employmentLabel: "Permanent · Contract",
    employmentTypes: ["Permanent", "Contract"],
    seniority: "Senior Specialist",
    salaryRange: "AED 300,000 – 520,000 per annum",
    description:
      "Cloud strategy, landing zone design, hybrid infrastructure and enterprise migration architecture.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Cloud and Solutions Architects for opportunities in Dubai. The remit covers cloud architecture, infrastructure modernisation, secure landing zones and migration planning across enterprise environments. Experience balancing architecture quality, cost, resilience and delivery outcomes is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead cloud architecture design and migration strategy",
      "Produce landing zone designs, solution architectures and technical roadmaps",
      "Evaluate and select cloud technologies, platforms and vendors",
      "Guide application teams on cloud-native patterns and best practices",
      "Own architecture governance and technical risk management",
    ],
    requirements: [
      "AWS Solutions Architect Professional, Azure Expert or GCP Professional equivalent",
      "8+ years in infrastructure or cloud architecture roles",
      "Multi-cloud and hybrid cloud design experience",
      "Strong skills in IaC (Terraform, Pulumi or CDK)",
      "Experience with data centre migration or cloud transformation programmes",
      "Experience with identity, networking, cloud security, FinOps and architecture governance; TOGAF advantageous",
    ],
    packageNotes:
      "Packages reflect current cloud architecture supply shortage in the GCC. Contract options available for 6–12 month engagements.",
  },
  {
    id: "data-centre-infrastructure-director",
    slug: "data-centre-infrastructure-director",
    title: "Data Centre Infrastructure Director",
    status: "Talent Network",
    function: "Cloud and Infrastructure",
    sector: "Cloud and Infrastructure",
    locationLabel: "Abu Dhabi",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Director",
    salaryRange: "AED 380,000 – 620,000 per annum",
    description:
      "Critical infrastructure leadership across data centre delivery, capacity planning and operational resilience.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced data centre infrastructure leaders for opportunities in Abu Dhabi. The remit covers critical infrastructure delivery, capacity planning, facilities operations and technical governance across complex data centre environments. Proven leadership of mission-critical engineering teams and large capital programmes is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead end-to-end delivery of large-scale data centre construction or expansion",
      "Manage critical facilities including power, cooling and physical security",
      "Own vendor, contractor and technical partner relationships",
      "Develop and manage capex budgets and operating cost models",
      "Lead and develop infrastructure operations and engineering teams",
    ],
    requirements: [
      "10+ years in data centre infrastructure, critical facilities or hyperscale delivery",
      "Proven programme leadership for Tier III or Tier IV data centre projects",
      "Deep knowledge of power (UPS, generator, HV), cooling and fire suppression",
      "PMP, CDCP or equivalent certification preferred",
      "International or hyperscale operator experience strongly preferred",
      "Experience with commissioning, redundancy design, uptime standards and capacity planning; Uptime Institute accreditation or CEng advantageous",
    ],
    packageNotes:
      "Senior packages reflect the scarcity of proven data centre delivery talent in the GCC.",
  },

  // ── Data and AI ───────────────────────────────────────────────────────────
  {
    id: "data-engineering-analytics-ai",
    slug: "data-engineering-analytics-ai",
    title: "Data Engineering and Analytics Lead",
    status: "Talent Network",
    function: "Data and AI",
    sector: "Data and AI",
    locationLabel: "Dubai",
    employmentLabel: "Permanent · Contract",
    employmentTypes: ["Permanent", "Contract"],
    seniority: "Senior Manager",
    salaryRange: "AED 320,000 – 540,000 per annum",
    description:
      "Data platform architecture, engineering leadership, analytics enablement and data governance.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Data Engineering and Analytics Leads for opportunities in Dubai. The remit focuses on building scalable data platforms, reliable pipelines and analytics capabilities that support commercial decision-making and AI adoption. Hands-on technical expertise combined with engineering leadership and effective business partnering is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead data engineering team across ingestion, transformation and serving layers",
      "Architect lakehouse or warehouse solutions on Databricks, Snowflake or BigQuery",
      "Own data quality, governance and data catalogue standards",
      "Partner with data science and AI teams on feature engineering pipelines",
      "Drive adoption of analytics and self-service BI across the business",
    ],
    requirements: [
      "8+ years in data engineering or analytics, minimum 3 in a lead or manager role",
      "Strong Python, Spark and SQL skills",
      "Hands-on platform experience with Databricks, Snowflake or BigQuery",
      "Experience with dbt, Airflow or equivalent orchestration",
      "Knowledge of data mesh, DataOps and data governance best practices",
      "Experience with data modelling, pipeline observability, CI/CD and platform cost optimisation; relevant cloud or Databricks certification advantageous",
    ],
    packageNotes:
      "Packages reflect strong market demand, with strong interest from international candidates.",
  },
  {
    id: "ai-ml-engineering-lead",
    slug: "ai-ml-engineering-lead",
    title: "AI and Machine Learning Engineering Lead",
    status: "Talent Network",
    function: "Data and AI",
    sector: "Data and AI",
    locationLabel: "London",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Senior Manager",
    salaryRange: "AED 380,000 – 640,000 per annum",
    description:
      "Production machine learning, generative AI engineering, MLOps and technical team leadership.",
    overview:
      "As part of our ongoing recruitment activity in the UK, ION Talent is keen to engage with experienced AI and Machine Learning Engineering Leads for opportunities in London. The remit covers production ML systems, generative AI applications, model deployment and the development of reliable engineering practices. Leaders who can translate experimentation into measurable product or business outcomes are particularly encouraged to register. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead teams designing, training and deploying production ML and LLM systems",
      "Own MLOps infrastructure, model lifecycle management and observability",
      "Define AI engineering standards, reusable components and evaluation frameworks",
      "Collaborate with product, data and business teams on AI use cases",
      "Contribute to responsible AI governance and risk frameworks",
    ],
    requirements: [
      "7+ years in machine learning or AI engineering, minimum 2 in a leadership role",
      "Strong Python, PyTorch or TensorFlow skills",
      "Experience deploying models at scale on cloud infrastructure",
      "Familiarity with LLM fine-tuning, RAG pipelines and prompt engineering",
      "MSc or PhD in Computer Science, Statistics or related field preferred",
      "Experience with model evaluation, monitoring, reproducibility and responsible deployment; MLflow, Kubernetes or equivalent tooling advantageous",
    ],
    packageNotes:
      "Highly competitive packages reflecting AI engineering talent scarcity. Equity available for growth-stage technology company mandates.",
  },

  // ── Enterprise Technology ─────────────────────────────────────────────────
  {
    id: "sap-programme-director",
    slug: "sap-programme-director",
    title: "SAP Programme Director",
    status: "Talent Network",
    function: "Enterprise Technology",
    sector: "Enterprise Technology / ERP",
    locationLabel: "Riyadh",
    employmentLabel: "Permanent · Contract",
    employmentTypes: ["Permanent", "Contract"],
    seniority: "Director",
    salaryRange: "AED 420,000 – 680,000 per annum",
    description:
      "SAP S/4HANA transformation leadership, programme governance and complex enterprise delivery.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced SAP Programme Directors for opportunities in Riyadh. The remit focuses on enterprise SAP transformation, delivery governance, business readiness and managing complex implementation partners. A track record of delivering multi-workstream SAP programmes and engaging executive stakeholders is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead end-to-end SAP S/4HANA transformation programmes",
      "Manage SI relationships, programme governance and executive reporting",
      "Own scope, budget, schedule and risk across complex multi-workstream programmes",
      "Drive business change management and user adoption",
      "Build and lead high-performing programme delivery teams",
    ],
    requirements: [
      "15+ years in enterprise technology, minimum 5 delivering SAP transformation programmes",
      "Proven track record leading programmes exceeding AED 50M in value",
      "PMP, Prince2 or SAP Activate certified",
      "GCC market experience strongly preferred",
      "Arabic language skills an advantage for Saudi Arabia mandates",
      "Experience with S/4HANA migration, fit-to-standard design, data migration, cutover and business readiness; SAP Activate knowledge advantageous",
    ],
    packageNotes:
      "Packages reflect high programme complexity and KSA market premiums. Contract day rates available for interim mandates.",
  },
  {
    id: "oracle-erp-lead",
    slug: "oracle-erp-lead",
    title: "Oracle ERP and Cloud Lead",
    status: "Talent Network",
    function: "Enterprise Technology",
    sector: "Enterprise Technology / ERP",
    locationLabel: "Dubai",
    employmentLabel: "Permanent · Contract",
    employmentTypes: ["Permanent", "Contract"],
    seniority: "Senior Specialist",
    salaryRange: "AED 320,000 – 520,000 per annum",
    description:
      "Oracle Fusion Cloud and EBS solution leadership, functional design and ERP transformation.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Oracle ERP and Cloud Leads for opportunities in Dubai. The remit covers Oracle platform transformation, functional and technical solution design, integrations and implementation delivery. Professionals who can align complex enterprise requirements with effective Oracle solutions are particularly encouraged to register. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead Oracle Fusion or EBS implementation workstreams",
      "Configure and extend Oracle modules including Finance, SCM and HCM",
      "Own solution design, blueprint, data migration and cutover",
      "Manage client relationships and functional team delivery",
    ],
    requirements: [
      "8+ years in Oracle ERP implementation or architecture",
      "Hands-on experience with Oracle Fusion Cloud preferred",
      "Oracle Cloud certification in at least one functional module",
      "GCC project experience advantageous",
      "Experience with Oracle Integration Cloud, reporting, data migration and testing; Oracle Fusion Cloud certification in relevant modules advantageous",
    ],
    packageNotes:
      "Permanent and contract options. Strong contract market for Oracle resources on active implementations.",
  },

  // ── Technology Sales ───────────────────────────────────────────────────────
  {
    id: "enterprise-saas-sales-director",
    slug: "enterprise-saas-sales-director",
    title: "Enterprise SaaS Sales Director",
    status: "Talent Network",
    function: "Technology Sales",
    sector: "Technology Sales",
    locationLabel: "Dubai",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Director",
    salaryRange: "AED 350,000 – 600,000 OTE per annum",
    description:
      "Enterprise SaaS revenue leadership, strategic accounts, complex sales cycles and commercial team development.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Enterprise SaaS Sales Directors for opportunities in Dubai. The remit covers regional revenue growth, strategic account development, complex enterprise sales cycles and commercial team leadership. A strong record of quota attainment, executive-level relationships and building sustainable sales pipelines is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Own regional new business revenue targets for enterprise software or cloud products",
      "Develop and execute territory and account strategies for the UAE market",
      "Manage full enterprise sales cycles from prospecting to close",
      "Build and lead a high-performing regional sales team",
      "Represent the company at CxO level and at regional industry events",
    ],
    requirements: [
      "8+ years in enterprise software sales, minimum 3 at Director or VP level",
      "Consistent track record of achieving or exceeding annual revenue targets",
      "Experience selling complex SaaS, cloud infrastructure or cybersecurity solutions",
      "Existing GCC executive network across target verticals",
      "Arabic language skills highly advantageous",
      "Experience with enterprise sales methodologies such as MEDDICC or Challenger, CRM forecasting, ARR and pipeline coverage metrics",
    ],
    packageNotes:
      "Base plus uncapped commission OTE. Equity or warrants available for VP-level roles with early-stage vendors.",
  },
  {
    id: "presales-solutions-consultant",
    slug: "presales-solutions-consultant",
    title: "Pre-Sales Solutions Consultant",
    status: "Talent Network",
    function: "Technology Sales",
    sector: "Technology Sales",
    locationLabel: "London",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Senior Specialist",
    salaryRange: "AED 240,000 – 420,000 OTE per annum",
    description:
      "Technical discovery, solution design, demonstrations and enterprise technology sales enablement.",
    overview:
      "As part of our ongoing recruitment activity in the UK, ION Talent is keen to engage with experienced Pre-Sales Solutions Consultants for opportunities in London. The remit bridges technical solution design and commercial engagement, from discovery and demonstrations through proposals and proof-of-concept delivery. Professionals able to articulate technical value to senior business stakeholders are particularly encouraged to register. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead technical discovery, demonstrations and proof-of-concept engagements",
      "Produce proposals, RFP responses and technical architecture documents",
      "Act as the technical bridge between sales and delivery teams",
      "Build reusable demo assets and solution accelerators",
      "Provide feedback to product teams on regional market requirements",
    ],
    requirements: [
      "5+ years in pre-sales, solutions consulting or technical sales support",
      "Expertise in at least one of: cloud, cybersecurity, data or enterprise SaaS",
      "Excellent written and verbal communication skills at executive level",
      "Relevant vendor or platform certifications preferred",
      "Experience with RFP/RFI responses, architecture workshops and technical validation; relevant AWS, Microsoft, Cisco or vendor certification advantageous",
    ],
    packageNotes: "Competitive base plus sales bonus. Full expatriate package for international candidates.",
  },

  // ── Project and Programme Management ──────────────────────────────────────
  {
    id: "technology-programme-director",
    slug: "technology-programme-director",
    title: "Technology Programme Director",
    status: "Talent Network",
    function: "Project and Programme Management",
    sector: "Programme Delivery",
    locationLabel: "Riyadh",
    employmentLabel: "Permanent · Contract",
    employmentTypes: ["Permanent", "Contract"],
    seniority: "Director",
    salaryRange: "AED 420,000 – 700,000 per annum",
    description:
      "Enterprise technology transformation, multi-workstream delivery and executive programme governance.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Technology Programme Directors for opportunities in Riyadh. The remit focuses on delivering complex technology portfolios, aligning vendors and internal teams and ensuring programme outcomes support wider business objectives. Experience managing significant budgets, dependencies and executive-level governance is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead delivery of complex multi-workstream technology transformation programmes",
      "Own programme governance, reporting, risk and issue management",
      "Manage vendor, SI and partner relationships at a senior level",
      "Drive organisational change management and stakeholder engagement",
      "Report directly to CIO, CEO or executive programme boards",
    ],
    requirements: [
      "15+ years in technology delivery, minimum 5 as a Programme Director",
      "Proven track record of delivering programmes over AED 100M in total value",
      "PMP, MSP or Prince2 Practitioner certification",
      "Strong GCC or MENA delivery experience preferred",
      "Experience with portfolio prioritisation, dependency management, financial governance and benefits realisation; MSP or PgMP advantageous",
    ],
    packageNotes:
      "Senior packages reflect programme complexity and GCC demand. Long-term contract options available.",
  },
  {
    id: "pmo-lead",
    slug: "pmo-lead",
    title: "PMO Lead / Head of PMO",
    status: "Talent Network",
    function: "Project and Programme Management",
    sector: "Programme Delivery",
    locationLabel: "Riyadh",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Senior Manager",
    salaryRange: "AED 280,000 – 460,000 per annum",
    description:
      "Portfolio governance, PMO establishment, delivery assurance and executive reporting.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced PMO Leads and Heads of PMO for opportunities in Riyadh. The remit covers portfolio governance, delivery standards, resource planning and clear reporting of programme performance. Experience establishing or improving PMO capability and embedding practical governance frameworks is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Establish and lead the enterprise or divisional PMO function",
      "Define project methodologies, standards, templates and governance frameworks",
      "Implement and manage PPM tools (ServiceNow, Planview, Jira or equivalent)",
      "Produce portfolio dashboards, resource reporting and executive status updates",
      "Coach project managers and build internal delivery capability",
    ],
    requirements: [
      "8+ years in programme management or PMO leadership",
      "PMP, Prince2 or CAPM certified",
      "Experience establishing or maturing a PMO in a comparable organisation",
      "Strong stakeholder management and executive communication skills",
      "Experience with RAID management, capacity planning, benefits tracking and portfolio dashboards; P3O or MoP certification advantageous",
    ],
    packageNotes: "Market-rate permanent packages with full GCC benefits.",
  },

  // ── Engineering and Operations ─────────────────────────────────────────────
  {
    id: "oil-gas-operations-director",
    slug: "oil-gas-operations-director",
    title: "Oil and Gas Operations Director",
    status: "Talent Network",
    function: "Engineering and Operations",
    sector: "Energy and Oil and Gas",
    locationLabel: "Dammam",
    employmentLabel: "Permanent · Executive Search",
    employmentTypes: ["Permanent", "Executive Search"],
    seniority: "C-Suite / Executive",
    salaryRange: "USD 200,000 – 350,000 per annum",
    description:
      "Oil and gas operational leadership, asset integrity, HSE performance and production optimisation.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Oil and Gas Operations Directors for opportunities in Dammam. The remit covers operational performance, asset integrity, production optimisation and leadership of multidisciplinary engineering teams. Experience balancing safety, reliability and commercial outcomes in large-scale energy operations is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Oversee upstream, midstream or downstream operations and production targets",
      "Lead HSE performance, operational integrity and asset management",
      "Drive capital project execution and operational efficiency programmes",
      "Manage large multi-discipline engineering and operations teams",
      "Engage with government bodies, joint venture partners and regulators",
    ],
    requirements: [
      "Engineering degree (Petroleum, Chemical, Mechanical or equivalent)",
      "20+ years in oil and gas operations, minimum 5 at Director level",
      "Proven track record in a senior operations role with an NOC or major IOC",
      "GCC or MENA operational experience strongly preferred",
      "Strong understanding of process safety, reliability and operational risk; NEBOSH, CEng or equivalent professional credentials advantageous",
    ],
    packageNotes:
      "Executive compensation including base, bonus, housing, schooling, flights and medical. USD packages for senior international mandates.",
  },
  {
    id: "engineering-project-manager",
    slug: "engineering-project-manager",
    title: "Engineering Project Manager",
    status: "Talent Network",
    function: "Engineering and Operations",
    sector: "Engineering and Infrastructure",
    locationLabel: "Abu Dhabi",
    employmentLabel: "Permanent · Contract",
    employmentTypes: ["Permanent", "Contract"],
    seniority: "Senior Manager",
    salaryRange: "AED 280,000 – 480,000 per annum",
    description:
      "Capital project delivery, engineering coordination, cost control and commissioning.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Engineering Project Managers for opportunities in Abu Dhabi. The remit focuses on engineering and infrastructure delivery from feasibility and design through construction and commissioning. Experience coordinating multidisciplinary teams, managing contractors and controlling project cost, schedule and risk is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Manage engineering projects from feasibility through to commissioning",
      "Own project scope, cost, schedule, risk and quality",
      "Manage engineering contractors, vendors and site teams",
      "Produce project reporting for clients and senior stakeholders",
      "Ensure HSE compliance and site safety standards",
    ],
    requirements: [
      "Engineering degree plus PMP or Prince2 certification",
      "8+ years engineering project management experience",
      "EPCM or EPC background preferred",
      "GCC site and project delivery experience an advantage",
      "Experience with Primavera P6 or MS Project, project controls, change management and contract administration; FIDIC knowledge advantageous",
    ],
    packageNotes: "Packages include site allowances and project-completion incentives.",
  },

  // ── Supply Chain and Procurement ──────────────────────────────────────────
  {
    id: "supply-chain-director",
    slug: "supply-chain-director",
    title: "Supply Chain Director",
    status: "Talent Network",
    function: "Supply Chain and Procurement",
    sector: "Supply Chain and Logistics",
    locationLabel: "Dammam",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Director",
    salaryRange: "AED 380,000 – 620,000 per annum",
    description:
      "End-to-end supply chain strategy, procurement, demand planning and logistics optimisation.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Supply Chain Directors for opportunities in Dammam. The remit covers procurement, logistics, demand planning, inventory performance and supply chain transformation. Leaders with a proven record of improving service levels, cost efficiency and operational resilience across complex supply networks are particularly encouraged to register. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead end-to-end supply chain strategy across procurement, logistics and distribution",
      "Own inventory optimisation, demand planning and S&OP processes",
      "Drive supply chain digitalisation and technology adoption",
      "Manage supplier relationships and strategic sourcing",
      "Build and develop supply chain teams across multiple markets",
    ],
    requirements: [
      "CIPS, APICS CSCP or equivalent supply chain qualification",
      "12+ years in supply chain leadership",
      "Proven regional supply chain transformation experience",
      "ERP and supply chain platform experience (SAP SCM, Oracle SCM or equivalent)",
      "GCC market knowledge preferred",
      "Experience managing S&OP, supplier performance and inventory working capital; ASCM CSCP or CPIM and MCIPS advantageous",
    ],
    packageNotes: "Competitive packages benchmarked to GCC supply chain market rates.",
  },

  // ── HR and People ──────────────────────────────────────────────────────────
  {
    id: "chro-hr-director",
    slug: "chro-hr-director",
    title: "CHRO / HR Director",
    status: "Talent Network",
    function: "HR and People",
    sector: "HR and People",
    locationLabel: "Dubai",
    employmentLabel: "Permanent · Executive Search",
    employmentTypes: ["Permanent", "Executive Search"],
    seniority: "C-Suite / Executive",
    salaryRange: "AED 480,000 – 780,000 per annum",
    description:
      "Executive people strategy, organisational design, talent management and HR transformation.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced CHROs and HR Directors for opportunities in Dubai. The remit focuses on people strategy, organisational effectiveness, leadership capability, workforce planning and HR transformation. Senior HR leaders who combine commercial understanding with experience developing high-performing people functions are particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Define and deliver the people strategy aligned to business growth",
      "Lead talent acquisition, L&D, total rewards and people operations",
      "Drive HR digitalisation and HRIS modernisation",
      "Own culture, engagement and organisational design",
      "Partner at board and ExCo level on workforce planning",
    ],
    requirements: [
      "CIPD Level 7, SHRM-SCP or equivalent HR qualification",
      "15+ years in HR leadership, minimum 5 at Director or CHRO level",
      "Technology company or high-growth environment experience preferred",
      "Experience leading HR transformation and HRIS implementation",
      "Experience with succession planning, total rewards, employment relations and HR platforms such as Workday or SAP SuccessFactors; UAE labour market knowledge advantageous",
    ],
    packageNotes: "Executive packages. Equity available for technology sector CHRO mandates.",
  },

  // ── Legal and Compliance ───────────────────────────────────────────────────
  {
    id: "general-counsel",
    slug: "general-counsel",
    title: "General Counsel / Head of Legal",
    status: "Talent Network",
    function: "Legal and Compliance",
    sector: "Legal and Compliance",
    locationLabel: "Dubai",
    employmentLabel: "Permanent · Executive Search",
    employmentTypes: ["Permanent", "Executive Search"],
    seniority: "C-Suite / Executive",
    salaryRange: "AED 500,000 – 850,000 per annum",
    description:
      "Senior in-house legal leadership, commercial contracts, corporate transactions and governance.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced General Counsel and Heads of Legal for opportunities in Dubai. The remit covers corporate and commercial legal matters, transactions, governance and strategic legal risk management. Professionals with strong in-house judgement, experience advising executive leadership and the ability to manage complex external stakeholders are particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Provide legal advice across commercial, corporate and regulatory matters",
      "Lead M&A, JV, financing and major contract negotiations",
      "Build and manage in-house legal teams",
      "Liaise with external counsel and regulatory bodies",
      "Advise the board on governance, compliance and legal risk",
    ],
    requirements: [
      "Qualified solicitor, barrister or equivalent in relevant jurisdiction",
      "12+ years post-qualification experience including in-house exposure",
      "Strong M&A, corporate or commercial contracts background",
      "GCC legal experience or UAE/KSA regulatory knowledge preferred",
      "Experience advising on cross-border transactions, corporate governance and regulatory matters; relevant UAE or international practising qualification advantageous",
    ],
    packageNotes: "Executive packages. Total compensation reflects current GCC legal market premiums.",
  },

  // ── Transformation and Strategy ───────────────────────────────────────────
  {
    id: "chief-digital-officer",
    slug: "chief-digital-officer",
    title: "Chief Digital Officer / Head of Digital",
    status: "Talent Network",
    function: "Transformation and Strategy",
    sector: "Digital Transformation",
    locationLabel: "Riyadh",
    employmentLabel: "Permanent · Executive Search",
    employmentTypes: ["Permanent", "Executive Search"],
    seniority: "C-Suite / Executive",
    salaryRange: "AED 600,000 – 1,000,000 per annum",
    description:
      "Digital strategy, platform modernisation, customer experience, AI adoption and business transformation.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced digital transformation leaders for Chief Digital Officer and Head of Digital opportunities in Riyadh. The remit focuses on enterprise-wide digital strategy, technology modernisation, customer experience, AI adoption and business transformation. Senior executives with a demonstrable track record of leading complex transformation programmes and influencing strategic decisions at board level are particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Define and own the digital transformation strategy and roadmap",
      "Lead digital product development, platform modernisation and CX initiatives",
      "Identify and scale AI and automation opportunities across the enterprise",
      "Build and lead cross-functional digital and innovation teams",
      "Partner with technology, marketing and operations to deliver business impact",
    ],
    requirements: [
      "15+ years across technology, digital product and transformation",
      "Proven track record leading enterprise-scale digital transformation",
      "Strong executive presence and board-level communication",
      "P&L accountability for digital business units preferred",
      "GCC or emerging market experience highly valued",
      "Experience defining digital operating models, product portfolios, transformation KPIs and investment priorities; MBA or relevant postgraduate qualification advantageous",
    ],
    packageNotes:
      "Executive packages with significant performance upside. Equity or co-investment available for senior digital mandates.",
  },
  {
    id: "transformation-programme-lead",
    slug: "transformation-programme-lead",
    title: "Business Transformation Programme Lead",
    status: "Talent Network",
    function: "Transformation and Strategy",
    sector: "Transformation and Change",
    locationLabel: "Riyadh",
    employmentLabel: "Permanent · Contract",
    employmentTypes: ["Permanent", "Contract"],
    seniority: "Director",
    salaryRange: "AED 380,000 – 620,000 per annum",
    description:
      "Operating model redesign, strategic change delivery, transformation governance and benefits realisation.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Business Transformation Programme Leads for opportunities in Riyadh. The remit focuses on operating model redesign, strategic change programmes, transformation governance and sustainable business outcomes. Professionals who combine structured problem-solving with practical delivery experience and senior stakeholder engagement are particularly encouraged to register. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Lead complex business transformation programmes across functions and geographies",
      "Define target operating models and transformation roadmaps",
      "Drive change management, stakeholder engagement and communication",
      "Manage programme delivery governance, risk and executive reporting",
      "Build transformation office capability and coach internal change leads",
    ],
    requirements: [
      "12+ years in transformation, strategy consulting or large-scale change delivery",
      "Big Four, MBB or Tier 1 strategy consulting background preferred",
      "Strong operating model design and change management capability",
      "MBA or equivalent advanced degree preferred",
      "Experience with benefits realisation, business case development and organisational change; Prosci, PMP or MSP credentials advantageous",
    ],
    packageNotes: "Senior packages. Day-rate contract options for defined transformation engagements.",
  },

  // ── Additional specialist roles ────────────────────────────────────────────
  {
    id: "head-of-talent-acquisition",
    slug: "head-of-talent-acquisition",
    title: "Head of Talent Acquisition",
    status: "Talent Network",
    function: "HR and People",
    sector: "HR and People",
    locationLabel: "Dubai",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "VP / Head of",
    salaryRange: "AED 320,000 – 520,000 per annum",
    description:
      "Talent acquisition strategy, specialist hiring, workforce planning and recruitment transformation.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Heads of Talent Acquisition for opportunities in Dubai. The remit covers recruitment strategy, specialist hiring delivery, workforce planning, employer branding and recruitment technology. Leaders with a track record of building scalable hiring teams and partnering with senior business stakeholders are particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Own end-to-end talent acquisition strategy and delivery",
      "Build and manage in-house TA teams across technology and business functions",
      "Implement ATS, employer branding and candidate experience programmes",
      "Partner with HRBPs and business leaders on workforce planning",
      "Lead Emiratisation, Saudisation and localisation hiring programmes",
    ],
    requirements: [
      "8+ years in talent acquisition, minimum 3 leading a TA function",
      "Experience building high-volume and specialist hiring programmes",
      "Strong knowledge of GCC labour markets and localisation requirements",
      "ATS implementation and TA technology experience",
      "Experience with recruitment analytics, SLA management, direct sourcing and ATS platforms such as Workday or SAP SuccessFactors; CIPD or SHRM qualification advantageous",
    ],
    packageNotes: "Packages reflect current UAE market demand.",
  },
  {
    id: "treasury-corporate-finance",
    slug: "treasury-corporate-finance",
    title: "Treasury and Corporate Finance",
    status: "Talent Network",
    function: "Finance",
    sector: "Finance",
    locationLabel: "Dubai",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "Senior Manager",
    salaryRange: "AED 240,000 – 400,000 per annum",
    description:
      "Liquidity management, funding strategy, treasury operations and financial risk management.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced treasury and corporate finance professionals for opportunities in Dubai. The remit covers liquidity, funding, financial risk management, banking relationships and capital structure analysis. Professionals with strong analytical skills and experience managing complex treasury environments are particularly encouraged to register. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Manage liquidity, funding and cash management operations",
      "Execute FX hedging, interest rate and commodity risk strategies",
      "Support debt capital markets activity and investor relations",
      "Oversee bank relationship management and credit facility management",
    ],
    requirements: [
      "CFA, ACA or ACT (AMCT) qualification preferred",
      "6+ years in treasury or corporate finance",
      "Bloomberg, Murex or Treasury Management System experience",
      "GCC banking or corporate treasury experience an advantage",
      "Experience with cash flow forecasting, debt covenants, working capital and treasury controls; ACT, CTP, CFA or equivalent credentials advantageous",
    ],
    packageNotes: "Competitive packages. Financial services premium applies for banking-sector roles.",
  },
  {
    id: "devops-platform-engineer",
    slug: "devops-platform-engineer",
    title: "DevOps and Platform Engineer",
    status: "Talent Network",
    function: "Cloud and Infrastructure",
    sector: "Cloud and Infrastructure",
    locationLabel: "London",
    employmentLabel: "Permanent · Contract",
    employmentTypes: ["Permanent", "Contract"],
    seniority: "Senior Specialist",
    salaryRange: "AED 240,000 – 420,000 per annum",
    description:
      "Cloud-native infrastructure, CI/CD, infrastructure as code and developer platform engineering.",
    overview:
      "As part of our ongoing recruitment activity in the UK, ION Talent is keen to engage with experienced DevOps and Platform Engineers for opportunities in London. The remit focuses on cloud-native infrastructure, reliable software delivery, automation and developer experience. Hands-on engineering experience building secure, scalable platforms and improving production reliability is particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Design and maintain CI/CD pipelines, IaC and cloud infrastructure",
      "Build and operate Kubernetes-based platform services",
      "Implement security and compliance controls in delivery pipelines",
      "Drive developer experience improvements and inner-loop optimisation",
    ],
    requirements: [
      "5+ years in DevOps, platform or site reliability engineering",
      "Strong Kubernetes, Terraform, Helm and GitOps toolchain experience",
      "Experience with GitHub Actions, GitLab CI or equivalent",
      "Cloud certifications (AWS, Azure or GCP) preferred",
      "Experience with observability, SLOs, incident response and secrets management; CKA, CKAD or relevant cloud certification advantageous",
    ],
    packageNotes: "Permanent and contract options, with strong interest from international candidates.",
  },
  {
    id: "head-of-risk-compliance",
    slug: "head-of-risk-compliance",
    title: "Head of Risk and Compliance",
    status: "Talent Network",
    function: "Legal and Compliance",
    sector: "Risk and Compliance",
    locationLabel: "Abu Dhabi",
    employmentLabel: "Permanent",
    employmentTypes: ["Permanent"],
    seniority: "VP / Head of",
    salaryRange: "AED 380,000 – 620,000 per annum",
    description:
      "Enterprise risk management, regulatory compliance, financial crime controls and board-level reporting.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Heads of Risk and Compliance for opportunities in Abu Dhabi. The remit focuses on risk governance, regulatory compliance, control assurance and senior stakeholder reporting. Leaders with a record of strengthening risk frameworks within complex regulated organisations are particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Own the enterprise risk management framework and compliance programme",
      "Manage regulatory relationships and filings across relevant jurisdictions",
      "Lead AML, KYC and financial crime compliance functions",
      "Produce board and audit committee risk reporting",
      "Build and develop risk and compliance teams",
    ],
    requirements: [
      "ICA, ACAMS or equivalent risk or compliance qualification",
      "10+ years in risk or compliance, minimum 3 in a leadership role",
      "GCC regulatory framework knowledge (DFSA, ADGM, SAMA, NCA)",
      "Financial services or fintech sector experience preferred",
      "Experience with risk appetite, KRIs, control testing and regulatory examinations; FRM, CAMS or ICA qualifications advantageous",
    ],
    packageNotes:
      "Packages reflect regulatory expertise premium in the GCC financial services market.",
  },

  // ── Technology ────────────────────────────────────────────────────────────
  {
    id: "chief-information-officer-dubai",
    slug: "chief-information-officer-dubai",
    title: "CIO / Chief Information Officer",
    status: "Talent Network",
    function: "Technology",
    sector: "Technology",
    locationLabel: "Dubai",
    employmentLabel: "Permanent · Executive Search",
    employmentTypes: ["Permanent", "Executive Search"],
    seniority: "C-Suite / Executive",
    salaryRange: "Competitive executive package",
    description:
      "Executive technology strategy, enterprise transformation, IT governance and operational modernisation.",
    overview:
      "As part of our ongoing recruitment activity across the GCC, ION Talent is keen to engage with experienced Chief Information Officers for opportunities in Dubai. The remit covers enterprise technology strategy, digital transformation, core platforms, infrastructure, cybersecurity, data and AI across complex business environments. Senior executives with a track record of aligning technology investment with commercial performance, operational resilience and long-term transformation are particularly valued. Profiles are welcomed for confidential consideration for current and upcoming opportunities.",
    responsibilities: [
      "Define and execute enterprise technology and digital strategy aligned with wider business objectives",
      "Advise the CEO, board and executive leadership team on technology investment, transformation and risk",
      "Lead large-scale technology transformation, modernisation and enterprise architecture programmes",
      "Oversee enterprise applications, cloud, infrastructure, cybersecurity, data, AI and technology operations",
      "Lead ERP and core platform transformation across environments such as SAP, Oracle and Microsoft",
      "Establish strong technology governance, cybersecurity, resilience and business continuity frameworks",
      "Manage strategic technology vendors, significant technology budgets and high-performing technology leadership teams",
    ],
    requirements: [
      "Minimum 15 years of progressive technology leadership experience within large or complex organisations",
      "At least 5 years operating as a CIO, CTO, Group Technology Director or equivalent senior technology executive",
      "Proven experience delivering large-scale digital transformation and enterprise technology programmes",
      "Strong leadership experience across cloud, infrastructure, enterprise applications, cybersecurity, data and architecture",
      "Experience overseeing major enterprise platforms such as SAP and/or Oracle and cloud environments such as Microsoft Azure and/or AWS",
      "Strong understanding of enterprise data platforms, analytics, AI, automation and modern technology operating models",
      "Bachelor's degree in Computer Science, Information Technology, Engineering, Business or a related discipline; MBA or relevant postgraduate qualification advantageous",
      "GCC or MENA experience highly preferred, although strong international candidates may also be considered",
      "Experience with IT operating model design, portfolio governance, technology investment cases and service resilience; ITIL or COBIT knowledge advantageous",
    ],
    packageNotes:
      "Compensation and benefits will be discussed with shortlisted candidates and aligned with experience, scope of mandate and market benchmarks.",
  },
]

/** Every distinct primary city currently in use, derived from the data itself. */
export const LOCATIONS: string[] = Array.from(new Set(opportunities.map((o) => o.locationLabel))).sort()

/*
 * roleType / shareable — deliberately derived from the existing `status`
 * field rather than stored as separate data. `status` already encodes the
 * exact same distinction ("Live Opportunity" is the one and only trigger
 * ION Talent uses to promote a role out of the network pipeline), so a
 * second field would just be one more place for the two to drift out of
 * sync. Every helper a page needs — the badge label, the CTA label, and
 * whether sharing/JobPosting markup is allowed — goes through here so the
 * logic lives in one place instead of being repeated at each call site.
 *
 * Safety default: unless a role's status is explicitly "Live Opportunity",
 * it is treated as a network/pipeline role and is never shareable.
 */

/** True only for a role ION Talent has explicitly promoted to a confirmed, live vacancy. */
export function isLiveVacancy(opportunity: Opportunity): boolean {
  return opportunity.status === "Live Opportunity"
}

/** Only genuine live vacancies may be shared publicly or receive JobPosting structured data. */
export function isShareable(opportunity: Opportunity): boolean {
  return isLiveVacancy(opportunity)
}

/** Badge text shown on cards and role-detail pages. */
/** One consistent public-facing label across every opportunity card. */
export function getRoleTypeLabel(_opportunity: Opportunity): string {
  return "ION Talent Network"
}

/** Keep the actual opportunity status intact for application records and internal processing. */
export function getApplicationRoleType(opportunity: Opportunity): string {
  if (opportunity.status === "Live Opportunity") return "Live Vacancy"
  if (opportunity.status === "Paused") return "Paused"
  return "ION Talent Network"
}

/** Primary CTA / submit-button label — matches across the top CTA, sticky CTA and application form. */
export function getApplyCtaLabel(opportunity: Opportunity): string {
  return isLiveVacancy(opportunity) ? "Apply for this Role" : "Submit CV / Register Interest"
}
