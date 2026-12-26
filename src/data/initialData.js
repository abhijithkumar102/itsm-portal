export const ROLE_DEFINITIONS = {
  user: {
    id: 'user',
    name: 'User',
    icon: '👤',
    purpose: 'Raise IT tickets',
    access: 'Create & view own tickets',
    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30'
  },
  employee: {
    id: 'employee',
    name: 'Employee',
    icon: '🧑‍💻',
    purpose: 'Handle & manage tickets',
    access: 'View, assign, update & resolve tickets',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30'
  }
};

export const INITIAL_USERS = [
  {
    id: 'EMP001',
    employeeId: 'EMP001',
    name: 'Abhijith',
    email: 'aabhijithkumarv@gmail.com',
    password: 'Admin@123',
    role: 'employee',
    department: 'IT Service Management',
    jobRole: 'IT Senior Administrator',
    phone: '+1 (555) 019-2834',
    location: 'Grand Rapids'
  },
  {
    id: 'EMP002',
    employeeId: 'EMP002',
    name: 'Alex Johnson',
    email: 'user@enterprise.com',
    password: 'User@12345',
    role: 'user',
    department: 'Finance & Operations',
    jobRole: 'Financial Analyst',
    phone: '+1 (555) 014-9821',
    location: 'New York'
  }
];

export const CATEGORY_SUBCATEGORIES = {
  'Hardware': [
    'Keyboard (Wired / Wireless)',
    'Mouse / Trackpad',
    'Headset / Headphones / Microphone',
    'Webcam / Video Camera',
    'Docking Station / USB Hub',
    'Power Adapter / Charger / Cable',
    'Monitor / External Dual Screen',
    'Workstation / Desktop PC',
    'Laptop / Notebook',
    'Printer / Scanner / Multi-function Printer',
    'RAM / Memory Upgrade',
    'SSD / Hard Drive / NVMe Drive',
    'Graphics Card / GPU Hardware',
    'Ethernet Cable / Dongle / Adapter',
    'Speakers / Audio Device',
    'Barcode Scanner / Card Reader',
    'Uninterruptible Power Supply (UPS)',
    'Other / Custom Hardware Item'
  ],
  'Software': [
    'Operating System (Windows 11 / macOS / Linux)',
    'Office 365 / Productivity Apps',
    'Web Browsers (Chrome / Edge / Firefox)',
    'Antivirus / Defender / Security Agent',
    'Specialized Business LOB Apps',
    'Developer Tools (VS Code, Git, Docker, IDEs)',
    'PDF Reader / Editor (Adobe Acrobat)',
    'Accounting / ERP / CRM Software',
    'Communications (Zoom / Slack / Teams)',
    'Graphic / Media Tools (Photoshop, CAD)',
    'Other / Custom Software Application'
  ],
  'Network': [
    'Wi-Fi Wireless Connectivity & Password',
    'LAN Wired Network Cable / Port Connection',
    'VPN Client & Remote Gateway Access',
    'IP Address Conflict / DHCP Lease Error',
    'Firewall Network Port Access Request',
    'Router & Switch Port Defect',
    'Speed Degradation & Bandwidth Slowness',
    'Internet Outage / WAN Link Down',
    'Network Printer Connection Issue',
    'Other / Custom Network Issue'
  ],
  'Security': [
    'Phishing Email / Malicious Attachment Alert',
    'Suspicious Ransomware / Virus Detection',
    'Lost or Stolen Device (Laptop / Phone)',
    'Firewall Access / Port Clearance',
    'USB Storage Access Permission Request',
    'SSL Certificate / Encryption Key Issue',
    'Security Audit & Compliance Assessment',
    'MFA Token / Authenticator Reset',
    'Other / Custom Security Event'
  ],
  'Email': [
    'Outlook Desktop Client Sync Error',
    'Mailbox Full / Storage Quota Overflow',
    'Distribution List / Shared Mailbox Access',
    'Email Delivery Failure / Bounce Back',
    'Spam Filter False Positive / Whitelist',
    'Email Signature & Branding Template',
    'Auto-Responder / Out of Office Setting',
    'Other / Custom Email Concern'
  ],
  'Access': [
    'Password Reset & Account Unlock',
    'Shared Drive & Folder Permission Grant',
    'Active Directory Group Membership',
    'Single Sign-On (SSO) Portal Login',
    'Multi-Factor Authentication (MFA) Setup',
    'Remote Desktop (RDP) Access',
    'SAP / Database System Access Level',
    'Admin Rights / Local Privilege Elevation',
    'Other / Custom Access Request'
  ],
  'Microsoft 365': [
    'Microsoft Teams Call, Video & Audio Failure',
    'SharePoint Site / Document Library Permission',
    'OneDrive File Synchronization & Conflict',
    'Exchange Mailbox License & Forwarding',
    'M365 Apps License Activation Error',
    'Power BI / Power Automate Access',
    'Yammer / Viva Engage Support',
    'Other / Custom M365 Issue'
  ],
  'Server': [
    'High CPU & Process Spikes',
    'Memory Leak & Out Of Memory (OOM)',
    'Disk Storage Space Capacity Exceeded',
    'Server Reboot / OS Crash Shutdown',
    'Database Connection Pool Exhaustion',
    'Active Directory / LDAP Domain Controller',
    'IIS / Web Server HTTP 500 Failure',
    'Backup Failure / Data Snapshot Error',
    'Other / Custom Server Fault'
  ],
  'EM Incident': [
    'Enterprise Manager Connector Alert',
    'CPU Warning / Critical Threshold Exceeded',
    'Memory Utilization Over Threshold',
    'Monitoring Agent Down / Heartbeat Lost',
    'Database Storage Threshold Crossed',
    'Custom Metric Alert Triggered'
  ]
};

export const INITIAL_TICKETS = [
  {
    id: 'INC0001212',
    type: 'incident',
    number: 'INC0001212',
    caller: 'Abhijith',
    employeeId: 'EMP001',
    email: 'aabhijithkumarv@gmail.com',
    opened: '2026-09-18 01:08:18',
    openedBy: 'Abhijith',
    location: 'Grand Rapids',
    category: 'Hardware',
    subcategory: 'Keyboard (Wired / Wireless)',
    configurationItem: 'Prod-SRV-01',
    impact: '1 - High',
    urgency: '1 - High',
    priority: 'Critical',
    priorityCode: '1 - Critical',
    responseTarget: '1 hour',
    contactType: 'Self-Service Portal',
    state: 'Open',
    assignmentGroup: 'IT Service Desk',
    assignedTo: 'Abhijith',
    shortDescription: 'Wireless Keyboard spacebar key stuck and not responding.',
    detailedDescription: 'Dell wireless keyboard spacebar key hard stuck during morning office startup.',
    watchList: [],
    workNotesList: [],
    additionalComments: 'Replacement keyboard requested.',
    workNotes: 'Checking inventory for wireless keyboard replacement.',
    activityLog: [
      {
        id: 'act_1',
        timestamp: '2026-09-18 01:08:18',
        author: 'Abhijith',
        text: 'Ticket created via Self-Service Portal.'
      }
    ]
  },
  {
    id: 'REQ0001001',
    type: 'request',
    number: 'REQ0001001',
    caller: 'Alex Johnson',
    employeeId: 'EMP002',
    email: 'user@enterprise.com',
    opened: '2026-08-19 10:15:00',
    openedBy: 'Alex Johnson',
    location: 'New York',
    category: 'Microsoft 365',
    subcategory: 'M365 Apps License Activation Error',
    configurationItem: 'Workstation-Win11',
    impact: '3 - Low',
    urgency: '3 - Low',
    priority: 'Low',
    priorityCode: '4 - Low',
    responseTarget: '8 hours',
    contactType: 'Self-Service Portal',
    state: 'In Progress',
    approvalStatus: 'Approved',
    assignmentGroup: 'IT Service Desk',
    assignedTo: 'Abhijith',
    shortDescription: 'Requesting license approval for Microsoft 365 Enterprise Tools.',
    detailedDescription: 'Need access to M365 Business Premium apps for financial modeling and team collaboration.',
    watchList: [],
    workNotesList: [],
    additionalComments: 'Needed for business analytics and daily work.',
    workNotes: 'License key allocated. Provisioning software bundle.',
    activityLog: [
      {
        id: 'act_req_1',
        timestamp: '2026-08-19 10:15:00',
        author: 'Alex Johnson',
        text: 'Service Request created via Self-Service Portal.'
      }
    ]
  },
  {
    id: 'CHG0001002',
    type: 'change',
    number: 'CHG0001002',
    caller: 'Abhijith',
    employeeId: 'EMP001',
    email: 'aabhijithkumarv@gmail.com',
    opened: '2026-08-18 16:30:00',
    openedBy: 'Abhijith',
    location: 'Grand Rapids',
    category: 'Server',
    subcategory: 'Database Connection Pool Exhaustion',
    configurationItem: 'PostgreSQL DB Cluster',
    impact: '2 - Medium',
    urgency: '2 - Medium',
    priority: 'Medium',
    priorityCode: '3 - Medium',
    responseTarget: '4 hours',
    contactType: 'Change Advisory Board',
    state: 'Open',
    changeType: 'Normal',
    approvalStatus: 'Approved',
    plannedStartDate: '2026-08-24 02:00:00',
    plannedEndDate: '2026-08-24 05:00:00',
    businessJustification: 'Security patch vulnerability update for core database engine.',
    riskLevel: 'Medium',
    assignmentGroup: 'Database Admin Team',
    assignedTo: 'Abhijith',
    shortDescription: 'Scheduled major security patch update for PostgreSQL production database.',
    detailedDescription: 'Routine patch deployment to address CVE security advisory on production database nodes.',
    watchList: [],
    workNotesList: [],
    additionalComments: 'Maintenance window scheduled for Sunday 02:00 AM UTC.',
    workNotes: 'Backup completed. CAB approval granted.',
    activityLog: [
      {
        id: 'act_chg_1',
        timestamp: '2026-08-18 16:30:00',
        author: 'Abhijith',
        text: 'Change request submitted for CAB Review.'
      }
    ]
  },
  {
    id: 'PRB0001003',
    type: 'problem',
    number: 'PRB0001003',
    caller: 'Abhijith',
    employeeId: 'EMP001',
    email: 'aabhijithkumarv@gmail.com',
    opened: '2026-08-17 09:00:00',
    openedBy: 'Abhijith',
    location: 'Grand Rapids',
    category: 'Network',
    subcategory: 'VPN Client & Remote Gateway Access',
    configurationItem: 'Cisco Gateway Firewall',
    impact: '1 - High',
    urgency: '2 - Medium',
    priority: 'High',
    priorityCode: '2 - High',
    responseTarget: '2 hours',
    contactType: 'Monitoring System',
    state: 'In Progress',
    relatedIncidents: 'INC0000998, INC0001045',
    symptoms: 'Intermittent packet loss and tunnel reset every afternoon at peak load.',
    rootCause: 'Memory buffer exhaustion on firewall firmware build v4.2.',
    workaround: 'Automatic daily reload script scheduled at 03:00 AM.',
    permanentFix: 'Upgrade firewall firmware to v4.5 patch release.',
    assignmentGroup: 'Network Engineering',
    assignedTo: 'Abhijith',
    shortDescription: 'Investigating root cause for recurring inter-office VPN dropouts.',
    detailedDescription: 'Multiple incidents filed regarding VPN drops during peak hours across remote offices.',
    watchList: [],
    workNotesList: [],
    additionalComments: 'Root cause analysis in progress.',
    workNotes: 'Inspecting firewall log spikes during peak traffic hours.',
    activityLog: [
      {
        id: 'act_prb_1',
        timestamp: '2026-08-17 09:00:00',
        author: 'Abhijith',
        text: 'Problem ticket logged after 3 recurring incident reports.'
      }
    ]
  }
];
