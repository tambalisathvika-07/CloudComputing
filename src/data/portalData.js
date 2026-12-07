export const portalStudent = {
  name: 'Tambali Sathvika',
  rollNo: '24102A030126',
  section: 'CSE - DS 2',
  university: 'Mohan Babu University',
  photo: '/student-default.jpg',
  dsLabLiveUrl: 'https://data-science-lab-lake.vercel.app/'
};

export const cloudCourseInfo = {
  university: 'MOHAN BABU UNIVERSITY',
  location: 'Sree Sainath Nagar, Tirupati 517 102',
  school: 'School of Computing',
  department: 'Department of Data Science (DS)',
  courseCode: '22IT102003',
  courseTitle: 'Cloud Computing',
  credits: { L: 3, T: '-', P: 2, S: '-', C: 4 },
  yearSemester: 'III B.Tech & VI Semester',
  contactHours: '45 Hours',
  instructor: 'Mr. S. Bosubabu',
  instructorEmail: 'bosubabu.s@mbu.asia',
  academicYear: '2025-26',
  dateOfIssue: '07.12.2026',
  description:
    'This course provides a detailed discussion on Fundamental Cloud Computing and Virtualization, Understanding Cloud Models and Architectures, Understanding Cloud Services, Applications and Capacity Planning, Exploring Platform as a Service (PaaS) and Exploring Infrastructure as a Service (IaaS).'
};

export const cloudUploadedPdfs = [
  {
    id: 'pdf-notes',
    title: 'Cloud Computing Complete Lecture Notes (Units I – V)',
    subtitle: '77 Pages • Full Study Material with Diagrams, Tables & AWS/Azure/GCP Guides',
    fileSize: '2.87 MB • PDF',
    url: '/cloud/Cloud_Computing_Complete_Notes.pdf',
    fileName: 'Cloud_Computing_Complete_Notes.pdf'
  },
  {
    id: 'pdf-handout',
    title: 'MBU Course Handout — 22IT102003 (Cloud Computing)',
    subtitle: '11 Pages • Syllabus, POs/PSOs/COs, 12 Lab Exercises, Delivery Schedule & Evaluation',
    fileSize: '410 KB • PDF',
    url: '/cloud/Cloud_Computing_Course_Handout_22IT102003.pdf',
    docUrl: '/cloud/Cloud_Computing_Course_Handout_22IT102003.doc',
    fileName: 'Cloud_Computing_Course_Handout_22IT102003.pdf'
  }
];

export const cloudCourseOutcomes = [
  { code: 'CO1', text: 'Demonstrate knowledge on basic concepts and terminologies of Cloud Computing and Virtualization.' },
  { code: 'CO2', text: 'Demonstrate knowledge on Cloud deployment models, Service models and Architectures.' },
  { code: 'CO3', text: 'Analyze Cloud services, Applications and Capacity Planning.' },
  { code: 'CO4', text: 'Use different PaaS application frameworks to construct Cloud applications.' },
  { code: 'CO5', text: 'Develop web applications through Google, Microsoft and Amazon web services as per societal needs.' },
  { code: 'CO6', text: 'Work independently or in teams to construct Cloud applications and present with effective communication.' }
];

export const cloudModules = [
  {
    id: 'mod-1',
    number: 'Module 1',
    periods: '10 Periods',
    co: 'CO1',
    title: 'Fundamental Cloud Computing and Virtualization',
    topics: [
      'Cloud Computing Origin & History (Utility computing 1961, ARPANET 1969, Salesforce, AWS 2002, EC2 2006)',
      'Definitions by Gartner (2008), Forrester Research, and NIST (2011)',
      'Business Drivers, Technology Innovations & Cloud Enabling Technologies',
      'Data Access & Integration: APIs, Web Interfaces, CLI, IAM, Encryption & Integration Patterns',
      'Basic Concepts: IT Resources, On-Premise vs Cloud, Horizontal vs Vertical Scaling',
      'Deployment Models: Private Cloud, Community Cloud, Public Cloud & Hybrid Cloud',
      'Virtualization & Hypervisors: Type 1 (Bare-Metal: ESXi, Hyper-V, Xen) vs Type 2 (Hosted: VirtualBox, Workstation)',
      'Hypervisor Reference Model (Dispatcher, Allocator, Interpreter) & Case Studies (Xen Domain 0/U, VMware, Hyper-V)',
      'Parallelization (Task, Data, Pipeline, MapReduce, Spark, Dask, Flink) & Cloud Resource Management'
    ]
  },
  {
    id: 'mod-2',
    number: 'Module 2',
    periods: '08 Periods',
    co: 'CO2',
    title: 'Understanding Cloud Models and Architectures',
    topics: [
      'Cloud Models: NIST Model & Cloud Cube Model',
      'Deployment Models: Public, Private, Hybrid and Community Cloud Architecture',
      'Cloud Service Models Comparison: IaaS vs PaaS vs SaaS (Focus, User Control, Scalability, Management)',
      'Cloud Computing Stack: Composability, Infrastructure, Platforms, Virtual Appliances & Protocols',
      'Service Oriented Architecture (SOA) & 7 Key Principles (Loose Coupling, Reusability, Composability, Abstraction, Autonomy, Discoverability, Interoperability)',
      'Elastic Computing & On-Demand Computing (Dynamic Provisioning, Pay-Per-Use, SLAs)',
      'Connecting to the Cloud: Jolicloud Netbook OS & Chromium OS (Browser as an Operating System)'
    ]
  },
  {
    id: 'mod-3',
    number: 'Module 3',
    periods: '09 Periods',
    co: 'CO3',
    title: 'Understanding Cloud Services, Applications and Capacity Planning',
    topics: [
      'SaaS Delivery Model, Multi-Tenancy, Characteristics, Benefits & Enterprise Examples',
      'Open SaaS & SOA Integration with Enterprise Service Bus (ESB) and Salesforce CRM',
      'Identity as a Service (IDaaS): SSO, SAML, OAuth, OpenID Connect, MFA, RBAC (Okta, Azure AD, Ping Identity)',
      'Compliance as a Service (CaaS): GDPR, HIPAA, PCI DSS, Regulatory Audits & AWS Compliance Center',
      'Capacity Planning & Baseline Measurements (Page Views / Hits per second & Database Transactions)',
      'System Metrics (CPU, Memory RAM, Disk, Network) & RRDTool / LAMP Performance Monitoring Tools'
    ]
  },
  {
    id: 'mod-4',
    number: 'Module 4',
    periods: '10 Periods',
    co: 'CO4',
    title: 'Exploring Platform as a Service (PaaS)',
    topics: [
      'PaaS Application Frameworks: Drupal CMS, Eccentex AppBase 3.0, Squarespace, WaveMaker & Wolf Frameworks',
      'Google Web Services PaaS: Google App Engine (GAE), Cloud Functions, Cloud Run & Firebase',
      'Microsoft Cloud Services PaaS: Azure App Service, Azure Functions, AKS, Azure SQL Database, Cosmos DB & Azure AD',
      'Windows Azure Architecture: AppFabric Service Bus & Access Control, Azure CDN & SQL Azure',
      'Windows Live Services: Live Essentials, Live Home & Live for Mobile'
    ]
  },
  {
    id: 'mod-5',
    number: 'Module 5',
    periods: '08 Periods',
    co: 'CO5',
    title: 'Exploring Infrastructure as a Service (IaaS)',
    topics: [
      'Understanding Amazon Web Services (AWS): Compute, Storage, Database, Networking, Security & AI/ML Services',
      'Working with Amazon EC2: Instance Types, AMIs, Pricing Models (On-Demand, Reserved, Spot), Security Groups, SSH & PuTTY',
      'Amazon Elastic Block Store (EBS): Persistent Volumes, Snapshots, KMS Encryption & Volume Types (gp2/gp3, io1/io2, st1, sc1)',
      'Amazon Simple Storage Service (S3): 11-9s Durability, Storage Classes (Standard, IA, Glacier, Deep Archive) & S3 Select',
      'Amazon SimpleDB CLI Operations & Amazon Relational Database Service (RDS)',
      'Decision Tree for Choosing an AWS Database Service (RDS, Aurora, DynamoDB, Redshift, ElastiCache, Neptune, Timestream, QLDB)'
    ]
  }
];

export const cloudExperientialExercises = [
  {
    no: '01',
    title: 'Ubuntu VM on VirtualBox (IaaS)',
    task: 'Create a Virtual Machine on Virtual Box with Ubuntu 14 LTS files, 2GB RAM and 200GB Hard Disk configuration through Infrastructure as a Service (IaaS).'
  },
  {
    no: '02',
    title: 'Windows VM on Virtual PC (IaaS)',
    task: 'Create a Virtual Machine on Virtual PC with Windows, 2GB RAM and 200GB Hard Disk configuration through Infrastructure as a Service (IaaS).'
  },
  {
    no: '03',
    title: 'AWS Virtual Private Cloud (VPC)',
    task: 'Create Virtual Private Cloud (VPC) with subnets, route table and Internet gateway using AWS Management Console.'
  },
  {
    no: '04',
    title: 'AWS EC2 & Online Bookstore Webpage',
    task: 'Create a virtual machine instance with 2GB RAM and 200 GB hard disk configuration on Amazon Web Services (AWS) cloud through EC2 service and develop a home web page for online bookstore information.'
  },
  {
    no: '05',
    title: 'Bookstore Catalogue & Amazon S3 Upload',
    task: 'Develop a catalogue web page for online bookstore and create a Simple Storage Service (S3) bucket on AWS cloud and upload catalogue web page into S3 bucket.'
  },
  {
    no: '06',
    title: 'AWS Lambda Event-Driven Pipeline (Qwiklabs)',
    task: 'Create an AWS Lambda function, configure Amazon S3 bucket as an Event Source, trigger Lambda on S3 upload, and monitor execution via Amazon CloudWatch Logs.'
  },
  {
    no: '07',
    title: 'Amazon DynamoDB Operations (Qwiklabs)',
    task: 'Create an Amazon DynamoDB table, enter data into the table, query the DynamoDB table, and delete the table.'
  },
  {
    no: '08',
    title: 'Google Cloud Pub/Sub & Dialogflow Assistant',
    task: '(a) Setup Pub/Sub topic, subscribe, publish and consume messages with a pull subscriber; (b) Build a Google Assistant quote-generator via Actions and Dialogflow.'
  },
  {
    no: '09',
    title: 'IBM Cloud Studio & Watson Chatbot',
    task: '(a) Implement a Python program using Watson Studio in IBM Cloud; (b) Deploy and run an application in IBM Cloud; (c) Develop a chatbot using Watson Assistant.'
  },
  {
    no: '10',
    title: 'Cloud Analyst Simulation & Load Balancing',
    task: 'Create two data centers in different regions with 10–20 physical hosts, 6–10 userbases, and evaluate Service Broker and Load Balancing Policies.'
  },
  {
    no: '11',
    title: 'IoT Monitoring via ThingSpeak Cloud',
    task: 'Create an instance for connecting, monitoring and visualizing Internet of Things (IoT) device data through ThingSpeak cloud.'
  },
  {
    no: '12',
    title: 'Cloud Computing Mini Project',
    task: 'Form a group of maximum 3 members as a team and implement a unique cloud computing mini project.'
  }
];

export const cloudHandoutResources = {
  textBooks: [
    'Barrie Sosinsky, Cloud Computing Bible, Wiley India Pvt Ltd, 2011 (Reprint 2017).',
    'Thomas Erl and Ricardo Puttini, Cloud Computing - Concepts, Technology and Architecture, Pearson, 2014 (Seventh Impression 2017).'
  ],
  referenceBooks: [
    'Rajkumar Buyya, Christian Vecchiola and S Thamarai Selvi, Mastering Cloud Computing, McGraw Hill Education, 2013 (Reprint 2017).',
    'George Reese, Cloud Application and Architectures, O’Reilly, 2009 (Reprint 2017).'
  ],
  evaluation: [
    { type: 'Mid Term Exam - 1', syllabus: 'Module I & II', duration: '90 Minutes', maxMarks: '50 (Scaled to 30*)' },
    { type: 'Mid Term Exam - 2', syllabus: 'Module III, IV & V', duration: '90 Minutes', maxMarks: '50 (Scaled to 30*)' },
    { type: 'End Term Exam', syllabus: 'All 5 Modules', duration: '180 Minutes', maxMarks: '100 (Scaled to 50)' },
    { type: 'Experiential Learning', syllabus: '12 Lab Exercises & Mini Project', duration: '-', maxMarks: '20' }
  ],
  videos: [
    {
      id: 'M988_fsOSWo',
      title: 'Cloud Computing In 6 Minutes | What Is Cloud Computing?',
      author: 'Simplilearn (Listed in Course Handout VL2)',
      url: 'https://www.youtube.com/watch?v=M988_fsOSWo'
    },
    {
      id: '3hLmDS179YE',
      title: 'AWS Certified Cloud Practitioner Full Course',
      author: 'freeCodeCamp.org',
      url: 'https://www.youtube.com/watch?v=3hLmDS179YE'
    }
  ]
};

export const subjectsCatalog = [
  {
    id: 'cloud-computing',
    code: '22IT102003',
    title: 'Cloud Computing',
    semester: 'III B.Tech • VI Semester',
    credits: '4 Credits (L:3 P:2)',
    instructor: 'Mr. S. Bosubabu',
    shortDesc:
      'Official Cloud Computing (22IT102003) subject portal featuring Experiments, 5 structured Modules, Cloud Computing Tools, and Code Editor.',
    highlights: [
      '5 Structured Modules (Virtualization to AWS IaaS)',
      'Cloud Computing Tools Hub (AWS, Azure, GCP, Docker)',
      'Experiments & Code Editor Workspace'
    ]
  },
  {
    id: 'data-science',
    code: '22DS102',
    title: 'Data Science',
    semester: 'B.Tech CSE (Data Science)',
    credits: '4 Credits • Interactive Lab',
    instructor: 'Mr. S. Bosu Babu',
    shortDesc:
      'Complete interactive Data Science website containing 10 Experiments, 36 Sub-Labs, 5 Curriculum Modules, Tools Hub, Interactive Code Studio, Visual Plots, Verified Video Lectures, and Student Profile.',
    highlights: [
      '10 Full Experiments & 36 Practical Sub-Labs',
      '5 Structured Modules (Ingestion to NLP & Clustering)',
      'Interactive Visual Plots & Python Code Editor',
      '34 Verified YouTube Video Walkthroughs'
    ],
    liveUrl: 'https://data-science-lab-lake.vercel.app/'
  }
];
