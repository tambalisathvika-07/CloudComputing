// ============================================================================
// MOHAN BABU UNIVERSITY (MBU) — SCHOOL OF COMPUTING (DEPT. OF DATA SCIENCE)
// CLOUD COMPUTING (22IT102003) — ACADEMIC MODULES & LECTURE NOTES DATA
// Source: Uploaded Course Handout (22IT102003) & 77-Page Lecture Notes PDF
// ============================================================================

export const cloudComputingModules = [
  // ==========================================================================
  // MODULE 1 — FUNDAMENTAL CLOUD COMPUTING AND VIRTUALIZATION
  // ==========================================================================
  {
    id: 'mod-1',
    number: 'Module 1',
    code: '22IT102003 • UNIT I',
    title: 'Module 1 — Fundamental Cloud Computing and Virtualization',
    displayTitle: 'Fundamental Cloud Computing and Virtualization',
    shortDescription:
      'Origin of utility computing, Gartner/Forrester/NIST definitions, horizontal & vertical scaling, cloud deployment models, hypervisors (Type 1 & Type 2), Xen/VMware/Hyper-V architectures, parallelization, and cloud resource management.',
    summary:
      'Origin of utility computing, NIST definitions, deployment models, hypervisor architectures (Xen, VMware, Hyper-V), parallelization, and cloud resource management.',
    theme: {
      primaryColor: '#0d9488',
      accentColor: '#14b8a6'
    },
    duration: '10 Periods • CO1',
    credits: 'Unit I Notes (Pages 1–24)',
    level: 'III B.Tech • VI Semester',
    department: 'School of Computing (Dept. DS)',
    institution: 'Mohan Babu University (MBU)',
    prerequisites: ['Operating Systems Basics', 'Computer Networks Fundamentals'],
    defaultProgress: 100,
    pdfReference: '/cloud/Cloud_Computing_Complete_Notes.pdf',
    importantTopics: [
      'Origin, NIST Definition & Business Drivers',
      'Horizontal vs Vertical Scaling',
      'Deployment Models (Private, Community, Public, Hybrid)',
      'Type 1 & Type 2 Hypervisors (Xen, VMware, Hyper-V)',
      'Parallelization & Cloud Resource Management'
    ],
    topics: [
      {
        number: 1,
        code: '1.1',
        title: 'Origin, Influences & Definitions (Gartner, Forrester, NIST)',
        shortDescription:
          'Historical evolution from 1961 utility computing and 1969 ARPANET to Salesforce (1990s), AWS (2002), EC2 (2006), and formal NIST cloud definitions.',
        concept:
          'NIST (2011) defines Cloud Computing as a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources (networks, servers, storage, applications, services) that can be rapidly provisioned and released with minimal management effort or service provider interaction.',
        keyPoints: [
          '1961: Utility computing envisioned computing as a public utility like telephone/electricity.',
          '1969: Leonard Kleinrock (ARPANET) predicted mature computer networks would become computer utilities.',
          '2002–2006: AWS launched cloud suites and Elastic Compute Cloud (EC2), popularizing mainstream cloud computing.',
          'NIST Model consists of 5 essential characteristics, 3 service models (IaaS, PaaS, SaaS), and 4 deployment models.'
        ],
        formulaOrSyntax:
          'NIST = 5 Essential Characteristics + 3 Service Models (IaaS/PaaS/SaaS) + 4 Deployment Models',
        realWorldApplication:
          'Modern enterprises rent elastic EC2 servers and cloud storage instead of buying upfront physical data center hardware.'
      },
      {
        number: 2,
        code: '1.2',
        title: 'Business Drivers, Enabling Technologies & Cloud Terminology',
        shortDescription:
          'Capacity planning, cost reduction, organizational agility, virtualization, multitenancy, IT resources, and cloud consumers vs providers.',
        concept:
          'Cloud enabling technologies—broadband internet, modern data centers, virtualization, web technology, and multitenant architectures—allow physical and virtual IT resources to be pooled and leased remotely to cloud service consumers.',
        keyPoints: [
          'Business Drivers: Capacity Planning, Cost Reduction, and Organizational Agility.',
          'Technology Innovations: Clustering, Grid Computing, and Hardware/OS Virtualization.',
          'IT Resources include software-based assets (virtual servers, apps) and hardware-based assets (physical servers, network devices).',
          'Goals & Benefits: Reduced upfront investments, increased scalability, higher availability, and reliability.'
        ],
        formulaOrSyntax:
          'Cloud Consumer (Client/Workstation) --[Network/SLA]--> Cloud Service --[Hosted by]--> Cloud Provider',
        realWorldApplication:
          'Multitenant SaaS platforms serve thousands of organizations securely from shared underlying server clusters.'
      },
      {
        number: 3,
        code: '1.3',
        title: 'Data Access, Security & Cloud Integration Patterns',
        shortDescription:
          'APIs, Web Consoles, CLI tools, IAM, encryption, data migration, and Batch / Real-Time / Streaming integration patterns.',
        concept:
          'Leveraging cloud computing requires seamless access via REST APIs, browser consoles, and CLIs secured with Identity and Access Management (IAM) and encryption in transit/at rest.',
        keyPoints: [
          'Access Methods: Programmatic APIs, Web Management Consoles, and Command-Line Interfaces (CLI).',
          'Security: Granular IAM access policies, SSL/HTTPS encryption, and role-based access controls.',
          'Integration Strategies: APIs/middleware, data replication, event-driven architecture, and data virtualization.',
          'Integration Patterns: Batch Processing, Real-Time Integration, and Continuous IoT/Event Streaming.'
        ],
        formulaOrSyntax:
          'aws s3 cp dataset.csv s3://cloud-bucket/ --sse AES256   # Encrypted CLI transfer',
        realWorldApplication:
          'Financial and e-commerce pipelines combine batch nightly ETL with real-time Kafka/Lambda event streams.'
      },
      {
        number: 4,
        code: '1.4',
        title: 'Horizontal vs Vertical Scaling',
        shortDescription:
          'Comparing scale-out commodity replication (Horizontal) against scale-up hardware upgrades (Vertical).',
        concept:
          'Horizontal scaling adds more identical virtual/physical server nodes (A -> A, B -> A, B, C) using automated replication, whereas vertical scaling upgrades a single server with more CPUs/RAM (e.g., 2 CPUs -> 4 CPUs).',
        keyPoints: [
          'Horizontal Scaling: Less expensive (commodity hardware), automated scaling, additional IT resources needed, not limited by hardware capacity.',
          'Vertical Scaling: More expensive (specialized servers), no extra nodes needed, limited by maximum physical motherboard/hardware capacity.',
          'Horizontal scaling enables fault tolerance and elastic auto-scaling groups during traffic spikes.'
        ],
        formulaOrSyntax:
          'Horizontal (Scale-Out): N nodes × 2 vCPU  |  Vertical (Scale-Up): 1 node × (2 vCPU → 8 vCPU)',
        realWorldApplication:
          'E-commerce sites horizontally auto-scale web server fleets during festival sales and scale back down overnight.'
      },
      {
        number: 5,
        code: '1.5',
        title: 'Cloud Deployment Models (Private, Community, Public, Hybrid)',
        shortDescription:
          'Detailed NIST taxonomy comparing accessibility, ownership, security perimeter, and use cases across all 4 deployment topologies.',
        concept:
          'Cloud environments are classified by ownership and boundary control: Private (single organization), Community (shared consortium with common compliance goals), Public (general public over internet), and Hybrid (integrated mix supporting cloud bursting).',
        keyPoints: [
          'Private Cloud: Highest security/control; dedicated on-premise or hosted infrastructure for one organization.',
          'Community Cloud: Shared across universities, government agencies, or banks with common regulatory compliance.',
          'Public Cloud: Owned by third-party providers (AWS, Azure, GCP) offering pay-per-use elastic scalability.',
          'Hybrid Cloud: Keeps sensitive data on private cloud while bursting peak workloads to public cloud.'
        ],
        formulaOrSyntax:
          'Hybrid Cloud = Private Cloud (Sensitive Core Data) <==[Encrypted Tunnel]==> Public Cloud (Burst Capacity)',
        realWorldApplication:
          'Hospitals store patient records on a Private Cloud while running anonymized ML analytics bursts on Public Cloud GPUs.'
      },
      {
        number: 6,
        code: '1.6',
        title: 'Virtualization Concepts & Taxonomy (8 Types)',
        shortDescription:
          'Hardware, OS/Containerization, Network, Storage, Desktop (VDI/RDS), Application, Data, and Memory virtualization.',
        concept:
          'Virtualization abstracts physical hardware into isolated virtual instances (VMs or containers), allowing multiple heterogeneous operating systems and workloads to run concurrently on a single physical host.',
        keyPoints: [
          'Hardware Virtualization: Abstracts CPU/RAM into VMs via a Hypervisor (VMM).',
          'OS Virtualization (Containerization): Shares host OS kernel for lightweight isolated containers (Docker, Kubernetes, LXC).',
          'Network Virtualization: VLANs, VPNs, and Software-Defined Networking (SDN).',
          'Storage Virtualization: Block-level (SAN) and File-level (NAS) pooled storage; plus Desktop (VDI), Application, Data, and Memory virtualization.'
        ],
        formulaOrSyntax:
          'Physical Host → Hypervisor / Container Runtime → Multiple Isolated Guest VMs / Containers',
        realWorldApplication:
          'Server consolidation reduces data center power, cooling, and rack space while raising hardware utilization from 15% to 80%+.'
      },
      {
        number: 7,
        code: '1.7',
        title: 'Hypervisors (Type 1 vs Type 2) & Reference Architecture',
        shortDescription:
          'Bare-metal vs hosted hypervisors and the 3 VMM modules: Dispatcher, Allocator, and Interpreter.',
        concept:
          'A Hypervisor or Virtual Machine Monitor (VMM) mediates between physical hardware and guest VMs using three core modules: Dispatcher (entry/rerouting), Allocator (resource assignment), and Interpreter (privileged instruction emulation).',
        keyPoints: [
          'Type 1 (Bare-Metal Hypervisor): Runs directly on physical hardware with minimal overhead (VMware ESXi, Microsoft Hyper-V, Xen, KVM).',
          'Type 2 (Hosted Hypervisor): Runs on top of a host OS for desktop testing (VMware Workstation, Oracle VirtualBox).',
          'Key Features: Resource isolation, VM lifecycle management, security enforcement, and Live Migration with minimal downtime.'
        ],
        formulaOrSyntax:
          'VM Instruction (ISA) → Dispatcher → [Allocator (Resource Changes) | Interpreter (Privileged Ops)]',
        realWorldApplication:
          'Data centers run Type 1 hypervisors to live-migrate active customer VMs across physical blades for zero-downtime patching.'
      },
      {
        number: 8,
        code: '1.8',
        title: 'Virtualization Case Studies: Xen, VMware & Hyper-V',
        shortDescription:
          'Comparing Xen Domain 0/Domain U paravirtualization, VMware full virtualization, and Microsoft Hyper-V parent/child partitions.',
        concept:
          'Different hypervisors implement virtualization differently: Xen uses a microkernel separating Domain 0 (control/I/O) from Domain U guests; VMware performs binary translation for full virtualization; Hyper-V runs in Ring -1 managing root and child partitions via VMBus.',
        keyPoints: [
          'Xen Architecture: Open-source microkernel (Cambridge Univ.); Domain 0 manages hardware/VMs; Domain U runs user guests.',
          'VMware Full Virtualization: Replicates physical hardware so guest OS runs completely unmodified.',
          'Microsoft Hyper-V: Runs in Ring -1 using Hypercalls interface, MSRs, synthetic APIC, Scheduler, Address & Partition managers.'
        ],
        formulaOrSyntax:
          'Xen: Hardware → Xen VMM → [Domain 0 (Control/I/O) | Domain U (Guest VMs)]',
        realWorldApplication:
          'Early AWS EC2 virtualization relied heavily on customized Xen hypervisors, later evolving to AWS Nitro/KVM.'
      },
      {
        number: 9,
        code: '1.9',
        title: 'Parallelization & Distributed Cloud Frameworks',
        shortDescription:
          'Task, Data, and Pipeline parallelism alongside MapReduce, Apache Spark, Dask, Flink, Kubernetes, and Serverless.',
        concept:
          'Parallelization executes multiple tasks concurrently across distributed cloud clusters to boost throughput, scalability, and cost efficiency.',
        keyPoints: [
          '3 Parallelism Types: Task Parallelism (different tasks), Data Parallelism (same task on split data), Pipeline Parallelism (staged ETL assembly).',
          'MapReduce: Map produces intermediate key-value pairs; Reduce aggregates final results (Hadoop, Amazon EMR).',
          'Frameworks: Apache Spark (in-memory), Dask (parallel Python/Pandas), Apache Flink (streaming), Kubernetes (cluster orchestration).'
        ],
        formulaOrSyntax:
          'Input Split → Map(k1, v1) → Shuffle/Sort → Reduce(k2, list(v2)) → Final Output',
        realWorldApplication:
          'Processing terabytes of clickstream logs across distributed cloud workers using PySpark and Serverless functions.'
      },
      {
        number: 10,
        code: '1.10',
        title: 'Cloud Resource Management & Optimal Allocation',
        shortDescription:
          'Resource provisioning, performance monitoring, load balancing, governance/RBAC, IaC (Terraform), and optimal cloud model allocation.',
        concept:
          'Cloud Resource Management allocates, monitors, and optimizes compute/storage workloads using Infrastructure as Code (IaC), automated scaling, rightsizing, and RBAC governance.',
        keyPoints: [
          '4 Key Aspects: Resource Provisioning (automated/elastic), Monitoring (CPU/RAM/Net), Optimization (load balancing, rightsizing), Governance (RBAC/compliance).',
          'Tools: Native (AWS CloudFormation, CloudWatch, Azure Monitor, GCP Stackdriver) & CMPs (Terraform, Datadog).',
          'Allocation Factors: Workload performance/scalability, Total Cost of Ownership (TCO), GDPR/HIPAA compliance, and legacy interoperability.'
        ],
        formulaOrSyntax:
          'Optimal Allocation = f(Workload Sensitivity, Latency SLA, Cost/TCO, Compliance)',
        realWorldApplication:
          'DevOps teams use Terraform and CloudWatch Auto Scaling to keep costs minimal while guaranteeing 99.95% uptime.'
      }
    ]
  },

  // ==========================================================================
  // MODULE 2 — UNDERSTANDING CLOUD MODELS AND ARCHITECTURES
  // ==========================================================================
  {
    id: 'mod-2',
    number: 'Module 2',
    code: '22IT102003 • UNIT II',
    title: 'Module 2 — Understanding Cloud Models and Architectures',
    displayTitle: 'Understanding Cloud Models and Architectures',
    shortDescription:
      'NIST & Cloud Cube models, SaaS, PaaS, and IaaS comparison, cloud computing stack & composability, Service Oriented Architecture (SOA) & its 7 principles, Elastic & On-Demand computing, and Jolicloud/Chromium OS.',
    summary:
      'NIST & Cloud Cube models, IaaS/PaaS/SaaS comparison, Cloud Stack, Service Oriented Architecture (SOA) principles, and Elastic/On-Demand computing.',
    theme: {
      primaryColor: '#4f46e5',
      accentColor: '#6366f1'
    },
    duration: '08 Periods • CO2',
    credits: 'Unit II Notes (Pages 25–31)',
    level: 'III B.Tech • VI Semester',
    department: 'School of Computing (Dept. DS)',
    institution: 'Mohan Babu University (MBU)',
    prerequisites: ['Module 1: Virtualization & Cloud Foundations'],
    defaultProgress: 100,
    pdfReference: '/cloud/Cloud_Computing_Complete_Notes.pdf',
    importantTopics: [
      'NIST Model & Cloud Cube Model',
      'IaaS vs PaaS vs SaaS Comparison Matrix',
      'Cloud Computing Stack & Composability',
      'Service Oriented Architecture (SOA) & 7 Principles',
      'Elastic & On-Demand Computing'
    ],
    topics: [
      {
        number: 1,
        code: '2.1',
        title: 'NIST Cloud Model & Cloud Cube Model',
        shortDescription:
          'Standardized cloud classification frameworks evaluating location, ownership, security boundary, and service layers.',
        concept:
          'The NIST model categorizes cloud services into IaaS, PaaS, and SaaS across four deployment topologies, while the Jericho Forum Cloud Cube Model classifies networks along four dimensions: Internal/External, Proprietary/Open, Perimeterised/De-perimeterised, and Insourced/Outsourced.',
        keyPoints: [
          'NIST 5 Essential Characteristics: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service.',
          'Cloud Cube helps security architects assess risk when moving data outside corporate firewalls.',
          'Deployment topologies align operational governance with business compliance.'
        ],
        formulaOrSyntax:
          'Cloud Cube = (Internal/External) × (Proprietary/Open) × (Perimeterised/De-perimeterised) × (Insourced/Outsourced)',
        realWorldApplication:
          'Enterprise CISOs evaluate Cloud Cube dimensions before migrating regulated banking systems to multi-tenant public clouds.'
      },
      {
        number: 2,
        code: '2.2',
        title: 'Software as a Service (SaaS) Deep Dive',
        shortDescription:
          'Cloud-based delivery model, multi-tenancy, subscription pricing, automatic updates, and enterprise SaaS considerations.',
        concept:
          'SaaS delivers complete, provider-managed applications directly over web browsers on a subscription basis, leveraging multi-tenant shared instances for cost efficiency and rapid updates.',
        keyPoints: [
          'Characteristics: Multi-tenancy, browser accessibility, zero local installation, automatic security patching.',
          'Examples: Productivity (Microsoft 365, Google Workspace, Dropbox), CRM (Salesforce, HubSpot), ERP (SAP, Workday), Collaboration (Slack, Zoom).',
          'Adoption Considerations: API integration, provider security compliance, customization limits, and vendor lock-in.'
        ],
        formulaOrSyntax:
          'User Browser --[HTTPS]--> Multi-Tenant SaaS App (Provider manages OS, Middleware, App, Data)',
        realWorldApplication:
          'Universities deploy Google Workspace or Microsoft 365 for thousands of students without maintaining local mail servers.'
      },
      {
        number: 3,
        code: '2.3',
        title: 'Platform as a Service (PaaS) Architecture',
        shortDescription:
          'Managed application runtime environments, built-in middleware, automated scaling, and developer focus on code.',
        concept:
          'PaaS abstracts hardware, operating systems, and runtime patching, giving developers an integrated platform with databases, caching, messaging queues, and CI/CD deployment tools.',
        keyPoints: [
          'Core Capabilities: Development frameworks, built-in middleware, API integration, and automated horizontal scaling.',
          'Benefits: Faster time-to-market, zero server maintenance, pay-per-use efficiency, focus purely on application logic.',
          'Examples: Microsoft Azure App Service, Google App Engine (GAE), AWS Elastic Beanstalk, Vercel.'
        ],
        formulaOrSyntax:
          'Developer Pushes Code → PaaS Provisions Runtime + Middleware + Auto-Scaling → Live HTTPS Endpoint',
        realWorldApplication:
          'Web and mobile teams ship REST APIs and React portals in minutes instead of configuring Linux servers manually.'
      },
      {
        number: 4,
        code: '2.4',
        title: 'Comparison of Cloud Services: IaaS vs PaaS vs SaaS',
        shortDescription:
          'Side-by-side matrix comparing focus, user control, scalability, management responsibility, deployment speed, and use cases.',
        concept:
          'As you move from IaaS -> PaaS -> SaaS, provider management increases while user infrastructure control decreases and deployment speed accelerates.',
        keyPoints: [
          'Focus: IaaS = Infrastructure provisioning | PaaS = App development/deployment | SaaS = Software delivery.',
          'User Control: IaaS = High (OS, apps, data) | PaaS = Moderate (Apps, data) | SaaS = Low (App config only).',
          'Deployment Speed: IaaS = Slower (setup servers) | PaaS = Faster (ready runtime) | SaaS = Instant (browser access).'
        ],
        formulaOrSyntax:
          'IaaS (AWS EC2, VMs) → PaaS (GAE, Elastic Beanstalk) → SaaS (Salesforce, M365)',
        realWorldApplication:
          'Startups pick SaaS for email/CRM, PaaS for customer web apps, and IaaS for custom GPU training clusters.'
      },
      {
        number: 5,
        code: '2.5',
        title: 'Cloud Computing Stack, Composability & Virtual Appliances',
        shortDescription:
          'Exploring composability across infrastructure, platforms, virtual appliances, and communication protocols.',
        concept:
          'The Cloud Computing Stack layers Infrastructure, Platforms, and Applications using composable building blocks and pre-configured Virtual Appliances packaged with OS + runtime + application.',
        keyPoints: [
          'Composability allows architects to assemble modular cloud services like Lego blocks over standardized interfaces.',
          'Virtual Appliances (AMIs / OVAs) bundle pre-tuned software stacks for instant deployment.',
          'Standard Communication Protocols (HTTP/HTTPS, SOAP, REST, XML, JSON) enable cross-layer interoperability.'
        ],
        formulaOrSyntax:
          'Applications Layer → Platform Layer → Infrastructure Layer → Virtual Appliances & Hardware',
        realWorldApplication:
          'Launching a pre-built WordPress or LAMP virtual appliance image in 60 seconds on AWS EC2.'
      },
      {
        number: 6,
        code: '2.6',
        title: 'Service Oriented Architecture (SOA) Fundamentals',
        shortDescription:
          'Loosely coupled services, SOA components (Provider, Consumer, Registry, Broker), and standard protocols (REST, SOAP).',
        concept:
          'SOA is an architectural style where applications are composed of independent, interoperable, self-contained services communicating over a network via standardized XML/JSON contracts.',
        keyPoints: [
          'Components: Service Provider (exposes service), Service Consumer (invokes service), Service Registry (metadata/discovery), Service Broker (security/routing).',
          'Benefits: Modularity, agility, cross-platform integration, reduced redundancy, and isolated maintenance.'
        ],
        formulaOrSyntax:
          'Service Provider --[Publish WSDL/OpenAPI]--> Service Registry <--[Discover]-- Service Consumer',
        realWorldApplication:
          'Online travel portals compose flight booking, payment gateway, and hotel reservation microservices seamlessly via SOA APIs.'
      },
      {
        number: 7,
        code: '2.7',
        title: 'The 7 Core Principles of SOA',
        shortDescription:
          'Loose Coupling, Reusability, Composability, Abstraction, Autonomy, Discoverability, and Interoperability.',
        concept:
          'Robust SOA systems follow 7 design principles ensuring services evolve independently without breaking downstream consumers.',
        keyPoints: [
          '1. Loose Coupling & 2. Service Reusability across diverse applications.',
          '3. Service Composability (orchestration/choreography) & 4. Abstraction (hiding internal complexity behind interfaces).',
          '5. Service Autonomy (independent execution), 6. Discoverability (central repository), and 7. Interoperability (JSON/REST standards).'
        ],
        formulaOrSyntax:
          'SOA = Loose Coupling + Reusability + Composability + Abstraction + Autonomy + Discoverability + Interoperability',
        realWorldApplication:
          'Payment and authentication microservices reused across web, iOS, Android, and partner portals.'
      },
      {
        number: 8,
        code: '2.8',
        title: 'Elastic Computing, On-Demand Computing & Cloud OS (Chromium/Jolicloud)',
        shortDescription:
          'Dynamic resource allocation, pay-per-use provisioning, SLAs, and browser-centric operating systems (Jolicloud & Chromium OS).',
        concept:
          'Elastic and On-Demand Computing dynamically scale resources in real time based on workload demand under strict Service Level Agreements (SLAs), while browser operating systems like Chromium OS shift all apps and storage directly into the cloud.',
        keyPoints: [
          'Elastic Computing automatically expands/contracts VMs, storage, and bandwidth with workload spikes.',
          'On-Demand Computing enables instant self-service provisioning with pay-per-use billing.',
          'Browser-as-OS: Jolicloud Netbook OS and Google Chromium OS treat the web browser as the primary OS shell.'
        ],
        formulaOrSyntax:
          'Metric Threshold (CPU > 75%) → Auto-Scale Out (+N VMs) | (CPU < 25%) → Scale In (-N VMs)',
        realWorldApplication:
          'Chromebooks running Chrome OS in schools rely 100% on cloud SaaS apps with instant device synchronization.'
      }
    ]
  },

  // ==========================================================================
  // MODULE 3 — UNDERSTANDING CLOUD SERVICES, APPLICATIONS & CAPACITY PLANNING
  // ==========================================================================
  {
    id: 'mod-3',
    number: 'Module 3',
    code: '22IT102003 • UNIT III',
    title: 'Module 3 — Cloud Services, Applications & Capacity Planning',
    displayTitle: 'Cloud Services, Applications & Capacity Planning',
    shortDescription:
      'IaaS workloads, Pods/Aggregation/Silos, Open SaaS & ESB, Identity as a Service (IDaaS), Compliance as a Service (CaaS), and Capacity Planning using Baseline Measurements, System Metrics & RRDTool.',
    summary:
      'Open SaaS & ESB, Identity as a Service (IDaaS), Compliance as a Service (CaaS), Capacity Planning metrics, and LAMP performance monitoring tools.',
    theme: {
      primaryColor: '#059669',
      accentColor: '#10b981'
    },
    duration: '09 Periods • CO3',
    credits: 'Unit III Notes (Pages 32–40)',
    level: 'III B.Tech • VI Semester',
    department: 'School of Computing (Dept. DS)',
    institution: 'Mohan Babu University (MBU)',
    prerequisites: ['Module 2: Cloud Models & SOA'],
    defaultProgress: 100,
    pdfReference: '/cloud/Cloud_Computing_Complete_Notes.pdf',
    importantTopics: [
      'IaaS Workloads, Pods, Aggregation & Silos',
      'Open SaaS, SOA & Enterprise Service Bus (ESB)',
      'Identity as a Service (IDaaS) & Open Standards',
      'Compliance as a Service (CaaS)',
      'Capacity Planning, Baseline Metrics & RRDTool'
    ],
    topics: [
      {
        number: 1,
        code: '3.1',
        title: 'IaaS Workloads, Pods, Aggregation & Cloud Silos',
        shortDescription:
          'How infrastructure workloads are grouped into modular Pods, aggregated for efficiency, or isolated to avoid vendor silos.',
        concept:
          'Modern IaaS data centers organize compute, network, and storage into modular repeatable units called Pods, while carefully managing workload aggregation and preventing isolated data silos.',
        keyPoints: [
          'Workload Profiles: Variable/spiky web apps, steady enterprise backends, and batch analytics.',
          'Pods: Standardized racks/clusters combining compute, storage, and networking for rapid scale-out.',
          'Silo Prevention: Open APIs and standardized cloud data formats prevent trapped vendor silos.'
        ],
        formulaOrSyntax:
          'Data Center = Sum(Modular Compute/Storage Pods) connected via High-Speed Spine-Leaf Fabric',
        realWorldApplication:
          'Hyperscalers replicate uniform server Pods across global Availability Zones for predictable capacity expansion.'
      },
      {
        number: 2,
        code: '3.2',
        title: 'SaaS Characteristics, Multi-Tenancy & Open SaaS',
        shortDescription:
          'Shared infrastructure with logical isolation, Open APIs, customization, and community ecosystems (WordPress, AppExchange).',
        concept:
          'Open SaaS extends traditional multi-tenant SaaS by exposing well-documented open APIs, plugins, and webhooks so organizations can customize workflows and integrate with external systems.',
        keyPoints: [
          'Multi-Tenancy: Shared code/database economies of scale paired with strict logical tenant isolation.',
          'Open SaaS Benefits: Extensibility via plugins/marketplaces (Salesforce AppExchange, WordPress) instead of closed proprietary lock-in.',
          'Considerations: Data security, API compatibility, and vendor lock-in mitigation.'
        ],
        formulaOrSyntax:
          'Open SaaS = Multi-Tenant SaaS Core + Open REST APIs + Plugin/Extension Marketplace',
        realWorldApplication:
          'Companies integrate Salesforce CRM with Slack, billing tools, and custom Python analytics via Open SaaS APIs.'
      },
      {
        number: 3,
        code: '3.3',
        title: 'SOA Integration via Enterprise Service Bus (ESB)',
        shortDescription:
          'Orchestrating distributed SaaS messaging, collaboration, directory, and content services through an XML/HTTP ESB.',
        concept:
          'An Enterprise Service Bus (ESB) acts as a central middleware routing and translation layer connecting browser consumers, orchestration engines, and backend SaaS/SOA services.',
        keyPoints: [
          'ESB performs protocol translation, message routing (XML/JSON over HTTP/SOAP), and security mediation.',
          'Decouples SaaS Directory, Messaging, Collaboration, and Content services from client UIs.',
          'Enables flexible composition of legacy on-premise systems with modern cloud APIs.'
        ],
        formulaOrSyntax:
          'Browser Consumer → Orchestration/UI → Enterprise Service Bus (ESB) → [SaaS Directory | Messaging | Content]',
        realWorldApplication:
          'Banks connect legacy mainframe ledgers with modern cloud mobile apps through an ESB integration layer.'
      },
      {
        number: 4,
        code: '3.4',
        title: 'Identity as a Service (IDaaS) & Open Standards',
        shortDescription:
          'Cloud IAM providing SSO, MFA, SAML, OAuth, OpenID Connect, XACML, SPML, and XDAS (Okta, Azure AD, Ping Identity).',
        concept:
          'IDaaS delivers centralized cloud authentication, authorization, auditing, and user lifecycle provisioning so users sign in once (SSO) securely across multiple SaaS and enterprise apps.',
        keyPoints: [
          'Key Capabilities: Single Sign-On (SSO), Multi-Factor Authentication (MFA), RBAC, and Identity Federation.',
          'Open Standards Stack: Authentication (OpenID, InfoCards), Authorization (XACML), Audit (XDAS), Provisioning (SPML).',
          'Leading Providers: Okta, Microsoft Azure Active Directory (Entra ID), and Ping Identity.'
        ],
        formulaOrSyntax:
          'AuthN (OpenID/SAML) → AuthZ (XACML Policy) → Provisioning (SPML) + Audit Logs (XDAS)',
        realWorldApplication:
          'Students log into university portals, library databases, and cloud labs with one institutional SSO + MFA account.'
      },
      {
        number: 5,
        code: '3.5',
        title: 'Networked Identity Classes & Identity Codes of Conduct',
        shortDescription:
          'Managing federated identity classes, user privacy consent, and cross-provider IDaaS interoperability.',
        concept:
          'Networked identity systems classify credentials across enterprise employees, partners, and consumer identities while enforcing strict privacy codes of conduct and cross-domain federation standards.',
        keyPoints: [
          'Enterprise SSO vs Customer Identity & Access Management (CIAM) classes.',
          'Identity Systems Codes of Conduct enforce least-privilege claims, consent, and minimal PII sharing.',
          'Interoperability relies on standardized tokens (JWT, SAML assertions, OAuth 2.0 scopes).'
        ],
        formulaOrSyntax:
          'OAuth 2.0 / OIDC Flow: Client → IdP Consent → Signed JWT Access Token → Protected Cloud API',
        realWorldApplication:
          'Signing into third-party developer apps safely using "Sign in with Google" or "GitHub" OAuth scopes.'
      },
      {
        number: 6,
        code: '3.6',
        title: 'Compliance as a Service (CaaS)',
        shortDescription:
          'Automated regulatory monitoring, audits, and policy enforcement for GDPR, HIPAA, PCI DSS, SOX, and AWS Compliance Center.',
        concept:
          'Compliance as a Service (CaaS) provides cloud-delivered frameworks, automated continuous auditing, and policy remediation to meet strict global legal standards.',
        keyPoints: [
          'Key Standards: HIPAA (Healthcare), PCI DSS (Payments), GDPR (EU Data Privacy), SOX (Financial Reporting).',
          'Capabilities: Regulatory monitoring, automated audit evidence, risk assessment, and incident remediation.',
          'Providers: Datica, CompliancePoint, and AWS Compliance Center.'
        ],
        formulaOrSyntax:
          'Continuous Cloud Telemetry → CaaS Policy Engine (HIPAA/GDPR Rules) → Automated Drift Alerts & Audit Report',
        realWorldApplication:
          'Fintech startups pass PCI DSS audits rapidly by inheriting certified cloud controls and continuous compliance checks.'
      },
      {
        number: 7,
        code: '3.7',
        title: 'Capacity Planning: Baseline Measurements & Workload Patterns',
        shortDescription:
          'Measuring LAMP web server hits/sec and database transactions/sec across daily, weekly, and yearly cycles.',
        concept:
          'Capacity planning establishes empirical baseline workload measurements—specifically Web page views (hits/second) and database transactions/second—across hourly, weekly, and annual peaks to prevent bottlenecks.',
        keyPoints: [
          'Two Core Workload Metrics: Web Server Page Views (hits/sec) and Database Transactions Completed (tx/sec).',
          'Temporal Patterns: Noon daily traffic peaks, weekday vs weekend cycles, and seasonal yearly growth.',
          'Resource Ceilings must accommodate daily peak spikes rather than just daily averages.'
        ],
        formulaOrSyntax:
          'Required Capacity = Peak Baseline (Hits/sec, DB Tx/sec) × Safety Headroom Factor',
        realWorldApplication:
          'Right-sizing web and database tiers ahead of university exam result releases or Black Friday surges.'
      },
      {
        number: 8,
        code: '3.8',
        title: 'System Metrics, RRDTool & LAMP Monitoring Tools',
        shortDescription:
          'Tracking CPU, Memory (RAM), Disk I/O, and Network connectivity with circular RRDTool buffers and Table 3.1 monitoring tools.',
        concept:
          'System-level capacity planning tracks the 4 foundational machine resources—CPU, Memory (RAM), Disk, and Network—using time-series utilities like RRDTool and LAMP monitoring suites (Nagios, Cacti, Zabbix, Munin, Ganglia).',
        keyPoints: [
          '4 Essential Machine Resources: CPU Utilization, Memory (RAM), Disk I/O, and Network Bandwidth.',
          'RRDTool: Stores time-dependent performance metrics in circular round-robin buffers and renders historical load graphs.',
          'LAMP Performance Tools (Table 3.1): Cacti, Collectd, Ganglia, Nagios, Munin, OpenNMS, Pingdom, Zabbix, Zenoss.'
        ],
        formulaOrSyntax:
          'RRDTool Circular Buffer → [CPU | RAM | Disk I/O | Network] → Historical Graphs & Threshold Alerts',
        realWorldApplication:
          'Operations engineers monitor Zabbix/Nagios/CloudWatch dashboards to spot memory leaks before servers crash.'
      }
    ]
  },

  // ==========================================================================
  // MODULE 4 — EXPLORING PLATFORM AS A SERVICE (PaaS)
  // ==========================================================================
  {
    id: 'mod-4',
    number: 'Module 4',
    code: '22IT102003 • UNIT IV',
    title: 'Module 4 — Exploring Platform as a Service (PaaS)',
    displayTitle: 'Exploring Platform as a Service (PaaS)',
    shortDescription:
      'PaaS application frameworks (Drupal, Eccentex AppBase 3.0, Squarespace, WaveMaker, Wolf), Google Cloud PaaS (App Engine, Cloud Functions, Cloud Run, Firebase), and Microsoft Azure Services (App Service, AKS, AppFabric, CDN, SQL Azure).',
    summary:
      'PaaS low-code/web frameworks, Google Cloud PaaS (GAE, Cloud Run, Firebase), and Microsoft Azure PaaS architecture (App Service, AppFabric, CDN, SQL Azure).',
    theme: {
      primaryColor: '#d97706',
      accentColor: '#f59e0b'
    },
    duration: '10 Periods • CO4',
    credits: 'Unit IV Notes (Pages 41–56)',
    level: 'III B.Tech • VI Semester',
    department: 'School of Computing (Dept. DS)',
    institution: 'Mohan Babu University (MBU)',
    prerequisites: ['Module 2: PaaS Fundamentals', 'Web Application Basics'],
    defaultProgress: 100,
    pdfReference: '/cloud/Cloud_Computing_Complete_Notes.pdf',
    importantTopics: [
      'PaaS Frameworks: Drupal, Eccentex, Squarespace, WaveMaker, Wolf',
      'Google Cloud PaaS: App Engine, Cloud Functions, Cloud Run, Firebase',
      'Microsoft Azure PaaS: App Service, Functions, AKS, Cosmos DB',
      'Windows Azure Architecture & VM Sizes',
      'Windows Azure AppFabric, CDN & SQL Azure'
    ],
    topics: [
      {
        number: 1,
        code: '4.1',
        title: 'Drupal CMS & Eccentex AppBase 3.0',
        shortDescription:
          'Modular open-source CMS architectures (Drupal) and low-code BPM/case-management PaaS platforms (Eccentex AppBase 3.0).',
        concept:
          'Drupal provides modular plugin-driven content management with RBAC and SEO tooling, while Eccentex AppBase 3.0 accelerates enterprise case management and Business Process Management (BPM) through visual low-code builders.',
        keyPoints: [
          'Drupal: Flexible content types/taxonomies, RBAC user permissions, thousands of modules, caching & multilingual support.',
          'Eccentex AppBase 3.0: Low-code visual workflows, BPM orchestration, REST/SOAP integration, GDPR/HIPAA compliance, and analytics.',
          'Use Cases: Government citizen portals, banking loan origination, healthcare EMR workflows.'
        ],
        formulaOrSyntax:
          'Visual Form/BPM Designer → REST/SOAP Connectors → Cloud RBAC & Analytics Engine',
        realWorldApplication:
          'Insurance and government agencies build claims and permit portals in weeks using low-code PaaS workflows.'
      },
      {
        number: 2,
        code: '4.2',
        title: 'Squarespace, WaveMaker & Wolf PaaS Frameworks',
        shortDescription:
          'Hosted web builders (Squarespace), Java/Docker RAD platforms (WaveMaker), and SOA-based PHP/SaaS frameworks (Wolf).',
        concept:
          'Rapid Application Development (RAD) PaaS tools enable developers and creators to assemble responsive web/mobile cloud apps with minimal boilerplate.',
        keyPoints: [
          'Squarespace: All-in-one hosted website/e-commerce PaaS with templates, SSL, SEO, and built-in analytics.',
          'WaveMaker: Visual RAD generating Java/enterprise apps supporting Docker, Kubernetes, and CI/CD.',
          'Wolf Frameworks: Modular MVC PHP/SOA platform with Wolf Designer + Wolf Runtime for multi-tenant SaaS apps.'
        ],
        formulaOrSyntax:
          'Wolf Designer (Forms + Business Rules) → Wolf Runtime (Multi-Tenancy + Security + Billing)',
        realWorldApplication:
          'Software teams rapidly prototype multi-tenant B2B portals with built-in authentication and billing hooks.'
      },
      {
        number: 3,
        code: '4.3',
        title: 'Google Cloud Platform (GCP) PaaS: App Engine & Cloud Run',
        shortDescription:
          'Serverless managed platforms on Google Cloud: App Engine (GAE), Cloud Functions, Cloud Run, and Firebase.',
        concept:
          'Google Cloud PaaS removes infrastructure overhead across multiple execution models: App Engine for web apps, Cloud Functions for event triggers, Cloud Run for serverless containers, and Firebase for mobile/web backends.',
        keyPoints: [
          'Google App Engine (GAE): Auto-scaling managed PaaS supporting Python, Java, Go, and Node.js with Datastore.',
          'Cloud Functions (FaaS): Pay-as-you-go event-driven functions triggered by HTTP or Pub/Sub.',
          'Cloud Run: Serverless autoscaling container platform integrated with Kubernetes/Anthos.',
          'Firebase: Realtime Firestore NoSQL, Authentication, CDN Hosting, and Analytics.'
        ],
        formulaOrSyntax:
          'gcloud app deploy app.yaml   |   gcloud run deploy service --image gcr.io/project/api',
        realWorldApplication:
          'Deploying containerized Python FastAPI ML backends on Cloud Run that scale to zero when idle.'
      },
      {
        number: 4,
        code: '4.4',
        title: 'Microsoft Azure PaaS Offerings Overview',
        shortDescription:
          'Azure App Service, Azure Functions, Azure Kubernetes Service (AKS), Azure SQL Database, Cosmos DB, and Azure AD.',
        concept:
          'Microsoft Azure delivers an integrated suite of PaaS and DevOps services bridging .NET, Java, Python, and Node.js workloads with global low-latency data tiers.',
        keyPoints: [
          'Azure App Service & Azure Functions: Managed web app/API hosting and serverless event triggers.',
          'AKS (Azure Kubernetes Service): Managed container orchestration with Azure Monitor.',
          'Azure SQL Database & Cosmos DB: Managed relational SQL and globally distributed multi-model NoSQL.',
          'Azure Active Directory (AAD) & Azure DevOps: Enterprise SSO/MFA and automated CI/CD pipelines.'
        ],
        formulaOrSyntax:
          'GitHub/Azure Pipelines → Azure App Service / AKS → [Azure SQL | Cosmos DB] + Azure AD',
        realWorldApplication:
          'Global retail backends use Cosmos DB for sub-10ms worldwide reads paired with AKS microservices.'
      },
      {
        number: 5,
        code: '4.5',
        title: 'Windows Azure Architecture, Fabric & VM Sizes',
        shortDescription:
          'Evolution from Windows Azure to Microsoft Azure, "Software Plus Services" approach, Fabric virtualization, and Table 4.3 VM sizes.',
        concept:
          'Microsoft’s "Software Plus Services" architecture combines local client apps with Windows Azure cloud services running across global data centers orchestrated by the Azure Fabric virtualization controller.',
        keyPoints: [
          '6 Main Elements: Windows Azure Datacenters, Platform API, AppFabric, SQL Azure, SharePoint/CRM Services, and Live Services.',
          'Azure Fabric manages compute nodes, independent blob/table storage, and automated service healing.',
          'Table 4.3 VM Sizes: Small (1 Core, 1.7 GB RAM), Medium (2 Cores, 3.5 GB), Large (4 Cores, 7 GB), ExtraLarge (8 Cores, 14 GB).'
        ],
        formulaOrSyntax:
          'Local Clients (Desktop/Mobile) <==[Azure Platform API]==> Azure Compute + Storage + Fabric',
        realWorldApplication:
          'Hybrid enterprises run on-premise desktop clients backed seamlessly by Azure APIs and cloud databases.'
      },
      {
        number: 6,
        code: '4.6',
        title: 'Windows Azure AppFabric (Service Bus & Access Control)',
        shortDescription:
          'Connecting distributed applications securely across NAT/firewalls using AppFabric Service Bus and token-based Access Control.',
        concept:
          'Azure AppFabric provides an SOA Service Bus that bridges applications behind corporate firewalls/NATs and an Access Control Service (ACS) enforcing claim/token-based authorization.',
        keyPoints: [
          'Service Bus: Exposes dispersed services through a unified URI across Firewall 1 w/NAT and Firewall 2 w/NAT.',
          'Access Control Workflow: 1. Valid claim presented -> 2. Token created if rules allow -> 3. Security token granted -> 4. Present token -> 5. Verify & service request.',
          'Eliminates complex VPN setup for cross-organization SOA messaging.'
        ],
        formulaOrSyntax:
          'Client → AppFabric Access Control (Claim → Security Token) → AppFabric Service Bus → Service',
        realWorldApplication:
          'Securely exposing an internal hospital or supplier API to external cloud partners without opening inbound firewall ports.'
      },
      {
        number: 7,
        code: '4.7',
        title: 'Windows Azure CDN & Blob Storage URLs',
        shortDescription:
          'Global edge content caching and delivery using Azure Blob containers and Content Delivery Network (CDN).',
        concept:
          'The Windows Azure Content Delivery Network (CDN) caches public Blob container objects at globally distributed edge nodes to minimize latency for end-users.',
        keyPoints: [
          'Blob Storage Endpoint Pattern: http://<account>.blob.core.windows.net/<container>/<object>',
          'Azure CDN caches frequently accessed images, videos, and static JS/CSS bundles closer to users.',
          'Reduces origin server load and speeds up global web application delivery.'
        ],
        formulaOrSyntax:
          'Origin Blob: http://myaccount.blob.core.windows.net/box  →  Edge Cache: http://vo.msecnd.net/',
        realWorldApplication:
          'Streaming educational videos and serving high-resolution assets globally with low latency.'
      },
      {
        number: 8,
        code: '4.8',
        title: 'SQL Azure & Windows Live Services',
        shortDescription:
          'Cloud-based relational SQL Server (SQL Azure) and Windows Live APIs (Live ID, Contacts, Spaces, Mesh SDK, Gadgets).',
        concept:
          'SQL Azure delivers managed relational SQL Server capabilities in Microsoft data centers, while Windows Live Services (Table 4.4) provide identity (Windows Live ID), synchronization (Live Mesh), and social/messaging APIs.',
        keyPoints: [
          'SQL Azure: Built on Microsoft SQL Server; supports PC, mobile, and cloud apps seamlessly.',
          'Windows Live ID: Web authentication, Delegated Authentication, and Client Authentication.',
          'Windows Live Tools: Live Framework SDK, Presence API, Photo Gallery SDK, and Admin Center via REST/SOAP/XML-RPC.'
        ],
        formulaOrSyntax:
          'App (Web/Mobile) --[ADO.NET / TDS / REST]--> SQL Azure Datacenter',
        realWorldApplication:
          'Connecting web portals and desktop utilities to a single high-availability relational cloud database.'
      }
    ]
  },

  // ==========================================================================
  // MODULE 5 — EXPLORING INFRASTRUCTURE AS A SERVICE (IaaS)
  // ==========================================================================
  {
    id: 'mod-5',
    number: 'Module 5',
    code: '22IT102003 • UNIT V',
    title: 'Module 5 — Exploring Infrastructure as a Service (IaaS)',
    displayTitle: 'Exploring Infrastructure as a Service (IaaS)',
    shortDescription:
      'Amazon Web Services (AWS) components, Amazon EC2 (AMIs, Pricing, SSH/PuTTY, Instance Types), Amazon EBS volume types, Amazon S3 storage classes, Amazon SimpleDB CLI, Amazon RDS, and the AWS Database Decision Tree.',
    summary:
      'AWS IaaS deep dive: EC2 instances & pricing, EBS persistent volumes, S3 durability & storage classes, SimpleDB, RDS, and AWS database selection.',
    theme: {
      primaryColor: '#7c3aed',
      accentColor: '#8b5cf6'
    },
    duration: '08 Periods • CO5',
    credits: 'Unit V Notes (Pages 57–77)',
    level: 'III B.Tech • VI Semester',
    department: 'School of Computing (Dept. DS)',
    institution: 'Mohan Babu University (MBU)',
    prerequisites: ['Module 1–4: Virtualization, Cloud Models & Networking'],
    defaultProgress: 100,
    pdfReference: '/cloud/Cloud_Computing_Complete_Notes.pdf',
    importantTopics: [
      'AWS Services Overview (Compute, Storage, DB, Security, AI/ML)',
      'Amazon EC2: AMIs, Pricing & Launching Instances',
      'Amazon EBS Volume Types & Snapshots',
      'Amazon S3 Durability & 6 Storage Classes',
      'Amazon SimpleDB, RDS & AWS Database Decision Tree'
    ],
    topics: [
      {
        number: 1,
        code: '5.1',
        title: 'Understanding Amazon Web Services (AWS) & Core Services',
        shortDescription:
          'AWS global infrastructure, pay-as-you-go pricing, and service families across Compute, Storage, Database, Networking, Security & AI/ML.',
        concept:
          'Amazon Web Services (AWS) provides 200+ on-demand cloud services across global Regions and Availability Zones, enabling rapid elasticity without upfront hardware expenditure.',
        keyPoints: [
          'Compute: Amazon EC2, AWS Lambda (Serverless), AWS Elastic Beanstalk (PaaS).',
          'Storage & DB: S3, EBS, EFS, Glacier; RDS, DynamoDB, Redshift, DocumentDB.',
          'Networking & Monitoring: Amazon VPC, Direct Connect, Route 53, CloudWatch, CloudFormation.',
          'Security & AI/ML: AWS IAM, Shield (DDoS), WAF; Amazon SageMaker, Comprehend, Rekognition.'
        ],
        formulaOrSyntax:
          'AWS Region → Multiple Availability Zones (AZs) → VPC Subnets + EC2 + S3 + RDS + IAM',
        realWorldApplication:
          'Architecting a resilient three-tier web application inside an isolated Amazon VPC with IAM least-privilege roles.'
      },
      {
        number: 2,
        code: '5.2',
        title: 'Amazon EC2: Instance Types, AMIs & Pricing Models',
        shortDescription:
          'Elastic Compute Cloud (EC2) instance families (Table 5.1), Amazon Machine Images (AMIs), and On-Demand / Reserved / Spot pricing.',
        concept:
          'Amazon EC2 provides resizable virtual servers booted from Amazon Machine Images (AMIs) containing pre-configured OS and software stacks, billed via flexible pricing tiers.',
        keyPoints: [
          '3 Pricing Models: On-Demand (hourly, no commitment), Reserved Instances (1–3 yr discount), Spot Instances (bid on unused capacity at steep discount).',
          'AMIs (Table 5.2): Red Hat, Ubuntu, Amazon Linux, Windows Server, plus enterprise templates (MySQL, Hadoop, JBoss).',
          'Instance Families (Table 5.1): Micro (t1.micro), Standard (m1.small/large/xlarge), High Memory (m2), High CPU (c1).'
        ],
        formulaOrSyntax:
          'On-Demand (Flexible)  |  Reserved (Steady Baseline)  |  Spot (Fault-Tolerant Batch/ML)',
        realWorldApplication:
          'Running production APIs on Reserved Instances while training batch ML jobs cheaply on Spot Instances.'
      },
      {
        number: 3,
        code: '5.3',
        title: 'Launching, Connecting (SSH/PuTTY) & Managing EC2 Instances',
        shortDescription:
          'Step-by-step EC2 Wizard: AMI selection, Security Groups (SSH/HTTP/HTTPS), Key Pairs (.pem/.ppk), CloudWatch, Auto Scaling & termination.',
        concept:
          'Launching an EC2 instance requires choosing an AMI, sizing compute/EBS storage, configuring virtual firewall rules via Security Groups, and downloading an SSH key pair (.pem) for secure remote access.',
        keyPoints: [
          'Security Groups act as virtual firewalls controlling inbound ports (SSH 22, HTTP 80, HTTPS 443).',
          'Linux/Mac SSH: Fix key permissions (`chmod 400 key.pem`) then connect via `ssh -i key.pem ec2-user@public-ip`.',
          'Windows Access: Convert `.pem` to `.ppk` with PuTTYgen and connect via PuTTY.',
          'Lifecycle Management: Elastic Load Balancing, Auto Scaling, EBS Snapshots, and Termination.'
        ],
        formulaOrSyntax:
          'chmod 400 my-key-pair.pem\nssh -i /path/to/my-key-pair.pem ec2-user@54.123.45.67',
        realWorldApplication:
          'Spinning up a secure Ubuntu EC2 cloud server in 2 minutes to deploy Python backends and web applications.'
      },
      {
        number: 4,
        code: '5.4',
        title: 'Amazon Elastic Block Store (EBS) & Volume Types',
        shortDescription:
          'Persistent block storage attached to EC2, KMS encryption, point-in-time S3 snapshots, and SSD/HDD volume tiers.',
        concept:
          'Amazon EBS provides persistent, low-latency block-level storage volumes for EC2 instances—retaining data even after an instance stops—with automatic AZ replication and S3-backed snapshots.',
        keyPoints: [
          'Key Features: Persistent storage, dynamic resizing without downtime, KMS encryption, and S3 snapshots.',
          'SSD Volumes: General Purpose SSD (`gp2`/`gp3` for balanced workloads) & Provisioned IOPS SSD (`io1`/`io2` for I/O-intensive DBs).',
          'HDD Volumes: Throughput Optimized HDD (`st1` for big data/logs) & Cold HDD (`sc1` for infrequent access).'
        ],
        formulaOrSyntax:
          'EC2 Instance <--[Block Mount]--> EBS Volume (gp3 / io2) --[Snapshot]--> Amazon S3',
        realWorldApplication:
          'Attaching `io2` EBS volumes to high-throughput transactional databases and automating nightly snapshots.'
      },
      {
        number: 5,
        code: '5.5',
        title: 'Amazon Simple Storage Service (S3) & Storage Classes',
        shortDescription:
          'Object storage with 99.999999999% (11 9s) durability, 6 storage classes, SSE-S3/KMS encryption, Versioning, Lifecycle & S3 Select.',
        concept:
          'Amazon S3 stores unlimited objects across multiple facilities with 11-9s durability, offering lifecycle rules across 6 cost-tiered storage classes and SQL querying via S3 Select.',
        keyPoints: [
          '6 Storage Classes: S3 Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier (minutes–hours), Glacier Deep Archive (up to 12 hours).',
          'Security & Management: SSE-S3/KMS encryption, IAM/Bucket Policies/ACLs, Versioning, Object Lock, Lifecycle transitions.',
          'Comparison (Table 9.3): S3 excels for persistent/archival data; EBS excels for operational OS/DB blocks; CloudFront excels for object streaming.'
        ],
        formulaOrSyntax:
          'S3 Standard (Hot) --[30d Lifecycle]--> Standard-IA --[90d]--> Glacier Deep Archive',
        realWorldApplication:
          'Storing massive raw CSV/Parquet data lakes, ML model weights, and static website assets durably.'
      },
      {
        number: 6,
        code: '5.6',
        title: 'Amazon SimpleDB: Schema-Free Data & CLI Workflow',
        shortDescription:
          'Lightweight schema-free NoSQL storage with automatic indexing, Domain/Item/Attribute model, limits, and AWS CLI examples.',
        concept:
          'Amazon SimpleDB is a flexible, automatically indexed non-relational store organizing records into Domains, Items, and key-value Attributes for lightweight applications.',
        keyPoints: [
          'Schema-Free & Auto-Indexed: Items within a Domain can hold varying attributes; all attributes are indexed automatically.',
          'Limitations: 10 GB max per Domain, 256 attributes max per Item, 1 KB max per attribute.',
          'CLI Workflow: `create-domain`, `put-attributes`, `select` SQL-like queries, and `delete-attributes`.'
        ],
        formulaOrSyntax:
          'aws simpledb put-attributes --domain-name MyDomain --item-name Item1 --attributes Name=John Age=30\naws simpledb select --select-expression "select * from MyDomain where Age > \'25\'"',
        realWorldApplication:
          'Storing lightweight S3 object metadata, session tokens, or SQS message logs across Multiple AZs.'
      },
      {
        number: 7,
        code: '5.7',
        title: 'Amazon Relational Database Service (RDS) & Aurora',
        shortDescription:
          'Managed relational engines (Aurora, PostgreSQL, MySQL, MariaDB, Oracle, SQL Server), Multi-AZ failover, Read Replicas & Instance Classes.',
        concept:
          'Amazon RDS automates relational database provisioning, patching, backups, Multi-AZ high availability, and read-replica scaling across major SQL engines and high-speed Amazon Aurora.',
        keyPoints: [
          'Supported Engines: Amazon Aurora (up to 5x faster than MySQL, 3x faster than PostgreSQL), MySQL, PostgreSQL, MariaDB, Oracle, SQL Server.',
          'High Availability: Multi-AZ synchronous standby failover, automated point-in-time backups, and Read Replicas.',
          'Instance Sizing (Table 5.4): Scales from Small DB (1.7 GB RAM) up to Quadruple Extra Large (68 GB RAM).'
        ],
        formulaOrSyntax:
          'App Fleet --[Writes]--> RDS Primary (AZ-1) ==[Sync Replication]==> Standby (AZ-2)\nApp Fleet --[Reads]---> RDS Read Replicas',
        realWorldApplication:
          'Powering e-commerce orders, ERP/CRM systems, and banking applications requiring strict ACID compliance.'
      },
      {
        number: 8,
        code: '5.8',
        title: 'Choosing an AWS Database Service (7-Step Decision Tree)',
        shortDescription:
          'Architectural decision framework across RDS/Aurora, DynamoDB, Redshift, ElastiCache, Neptune, DocumentDB, Timestream, and QLDB.',
        concept:
          'Selecting the right AWS database depends on data model (relational, key-value, document, graph, time-series, ledger), query complexity, caching latency, and scale.',
        keyPoints: [
          '1. Relational/ACID -> RDS / Aurora | 2. Unstructured Key-Value -> DynamoDB | 3. Large Analytics Warehouse -> Redshift.',
          '4. Sub-ms In-Memory Cache -> ElastiCache (Redis/Memcached) | 5. Graph Relationships -> Amazon Neptune.',
          '6. IoT/DevOps Time Series -> Amazon Timestream | 7. Immutable Cryptographic Ledger -> Amazon QLDB | Document MongoDB -> DocumentDB.'
        ],
        formulaOrSyntax:
          'ACID SQL → RDS/Aurora | Key-Value → DynamoDB | OLAP → Redshift | Cache → ElastiCache | Graph → Neptune',
        realWorldApplication:
          'Designing polyglot cloud architectures combining DynamoDB for user sessions, RDS for billing, and Redshift for BI analytics.'
      }
    ]
  }
];
