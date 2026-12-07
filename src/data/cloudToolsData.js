export const cloudToolsData = [
  {
    id: 'aws-ec2',
    name: 'Amazon EC2',
    category: 'IaaS Compute',
    badgeColor: '#0284c7',
    iconType: 'cloud',
    shortDescription:
      'Resizable virtual compute instances (AMIs) in Amazon Web Services supporting On-Demand, Reserved, and Spot pricing models.',
    mainUse: 'Provisioning cloud Linux/Windows VMs with Security Groups, SSH key pairs, and Auto Scaling.',
    commandSnippet: 'ssh -i /path/to/my-key-pair.pem ec2-user@54.123.45.67',
    features: ['Custom AMIs', 'Security Groups', 'Elastic Load Balancing', 'Multi-AZ'],
    docsUrl: 'https://docs.aws.amazon.com/ec2/',
    officialUrl: 'https://aws.amazon.com/ec2/'
  },
  {
    id: 'aws-s3',
    name: 'Amazon S3 & EBS',
    category: 'Cloud Storage',
    badgeColor: '#0d9488',
    iconType: 'database',
    shortDescription:
      'Durable 11-nines object storage (S3) across 6 cost tiers alongside persistent block volumes (EBS gp3/io2) for EC2.',
    mainUse: 'Static website hosting, data lake storage, snapshots, KMS encryption, and S3 Select.',
    commandSnippet: 'aws s3 cp ./catalogue.html s3://mbu-bookstore-bucket/',
    features: ['11 9s Durability', 'Lifecycle Policies', 'EBS Snapshots', 'SSE-S3 / KMS'],
    docsUrl: 'https://docs.aws.amazon.com/s3/',
    officialUrl: 'https://aws.amazon.com/s3/'
  },
  {
    id: 'aws-lambda',
    name: 'AWS Lambda & Qwiklabs',
    category: 'Serverless (FaaS)',
    badgeColor: '#d97706',
    iconType: 'terminal',
    shortDescription:
      'Event-driven serverless compute executing code automatically in response to S3 uploads or HTTP triggers.',
    mainUse: 'Zero-server event pipelines monitored via Amazon CloudWatch Logs.',
    commandSnippet: 'aws lambda invoke --function-name s3-event-processor response.json',
    features: ['Auto-Scaling', 'Pay-Per-Request', 'S3 Event Triggers', 'CloudWatch Logs'],
    docsUrl: 'https://docs.aws.amazon.com/lambda/',
    officialUrl: 'https://aws.amazon.com/lambda/'
  },
  {
    id: 'gcp-paas',
    name: 'Google App Engine & Pub/Sub',
    category: 'PaaS Platforms',
    badgeColor: '#4f46e5',
    iconType: 'cloud',
    shortDescription:
      'Google Cloud PaaS suite featuring App Engine (GAE), Cloud Run, Cloud Functions, Pub/Sub messaging, and Dialogflow.',
    mainUse: 'Deploying auto-scaling web apps, pull subscribers, and conversational assistants.',
    commandSnippet: 'gcloud app deploy app.yaml',
    features: ['App Engine', 'Cloud Run', 'Pub/Sub Topics', 'Dialogflow'],
    docsUrl: 'https://cloud.google.com/appengine/docs',
    officialUrl: 'https://cloud.google.com/'
  },
  {
    id: 'azure-cloud',
    name: 'Microsoft Azure & AKS',
    category: 'PaaS Platforms',
    badgeColor: '#2563eb',
    iconType: 'layout',
    shortDescription:
      'Enterprise Microsoft Cloud offering Azure App Service, Azure Functions, AKS, Cosmos DB, SQL Azure, and AppFabric.',
    mainUse: 'Managed web apps, global NoSQL/SQL databases, and hybrid Service Bus messaging.',
    commandSnippet: 'az webapp up --name mbu-cloud-app --runtime "PYTHON:3.11"',
    features: ['App Service', 'AKS Kubernetes', 'Cosmos DB', 'Azure AD SSO'],
    docsUrl: 'https://learn.microsoft.com/en-us/azure/',
    officialUrl: 'https://azure.microsoft.com/'
  },
  {
    id: 'virtualbox-hypervisor',
    name: 'VirtualBox & Hypervisors',
    category: 'Virtualization',
    badgeColor: '#059669',
    iconType: 'cpu',
    shortDescription:
      'Type 1 (Xen, KVM, Hyper-V, ESXi) and Type 2 (Oracle VirtualBox, Virtual PC) virtualization hypervisors for multi-OS VMs.',
    mainUse: 'Running isolated Ubuntu LTS and Windows guest VMs on host hardware.',
    commandSnippet: 'VBoxManage createvm --name "Ubuntu-IaaS-VM" --ostype Ubuntu_64 --register',
    features: ['Type 1 & Type 2', 'CPU/RAM Isolation', 'Snapshots', 'Live Migration'],
    docsUrl: 'https://www.virtualbox.org/manual/',
    officialUrl: 'https://www.virtualbox.org/'
  },
  {
    id: 'docker-k8s',
    name: 'Docker & Kubernetes',
    category: 'Virtualization',
    badgeColor: '#0891b2',
    iconType: 'code',
    shortDescription:
      'OS-level containerization packaging apps with dependencies alongside Kubernetes cluster scheduling and scaling.',
    mainUse: 'Portable microservices orchestration across hybrid and multi-cloud clusters.',
    commandSnippet: 'docker build -t cloud-app:v1 . && kubectl apply -f deployment.yaml',
    features: ['OS Containers', 'Cluster Orchestration', 'Auto-Healing', 'Zero Lock-In'],
    docsUrl: 'https://docs.docker.com/',
    officialUrl: 'https://www.docker.com/'
  },
  {
    id: 'cloud-sim-iot',
    name: 'Cloud Analyst & ThingSpeak',
    category: 'Simulation & IoT',
    badgeColor: '#7c3aed',
    iconType: 'chart',
    shortDescription:
      'Simulation & telemetry tools including Cloud Analyst (Load Balancing/Broker policies) and ThingSpeak IoT Cloud.',
    mainUse: 'Simulating multi-region data centers and visualizing live IoT sensor streams.',
    commandSnippet: 'curl "https://api.thingspeak.com/update?api_key=YOUR_KEY&field1=42"',
    features: ['Data Center Sim', 'Load Balancing', 'IoT Channels', 'RRDTool Metrics'],
    docsUrl: 'https://thingspeak.com/docs',
    officialUrl: 'https://thingspeak.com/'
  }
];
