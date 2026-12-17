export interface Practice {
  id: string
  domain: string
  domainCode: string
  title: string
  requirement: string
  pointValue: number
  evidenceInstructions: string[]
  remediationSteps: string[]
}

export interface Domain {
  code: string
  name: string
  practices: Practice[]
}

const practices: Practice[] = [
  // ── 3.1 Access Control ──────────────────────────────────────────────────
  {
    id: '3.1.1', domain: 'Access Control', domainCode: 'AC', title: 'Authorized Access Control',
    requirement: 'Limit system access to authorized users, processes acting on behalf of authorized users, and devices (including other systems).',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot your Active Directory, Azure AD, or Google Workspace user list showing only active, authorized accounts.',
      'Screenshot your firewall or network access control policy showing unauthorized devices are blocked.',
      'Screenshot any access control lists (ACLs) for systems storing CUI.',
    ],
    remediationSteps: [
      'Create individual accounts in Active Directory, Azure AD, or Google Workspace for each authorized user.',
      'Remove all shared or generic login accounts (e.g., "admin", "user1").',
      'Configure your firewall to block devices that are not on an approved list.',
      'Document which users and devices are authorized to access each system.',
    ],
  },
  {
    id: '3.1.2', domain: 'Access Control', domainCode: 'AC', title: 'Authorized Transactions and Functions',
    requirement: 'Limit system access to the types of transactions and functions that authorized users are permitted to execute.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot role-based permissions in your directory service showing what each role can do.',
      'Screenshot Group Policy or IAM policy settings that restrict specific functions by user role.',
    ],
    remediationSteps: [
      'Implement role-based access control (RBAC) — assign permissions based on job function, not individual.',
      'Define what each role can read, write, delete, and execute on each system.',
      'Remove any permissions that users do not actively need for their job.',
    ],
  },
  {
    id: '3.1.3', domain: 'Access Control', domainCode: 'AC', title: 'Control CUI Flow',
    requirement: 'Control the flow of CUI in accordance with approved authorizations.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot your Data Loss Prevention (DLP) policy settings in Microsoft Purview or similar tool.',
      'Screenshot sensitivity labels applied to CUI documents.',
      'Screenshot email rules preventing CUI from being sent to unauthorized external addresses.',
    ],
    remediationSteps: [
      'Implement Microsoft Purview (included in M365 Business Premium) or a similar DLP tool.',
      'Apply sensitivity labels to all CUI documents so the system can track and control their flow.',
      'Configure email rules to block or warn when CUI is sent to unauthorized recipients.',
      'Create a data flow diagram showing where CUI enters, is processed, and exits your systems.',
    ],
  },
  {
    id: '3.1.4', domain: 'Access Control', domainCode: 'AC', title: 'Separation of Duties',
    requirement: 'Separate the duties of individuals to reduce the risk of malevolent activity without collusion.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot showing different accounts/roles used for different sensitive functions.',
      'Share a documented separation of duties matrix or policy.',
    ],
    remediationSteps: [
      'Ensure no single person can both approve and execute sensitive transactions (e.g., approve a purchase AND cut the check).',
      'Separate IT administration from financial approvals.',
      'Document your separation of duties policy and include it in your SSP.',
    ],
  },
  {
    id: '3.1.5', domain: 'Access Control', domainCode: 'AC', title: 'Least Privilege',
    requirement: 'Employ the principle of least privilege, including for specific security functions and privileged accounts.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot user permission settings showing each user only has the minimum access they need.',
      'Screenshot a privileged account audit showing the list is minimal and justified.',
    ],
    remediationSteps: [
      'Audit all user accounts and remove permissions that are not required for the user\'s current job.',
      'Create separate admin accounts for IT staff — they should use regular accounts for day-to-day tasks.',
      'Review permissions quarterly and remove access when job roles change.',
    ],
  },
  {
    id: '3.1.6', domain: 'Access Control', domainCode: 'AC', title: 'Non-Privileged Account Use',
    requirement: 'Use non-privileged accounts or roles when accessing non-security functions.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot showing IT staff have two accounts: a standard account and a separate admin account.',
      'Screenshot Group Policy or MDM policy requiring admin accounts only be used for administrative tasks.',
    ],
    remediationSteps: [
      'Create separate admin accounts for all IT staff (e.g., john.smith vs. admin.john.smith).',
      'Train IT staff to use their standard account for email, browsing, and non-admin tasks.',
      'Only log into admin accounts when performing administrative work.',
    ],
  },
  {
    id: '3.1.7', domain: 'Access Control', domainCode: 'AC', title: 'Privileged Function Execution',
    requirement: 'Prevent non-privileged users from executing privileged functions and capture in audit logs.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of User Account Control (UAC) settings enabled on Windows systems.',
      'Screenshot showing standard users cannot install software or change system settings.',
      'Screenshot of a UAC prompt confirming that elevation is required.',
    ],
    remediationSteps: [
      'Enable User Account Control (UAC) on all Windows machines at the highest setting.',
      'Remove local administrator rights from all standard user accounts.',
      'Use Microsoft Intune, Endpoint Manager, or Group Policy to enforce this across all devices.',
    ],
  },
  {
    id: '3.1.8', domain: 'Access Control', domainCode: 'AC', title: 'Unsuccessful Login Attempts',
    requirement: 'Limit unsuccessful logon attempts.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of Account Lockout Policy in Group Policy showing lockout threshold (5 attempts) and duration.',
      'Screenshot of equivalent setting in Azure AD or your identity provider.',
    ],
    remediationSteps: [
      'In Active Directory: Set account lockout policy to lock after 5 failed attempts for 15 minutes.',
      'In Azure AD: Enable Smart Lockout under Security > Authentication methods.',
      'For cloud apps: Enable similar lockout settings in each application\'s security settings.',
    ],
  },
  {
    id: '3.1.9', domain: 'Access Control', domainCode: 'AC', title: 'Privacy and Security Notices',
    requirement: 'Provide privacy and security notices consistent with CUI rules.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of the login banner displayed on systems before users authenticate.',
      'Screenshot of the banner text, confirming it states unauthorized use is prohibited.',
    ],
    remediationSteps: [
      'Add a login banner to Windows systems via Group Policy (Computer Configuration > Windows Settings > Security Settings > Local Policies > Security Options > "Interactive logon: Message text").',
      'Add a login warning to Azure AD sign-in page via Azure AD > Company Branding.',
      'Banner should state: system is for authorized use only, activity is monitored, unauthorized access is a crime.',
    ],
  },
  {
    id: '3.1.10', domain: 'Access Control', domainCode: 'AC', title: 'Session Lock',
    requirement: 'Use session lock with pattern-hiding displays after a period of inactivity.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of screen saver/lock settings showing 15-minute (or less) timeout with password required.',
      'Screenshot of Group Policy setting: Computer Configuration > Policies > Windows Settings > Security Settings > Local Policies > Security Options > "Interactive logon: Machine inactivity limit".',
    ],
    remediationSteps: [
      'Configure screen lock to activate after 15 minutes of inactivity on all workstations.',
      'Via Group Policy: set "Machine inactivity limit" to 900 seconds.',
      'Require password to unlock — do not allow PIN only on CUI systems.',
      'Apply to all desktops and laptops company-wide.',
    ],
  },
  {
    id: '3.1.11', domain: 'Access Control', domainCode: 'AC', title: 'Session Termination',
    requirement: 'Terminate (automatically) a user session after a defined condition.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of session timeout settings in key applications (web apps, VPN).',
      'Screenshot of Conditional Access session control settings in Azure AD.',
    ],
    remediationSteps: [
      'Configure browser session timeouts in Microsoft 365 (Azure AD > Conditional Access > Session controls).',
      'Set VPN session idle timeout (typically 30 minutes).',
      'Configure any web applications to terminate sessions after inactivity.',
    ],
  },
  {
    id: '3.1.12', domain: 'Access Control', domainCode: 'AC', title: 'Remote Access Monitoring',
    requirement: 'Monitor and control remote access sessions.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of VPN logs showing remote access session activity.',
      'Screenshot of remote access monitoring dashboard or reports.',
      'Screenshot of your remote access policy document.',
    ],
    remediationSteps: [
      'Deploy a business VPN (Cisco AnyConnect, Palo Alto GlobalProtect, or cloud-based).',
      'Enable detailed logging for all VPN/remote access connections.',
      'Review remote access logs at least monthly for unusual activity.',
      'Create a formal remote access policy requiring VPN for all remote work.',
    ],
  },
  {
    id: '3.1.13', domain: 'Access Control', domainCode: 'AC', title: 'Remote Access Encryption',
    requirement: 'Employ cryptographic mechanisms to protect the confidentiality of remote access sessions.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of VPN configuration showing AES-256 or equivalent encryption.',
      'Screenshot of TLS 1.2+ configuration on remote access portals.',
    ],
    remediationSteps: [
      'Ensure your VPN uses AES-256 encryption — verify in the VPN configuration settings.',
      'Disable older protocols: SSLv3, TLS 1.0, TLS 1.1 on all remote access systems.',
      'Use TLS 1.2 or higher for all web-based remote access portals.',
    ],
  },
  {
    id: '3.1.14', domain: 'Access Control', domainCode: 'AC', title: 'Remote Access via Managed Points',
    requirement: 'Route remote access via managed access control points.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of network diagram showing all remote access routes through the VPN gateway.',
      'Screenshot of firewall rules blocking direct RDP/SSH access from the internet.',
    ],
    remediationSteps: [
      'Require all remote workers to connect via company VPN before accessing any internal systems.',
      'Block direct RDP (port 3389) and SSH (port 22) access from the internet via firewall.',
      'All remote access must route through a centralized, monitored gateway.',
    ],
  },
  {
    id: '3.1.15', domain: 'Access Control', domainCode: 'AC', title: 'Privileged Commands via Remote',
    requirement: 'Authorize the execution of privileged commands via remote access only for documented operational needs.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of documented list of approved privileged remote commands.',
      'Screenshot of audit logs showing privileged remote command usage.',
    ],
    remediationSteps: [
      'Document which privileged commands (if any) are permitted during remote sessions.',
      'Require additional approval before executing privileged commands remotely.',
      'Log all privileged commands executed during remote sessions.',
    ],
  },
  {
    id: '3.1.16', domain: 'Access Control', domainCode: 'AC', title: 'Wireless Access Authorization',
    requirement: 'Authorize wireless access prior to allowing such connections.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of approved wireless device list or MAC address whitelist.',
      'Screenshot of WiFi authentication settings showing enterprise authentication (WPA2/WPA3 Enterprise).',
    ],
    remediationSteps: [
      'Implement WPA2 or WPA3 Enterprise authentication (requires a RADIUS server like Microsoft NPS).',
      'Maintain an approved device list and only allow registered devices on the work network.',
      'Create a separate guest WiFi network completely isolated from work systems.',
    ],
  },
  {
    id: '3.1.17', domain: 'Access Control', domainCode: 'AC', title: 'Wireless Access Protection',
    requirement: 'Protect wireless access using authentication and encryption.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of WiFi router/access point security settings showing WPA2/WPA3 and AES encryption.',
      'Screenshot confirming WEP and open/unsecured networks are disabled.',
    ],
    remediationSteps: [
      'Configure all work WiFi with WPA3 (preferred) or WPA2 Personal minimum.',
      'Set encryption to AES (not TKIP).',
      'Disable WEP — it is completely broken and provides no security.',
      'Use a strong, unique WiFi passphrase (minimum 20 characters).',
    ],
  },
  {
    id: '3.1.18', domain: 'Access Control', domainCode: 'AC', title: 'Mobile Device Control',
    requirement: 'Control connection of mobile devices.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of Mobile Device Management (MDM) enrollment showing all enrolled devices.',
      'Screenshot of MDM policy requiring minimum security settings on mobile devices.',
    ],
    remediationSteps: [
      'Deploy Microsoft Intune, Jamf, or similar MDM solution.',
      'Require all mobile devices that access company data to be enrolled in MDM.',
      'Set minimum security requirements: screen lock, encryption, OS version.',
      'Enable remote wipe capability for lost or stolen devices.',
    ],
  },
  {
    id: '3.1.19', domain: 'Access Control', domainCode: 'AC', title: 'Encrypt CUI on Mobile',
    requirement: 'Encrypt CUI on mobile devices and mobile computing platforms.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of device encryption status on laptops (BitLocker enabled on Windows, FileVault on Mac).',
      'Screenshot of MDM policy enforcing encryption on mobile devices.',
    ],
    remediationSteps: [
      'Enable BitLocker on all Windows laptops (Windows 10/11 Pro and Enterprise).',
      'Enable FileVault on all Mac laptops.',
      'Use MDM to enforce encryption requirements on iOS and Android devices.',
      'iPhones are encrypted by default when a passcode is set — verify passcode is required.',
    ],
  },
  {
    id: '3.1.20', domain: 'Access Control', domainCode: 'AC', title: 'External System Connections',
    requirement: 'Verify and control/limit connections to external systems.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of approved external system/vendor list.',
      'Screenshot of firewall outbound rules controlling external connections.',
    ],
    remediationSteps: [
      'Create and maintain an inventory of all external systems your company connects to.',
      'Review and approve all SaaS and cloud services before use.',
      'Configure firewall to restrict outbound connections to approved destinations.',
      'Establish security requirements for all third-party connections (BAAs, security questionnaires).',
    ],
  },
  {
    id: '3.1.21', domain: 'Access Control', domainCode: 'AC', title: 'Portable Storage on External Systems',
    requirement: 'Limit use of portable storage devices on external systems.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of Group Policy or MDM policy restricting USB storage use.',
      'Screenshot of removable media policy document.',
    ],
    remediationSteps: [
      'Disable USB storage on company devices via Group Policy: Computer Configuration > Administrative Templates > System > Removable Storage Access.',
      'If USB drives are needed, require them to be company-issued and encrypted (BitLocker To Go).',
      'Create a formal portable media policy and train employees.',
    ],
  },
  {
    id: '3.1.22', domain: 'Access Control', domainCode: 'AC', title: 'CUI on Public Systems',
    requirement: 'Control CUI posted or processed on publicly accessible systems.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot confirming your public website contains no CUI.',
      'Screenshot of content review process for any public-facing portals.',
    ],
    remediationSteps: [
      'Audit all public-facing websites and portals for CUI.',
      'Remove any CUI from public systems immediately.',
      'Implement a review process requiring security approval before publishing any content online.',
      'If a public portal must contain controlled data, implement authentication and access controls.',
    ],
  },

  // ── 3.2 Awareness and Training ──────────────────────────────────────────
  {
    id: '3.2.1', domain: 'Awareness & Training', domainCode: 'AT', title: 'Security Risk Awareness',
    requirement: 'Ensure that personnel are aware of security risks associated with their activities and of applicable policies and procedures.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of security awareness training platform showing all employees enrolled and completion rates.',
      'Screenshot of training completion certificates or records.',
    ],
    remediationSteps: [
      'Implement annual security awareness training for all employees.',
      'Free options: CISA has free training resources at cisa.gov. KnowBe4 offers free baseline tools.',
      'Paid options: KnowBe4, Proofpoint Security Awareness, Infosec IQ.',
      'Document completion and retain records for at least 3 years.',
    ],
  },
  {
    id: '3.2.2', domain: 'Awareness & Training', domainCode: 'AT', title: 'Role-Based Security Training',
    requirement: 'Ensure that personnel are trained to carry out their assigned information security responsibilities.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of role-specific training records for IT staff and privileged users.',
      'Screenshot of security responsibilities documented in job descriptions.',
    ],
    remediationSteps: [
      'Identify security responsibilities for each role (e.g., IT admin, HR, general staff).',
      'Document required training per role.',
      'Provide additional cybersecurity training for IT staff and those with privileged access.',
      'Track and document role-specific training completion.',
    ],
  },
  {
    id: '3.2.3', domain: 'Awareness & Training', domainCode: 'AT', title: 'Threat Recognition Training',
    requirement: 'Provide security awareness training on recognizing and reporting potential threats.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of phishing simulation campaign results.',
      'Screenshot of threat reporting training completion records.',
      'Screenshot of your security incident reporting process (e.g., how to report suspicious email).',
    ],
    remediationSteps: [
      'Run quarterly phishing simulation tests (KnowBe4 free trial, Proofpoint, or GoPhish for free).',
      'Train employees to recognize phishing, social engineering, and insider threats.',
      'Establish a clear process for reporting threats (dedicated email: security@yourcompany.com).',
      'Acknowledge and follow up on employee reports to reinforce the behavior.',
    ],
  },

  // ── 3.3 Audit and Accountability ────────────────────────────────────────
  {
    id: '3.3.1', domain: 'Audit & Accountability', domainCode: 'AU', title: 'Audit Log Creation',
    requirement: 'Create and retain system audit logs and records to enable the monitoring, analysis, investigation, and reporting of unlawful or unauthorized activity.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of Windows Event Log audit policy settings (success and failure auditing enabled).',
      'Screenshot of Azure AD sign-in and audit logs showing logs are retained.',
      'Screenshot of your log retention policy (minimum 90 days).',
    ],
    remediationSteps: [
      'Enable audit logging on all critical systems: Windows Event Log, Azure AD audit logs, firewall logs.',
      'Configure log retention: minimum 90 days locally, 1 year in archive.',
      'Consider Microsoft Sentinel (free tier available) for centralized log management.',
      'Ensure logs capture: logon events, privilege use, object access, policy changes.',
    ],
  },
  {
    id: '3.3.2', domain: 'Audit & Accountability', domainCode: 'AU', title: 'Individual Accountability',
    requirement: 'Ensure that the actions of individual system users can be traced to those users.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of audit log entries showing username, action, timestamp, and system.',
      'Screenshot confirming no shared accounts exist in your directory.',
    ],
    remediationSteps: [
      'Eliminate all shared accounts — every person must have their own unique account.',
      'Enable detailed audit logging that captures username with every action.',
      'Test your logs: perform an action and verify you can find it in the logs tied to your account.',
    ],
  },
  {
    id: '3.3.3', domain: 'Audit & Accountability', domainCode: 'AU', title: 'Logged Event Review',
    requirement: 'Review and update logged events.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your documented list of event types being logged.',
      'Screenshot of the last review of your logging configuration with date.',
    ],
    remediationSteps: [
      'Create a documented list of event categories you log (logins, file access, privilege use, etc.).',
      'Review the list annually or after any significant system changes.',
      'Compare against NIST SP 800-92 for guidance on recommended log events.',
    ],
  },
  {
    id: '3.3.4', domain: 'Audit & Accountability', domainCode: 'AU', title: 'Audit Failure Alerting',
    requirement: 'Alert in the event of an audit logging process failure.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of alerting configuration that fires when logging stops or fails.',
      'Screenshot of a test alert or alert history showing the mechanism works.',
    ],
    remediationSteps: [
      'Configure monitoring to alert (email/SMS) when Windows Event Log service stops.',
      'Set up SIEM alerts when no logs are received from a system for more than 1 hour.',
      'Test the alert mechanism annually to confirm it works.',
    ],
  },
  {
    id: '3.3.5', domain: 'Audit & Accountability', domainCode: 'AU', title: 'Audit Review and Analysis',
    requirement: 'Correlate audit record review, analysis, and reporting processes.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of SIEM or log management dashboard.',
      'Screenshot of weekly or monthly security log review reports.',
    ],
    remediationSteps: [
      'Implement Microsoft Sentinel (free tier) or a log aggregation tool.',
      'Set up correlation rules to detect suspicious patterns across multiple log sources.',
      'Conduct weekly log reviews — assign this responsibility to a specific person.',
    ],
  },
  {
    id: '3.3.6', domain: 'Audit & Accountability', domainCode: 'AU', title: 'Audit Reduction and Reporting',
    requirement: 'Provide audit record reduction and report generation to support analysis.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of log management tool showing search/filter capabilities.',
      'Screenshot of automated security reports generated from logs.',
    ],
    remediationSteps: [
      'Deploy a log aggregation tool (Microsoft Sentinel, Splunk Free, or ELK Stack).',
      'Set up automated weekly or daily security summary reports.',
      'Ensure logs can be searched efficiently to support incident investigation.',
    ],
  },
  {
    id: '3.3.7', domain: 'Audit & Accountability', domainCode: 'AU', title: 'Clock Synchronization',
    requirement: 'Provide a system capability that compares and synchronizes internal system clocks.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of NTP configuration on Windows (w32tm settings) or Linux (chrony/ntpd).',
      'Screenshot showing all systems are using the same time source.',
    ],
    remediationSteps: [
      'Configure all Windows systems to sync time via Group Policy (Windows Time Service).',
      'Use a consistent NTP source: time.windows.com or pool.ntp.org.',
      'Verify time synchronization is working: run "w32tm /query /status" on Windows.',
      'Accurate time is critical for correlating log entries across systems.',
    ],
  },
  {
    id: '3.3.8', domain: 'Audit & Accountability', domainCode: 'AU', title: 'Audit Log Protection',
    requirement: 'Protect audit information and audit tools from unauthorized access, modification, and deletion.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of access controls on your log storage showing only admins have access.',
      'Screenshot confirming standard users cannot modify or delete audit logs.',
    ],
    remediationSteps: [
      'Send logs to a separate, hardened system where only security admins have access.',
      'Configure Windows to prevent non-admins from clearing event logs.',
      'Set alerts if audit logs are modified or deleted.',
      'Consider write-once log storage for the highest assurance.',
    ],
  },
  {
    id: '3.3.9', domain: 'Audit & Accountability', domainCode: 'AU', title: 'Audit Management',
    requirement: 'Limit management of audit logging to a subset of privileged users.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot showing only designated security admin accounts can configure audit settings.',
      'Screenshot of RBAC showing audit management is limited to specific roles.',
    ],
    remediationSteps: [
      'Create a dedicated security admin role with audit management rights.',
      'Remove audit configuration rights from general IT staff.',
      'Document who has audit management access and review the list annually.',
    ],
  },

  // ── 3.4 Configuration Management ────────────────────────────────────────
  {
    id: '3.4.1', domain: 'Configuration Management', domainCode: 'CM', title: 'Baseline Configurations',
    requirement: 'Establish and maintain baseline configurations and inventories of organizational systems.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your system/asset inventory (spreadsheet, Lansweeper, or IT management tool).',
      'Screenshot of a documented baseline configuration for a standard workstation.',
    ],
    remediationSteps: [
      'Create an asset inventory spreadsheet listing all computers, servers, and network devices.',
      'Document the standard configuration for each system type (Windows laptop baseline, server baseline).',
      'Use the CIS Benchmarks (cisecurity.org) as your configuration baseline.',
      'Update the inventory whenever systems are added, changed, or retired.',
    ],
  },
  {
    id: '3.4.2', domain: 'Configuration Management', domainCode: 'CM', title: 'Security Configuration Settings',
    requirement: 'Establish and enforce security configuration settings.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of security hardening settings applied (Group Policy, MDM configuration profile).',
      'Screenshot of CIS Benchmark compliance scan results.',
    ],
    remediationSteps: [
      'Download and apply CIS Benchmarks for your operating systems (free at cisecurity.org).',
      'Use Group Policy to enforce security settings across all Windows workstations.',
      'Run vulnerability scans to identify and remediate misconfigurations.',
      'Document your approved security configuration settings.',
    ],
  },
  {
    id: '3.4.3', domain: 'Configuration Management', domainCode: 'CM', title: 'Change Control',
    requirement: 'Track, review, approve, and log changes to organizational systems.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of change management tickets or change log showing approvals.',
      'Screenshot of your change request form or process.',
    ],
    remediationSteps: [
      'Implement a change management process — even a simple spreadsheet is acceptable.',
      'Require written approval before making changes to production systems.',
      'Log every change: who made it, what was changed, when, and why.',
      'Review all changes monthly in a change advisory board (CAB) meeting.',
    ],
  },
  {
    id: '3.4.4', domain: 'Configuration Management', domainCode: 'CM', title: 'Security Impact Analysis',
    requirement: 'Analyze the security impact of changes prior to implementation.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of change management form including a security impact assessment field.',
      'Screenshot of a completed security review for a recent change.',
    ],
    remediationSteps: [
      'Add a mandatory security impact question to your change management process.',
      'For significant changes, have IT security review before implementation.',
      'Classify changes by risk (high/medium/low) and require proportional review.',
    ],
  },
  {
    id: '3.4.5', domain: 'Configuration Management', domainCode: 'CM', title: 'Access Restrictions for Change',
    requirement: 'Define, document, approve, and enforce physical and logical access restrictions associated with changes.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of change implementation access controls (who can deploy to production).',
      'Screenshot of your change authorization policy.',
    ],
    remediationSteps: [
      'Document who is authorized to implement changes in production.',
      'Restrict production access to only those who need it for their role.',
      'Require separate approval from the person implementing the change.',
    ],
  },
  {
    id: '3.4.6', domain: 'Configuration Management', domainCode: 'CM', title: 'Least Functionality',
    requirement: 'Employ the principle of least functionality.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of installed software list showing only necessary applications.',
      'Screenshot of disabled services on a CUI-handling system.',
    ],
    remediationSteps: [
      'Audit all installed software and remove applications not needed for business.',
      'Disable unnecessary Windows services (use CIS Benchmark as a guide).',
      'Remove games, personal apps, and trial software from company systems.',
    ],
  },
  {
    id: '3.4.7', domain: 'Configuration Management', domainCode: 'CM', title: 'Restrict Nonessential Programs',
    requirement: 'Restrict, disable, or prevent the use of nonessential programs.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of application control policy or software restriction settings.',
      'Screenshot of software installation policy in MDM/Group Policy.',
    ],
    remediationSteps: [
      'Implement application control using Windows Defender Application Control or AppLocker.',
      'Maintain an approved software list.',
      'Block installation of unapproved software via Group Policy or MDM.',
    ],
  },
  {
    id: '3.4.8', domain: 'Configuration Management', domainCode: 'CM', title: 'Application Allowlisting',
    requirement: 'Apply deny-by-exception policy to prevent use of unauthorized software.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of application allowlist configuration.',
      'Screenshot showing unauthorized software is blocked when attempted.',
    ],
    remediationSteps: [
      'Implement an allowlist — only pre-approved software can run.',
      'Use Windows Defender Application Control (WDAC) for allowlisting.',
      'Start with audit mode to understand your software environment before enforcing.',
      'Test that attempting to run unapproved software is blocked.',
    ],
  },
  {
    id: '3.4.9', domain: 'Configuration Management', domainCode: 'CM', title: 'User-Installed Software',
    requirement: 'Control and monitor user-installed software.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of software installation monitoring logs or MDM inventory.',
      'Screenshot of policy preventing users from installing unapproved software.',
    ],
    remediationSteps: [
      'Remove local administrator rights from standard users so they cannot install software.',
      'Use MDM to generate monthly reports of installed applications.',
      'Review for unauthorized software and remove promptly.',
    ],
  },

  // ── 3.5 Identification and Authentication ────────────────────────────────
  {
    id: '3.5.1', domain: 'Identification & Authentication', domainCode: 'IA', title: 'User Identification',
    requirement: 'Identify system users, processes acting on behalf of users, and devices.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your directory service (Azure AD, AD) showing all user accounts with unique IDs.',
      'Screenshot of your device inventory showing each device has a unique identifier.',
    ],
    remediationSteps: [
      'Ensure every user, service account, and device has a unique identifier.',
      'Use Active Directory, Azure AD, or a comparable directory service.',
      'Document all service accounts and what they are used for.',
    ],
  },
  {
    id: '3.5.2', domain: 'Identification & Authentication', domainCode: 'IA', title: 'User Authentication',
    requirement: 'Authenticate the identities of users, processes, or devices before allowing access.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot showing all systems require authentication before access.',
      'Screenshot confirming no systems have guest access or no-password access.',
    ],
    remediationSteps: [
      'Ensure every system and application requires login before granting access.',
      'Disable guest accounts on all systems.',
      'Remove any no-password or default-password access.',
    ],
  },
  {
    id: '3.5.3', domain: 'Identification & Authentication', domainCode: 'IA', title: 'Multi-Factor Authentication',
    requirement: 'Use multifactor authentication for local and network access to privileged accounts and for network access to non-privileged accounts.',
    pointValue: 5,
    evidenceInstructions: [
      'Screenshot of MFA enrollment status showing all users have MFA configured.',
      'Screenshot of Conditional Access policy requiring MFA for all accounts.',
      'Screenshot of the MFA registration page or authentication app setup.',
    ],
    remediationSteps: [
      'Enable MFA in Microsoft 365/Azure AD — go to Azure AD > Security > MFA.',
      'Require Microsoft Authenticator app (more secure than SMS).',
      'Use Conditional Access to enforce MFA for all logins, especially admin accounts.',
      'This is the single most impactful security control — prioritize this above all others.',
      'Free with Microsoft 365 Business Basic and above.',
    ],
  },
  {
    id: '3.5.4', domain: 'Identification & Authentication', domainCode: 'IA', title: 'Replay-Resistant Authentication',
    requirement: 'Employ replay-resistant authentication mechanisms.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of MFA using TOTP (time-based one-time password) or hardware key — not SMS only.',
      'Screenshot of authentication app showing time-based codes.',
    ],
    remediationSteps: [
      'Use authenticator apps (Microsoft Authenticator, Google Authenticator) rather than SMS for MFA.',
      'SMS codes can be intercepted — time-based codes from apps are more secure.',
      'For privileged accounts, consider hardware security keys (YubiKey).',
    ],
  },
  {
    id: '3.5.5', domain: 'Identification & Authentication', domainCode: 'IA', title: 'Identifier Management',
    requirement: 'Employ identifier management practices.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your user lifecycle management process or offboarding checklist.',
      'Screenshot showing departed employee accounts are disabled.',
    ],
    remediationSteps: [
      'Create a formal identity lifecycle process: create, modify, disable, delete.',
      'Immediately disable accounts the moment an employee leaves.',
      'Conduct a quarterly audit of all accounts — remove any that shouldn\'t exist.',
      'Assign unique identifiers that are never reused.',
    ],
  },
  {
    id: '3.5.6', domain: 'Identification & Authentication', domainCode: 'IA', title: 'Identifier Inactivity',
    requirement: 'Disable identifiers after a defined period of inactivity.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of inactive account policy setting (disable after 90 days).',
      'Screenshot of an inactive account audit report.',
    ],
    remediationSteps: [
      'Configure Azure AD or Active Directory to disable accounts inactive for 90 days.',
      'Run a quarterly report of inactive accounts.',
      'Set automated alerts for accounts unused for 60+ days.',
    ],
  },
  {
    id: '3.5.7', domain: 'Identification & Authentication', domainCode: 'IA', title: 'Password Complexity',
    requirement: 'Enforce a minimum password complexity and change requirements.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of password policy settings showing minimum 12 characters and complexity requirements.',
      'Screenshot of Group Policy or Azure AD password complexity settings.',
    ],
    remediationSteps: [
      'Set minimum password length to 12 characters.',
      'Require complexity: uppercase, lowercase, numbers, and symbols.',
      'Configure in Active Directory Group Policy or Azure AD Password Protection.',
      'Consider deploying a password manager (1Password, Bitwarden) company-wide.',
    ],
  },
  {
    id: '3.5.8', domain: 'Identification & Authentication', domainCode: 'IA', title: 'Password Reuse',
    requirement: 'Prohibit password reuse for a specified number of generations.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of password history policy set to 24 or more passwords.',
      'Screenshot of Group Policy > Account Policies > Password Policy > Password History setting.',
    ],
    remediationSteps: [
      'In Active Directory: Set "Enforce password history" to 24 passwords.',
      'In Azure AD: Password protection is enforced automatically for cloud accounts.',
      'This prevents users from cycling between a few familiar passwords.',
    ],
  },
  {
    id: '3.5.9', domain: 'Identification & Authentication', domainCode: 'IA', title: 'Temporary Passwords',
    requirement: 'Allow temporary password use with an immediate change requirement.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of "User must change password at next logon" checkbox enabled for new accounts.',
      'Screenshot of your temporary password issuance procedure.',
    ],
    remediationSteps: [
      'Always check "User must change password at next logon" when creating new accounts.',
      'Never communicate passwords in plaintext — use temporary passwords and force a change.',
      'Document your temporary password procedures.',
    ],
  },
  {
    id: '3.5.10', domain: 'Identification & Authentication', domainCode: 'IA', title: 'Cryptographic Password Protection',
    requirement: 'Store and transmit only cryptographically-protected passwords.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot confirming your identity provider (Azure AD, Okta, Google) handles password storage.',
      'Screenshot of any custom application confirming passwords are hashed (bcrypt, Argon2).',
    ],
    remediationSteps: [
      'Use modern, cloud-based identity providers (Azure AD, Okta, Google Workspace) — they handle this correctly by default.',
      'Never store passwords in plaintext in spreadsheets, databases, or code.',
      'If you have custom applications, audit password storage and use bcrypt or Argon2 hashing.',
    ],
  },
  {
    id: '3.5.11', domain: 'Identification & Authentication', domainCode: 'IA', title: 'Password Feedback Obscuring',
    requirement: 'Obscure feedback of authentication information during the authentication process.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of login forms showing password fields display dots/asterisks, not plaintext.',
      'Screenshot of your most common login screen confirming masking.',
    ],
    remediationSteps: [
      'Verify all login forms mask password input with dots or asterisks.',
      'If you have custom-built applications, audit login forms for this.',
      'Do not use any system that shows passwords in plaintext during entry.',
    ],
  },

  // ── 3.6 Incident Response ────────────────────────────────────────────────
  {
    id: '3.6.1', domain: 'Incident Response', domainCode: 'IR', title: 'Incident Handling Capability',
    requirement: 'Establish an operational incident-handling capability for organizational systems.',
    pointValue: 3,
    evidenceInstructions: [
      'Screenshot of your Incident Response Plan document (title page and table of contents).',
      'Screenshot of your incident response team roster showing roles and contact info.',
    ],
    remediationSteps: [
      'Create an Incident Response Plan using NIST SP 800-61 as a template (free from nist.gov).',
      'Define roles: Incident Commander, Technical Lead, Communications Lead.',
      'Document your DFARS 72-hour cyber incident reporting obligation to the DoD (via dibnet.dod.mil).',
      'Include steps for containment, eradication, recovery, and lessons learned.',
    ],
  },
  {
    id: '3.6.2', domain: 'Incident Response', domainCode: 'IR', title: 'Incident Tracking and Reporting',
    requirement: 'Track, document, and report incidents to appropriate officials.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your incident tracking log or ticketing system with incident records.',
      'Screenshot of a completed incident report form.',
    ],
    remediationSteps: [
      'Create an incident log (spreadsheet or ticketing tool) to record all incidents.',
      'Report cyber incidents to DoD within 72 hours via dibnet.dod.mil (DFARS requirement).',
      'Document every incident even if minor — patterns can reveal larger issues.',
      'Assign a person responsible for incident reporting to the DoD.',
    ],
  },
  {
    id: '3.6.3', domain: 'Incident Response', domainCode: 'IR', title: 'Incident Response Testing',
    requirement: 'Test the organizational incident response capability.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of tabletop exercise agenda or attendance records.',
      'Screenshot of after-action report from your most recent IR test.',
    ],
    remediationSteps: [
      'Conduct an annual tabletop exercise simulating a cyber incident.',
      'Scenarios to test: ransomware, phishing leading to data breach, insider threat.',
      'Document what worked, what didn\'t, and update your IR plan accordingly.',
      'Invite senior management to tabletop exercises — IR requires their involvement.',
    ],
  },

  // ── 3.7 Maintenance ──────────────────────────────────────────────────────
  {
    id: '3.7.1', domain: 'Maintenance', domainCode: 'MA', title: 'System Maintenance',
    requirement: 'Perform maintenance on organizational systems.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of patch management records showing recent patches applied with dates.',
      'Screenshot of your maintenance schedule.',
    ],
    remediationSteps: [
      'Establish a regular patch management schedule (at minimum monthly).',
      'Apply security patches within 30 days of release; critical patches within 48 hours.',
      'Use Windows Update, Microsoft Endpoint Manager, or WSUS for patch management.',
      'Document all maintenance activities including who performed them.',
    ],
  },
  {
    id: '3.7.2', domain: 'Maintenance', domainCode: 'MA', title: 'Maintenance Controls',
    requirement: 'Provide controls on the tools, techniques, mechanisms, and personnel for system maintenance.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your approved maintenance tool list.',
      'Screenshot of access controls for maintenance personnel.',
    ],
    remediationSteps: [
      'Create an approved list of tools used for system maintenance.',
      'Limit maintenance access to authorized IT personnel only.',
      'Require approval and supervision when external vendors access your systems.',
      'Log all maintenance sessions including duration and activities performed.',
    ],
  },
  {
    id: '3.7.3', domain: 'Maintenance', domainCode: 'MA', title: 'Off-Site Maintenance',
    requirement: 'Ensure equipment removed for off-site maintenance is sanitized.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your equipment sanitization procedure for off-site repairs.',
      'Screenshot of equipment tracking log for devices sent off-site.',
    ],
    remediationSteps: [
      'Create a procedure for handling devices sent for external repair.',
      'Enable BitLocker or FileVault on all laptops so data is encrypted if sent for repair.',
      'If a device must be wiped before repair, document the sanitization.',
      'Track all equipment leaving your control with return confirmation.',
    ],
  },
  {
    id: '3.7.4', domain: 'Maintenance', domainCode: 'MA', title: 'Maintenance Media Checks',
    requirement: 'Check media containing diagnostic programs for malicious code.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of antivirus scan results on maintenance tools/USB drives before use.',
      'Screenshot of your maintenance media scanning procedure.',
    ],
    remediationSteps: [
      'Scan all maintenance tools, USB drives, and software with antivirus before use.',
      'Only allow maintenance tools from approved, trusted vendors.',
      'Never connect unknown USB drives to company systems.',
      'Document your scanning process in your maintenance procedures.',
    ],
  },
  {
    id: '3.7.5', domain: 'Maintenance', domainCode: 'MA', title: 'Remote Maintenance MFA',
    requirement: 'Require MFA for remote maintenance sessions.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of MFA requirement for remote administration tools (RDP, SSH, remote support).',
      'Screenshot of your remote maintenance authentication policy.',
    ],
    remediationSteps: [
      'Require MFA for all remote maintenance sessions (RDP, SSH, remote support tools).',
      'Use a privileged access workstation (PAW) or bastion host that enforces MFA.',
      'Never allow vendor remote access without MFA and supervision.',
    ],
  },
  {
    id: '3.7.6', domain: 'Maintenance', domainCode: 'MA', title: 'Maintenance Personnel Supervision',
    requirement: 'Supervise maintenance activities of personnel without required access authorization.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of visitor/vendor access log showing supervision records.',
      'Screenshot of your external maintenance supervision policy.',
    ],
    remediationSteps: [
      'Require IT staff to escort and supervise all external maintenance vendors.',
      'Never leave external personnel alone with access to company systems.',
      'Log all external maintenance visits including vendor, purpose, duration, and supervisor.',
    ],
  },

  // ── 3.8 Media Protection ─────────────────────────────────────────────────
  {
    id: '3.8.1', domain: 'Media Protection', domainCode: 'MP', title: 'Media Protection',
    requirement: 'Protect system media containing CUI, both paper and digital.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your media protection policy.',
      'Photo of secure physical storage (locked cabinet) for paper CUI.',
      'Screenshot of access controls on digital CUI storage.',
    ],
    remediationSteps: [
      'Store paper CUI in locked file cabinets.',
      'Encrypt all digital media containing CUI.',
      'Implement a clean desk policy — no CUI visible on unattended desks.',
      'Document your media protection procedures.',
    ],
  },
  {
    id: '3.8.2', domain: 'Media Protection', domainCode: 'MP', title: 'Media Access Controls',
    requirement: 'Limit access to CUI on system media to authorized users.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of access permissions on file shares/SharePoint containing CUI.',
      'Screenshot of folder permissions showing only authorized users have access.',
    ],
    remediationSteps: [
      'Set file share or SharePoint permissions so only authorized users can access CUI folders.',
      'Remove "Everyone" and "Authenticated Users" permissions from CUI locations.',
      'Audit access permissions quarterly and remove access that is no longer needed.',
    ],
  },
  {
    id: '3.8.3', domain: 'Media Protection', domainCode: 'MP', title: 'Media Sanitization',
    requirement: 'Sanitize or destroy system media before disposal or reuse.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your media sanitization procedure.',
      'Screenshot of sanitization records or certificates of destruction.',
    ],
    remediationSteps: [
      'Use DBAN or Blancco to wipe hard drives before disposal or reuse.',
      'Physically destroy SSDs (shredding is the most reliable method).',
      'Shred all paper containing CUI with a cross-cut shredder.',
      'Use a certified media destruction service for large volumes and obtain certificates.',
    ],
  },
  {
    id: '3.8.4', domain: 'Media Protection', domainCode: 'MP', title: 'CUI Markings',
    requirement: 'Mark media with necessary CUI markings and distribution limitations.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of CUI markings on digital files (sensitivity labels, headers/footers).',
      'Screenshot of Microsoft Purview sensitivity label configuration.',
    ],
    remediationSteps: [
      'Add "CUI" to headers or footers of all controlled documents.',
      'Implement Microsoft Purview sensitivity labels for automatic CUI marking.',
      'Review the CUI Registry at archives.gov/cui for the specific category markings required.',
      'Train employees on proper CUI marking requirements.',
    ],
  },
  {
    id: '3.8.5', domain: 'Media Protection', domainCode: 'MP', title: 'Media Transport Protection',
    requirement: 'Control access to media containing CUI during transport.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your media transport procedure.',
      'Screenshot of shipping/tracking records for transported CUI media.',
    ],
    remediationSteps: [
      'Use encrypted containers or cases for transporting CUI media.',
      'Use trackable, insured shipping (FedEx, UPS) for physical CUI documents.',
      'Never check in a laptop with CUI on commercial flights — carry it on.',
      'Document all instances of CUI media leaving your facility.',
    ],
  },
  {
    id: '3.8.6', domain: 'Media Protection', domainCode: 'MP', title: 'Media Encryption in Transit',
    requirement: 'Implement cryptographic mechanisms to protect CUI during transport unless protected by alternative physical safeguards.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of encrypted email settings (Microsoft 365 Message Encryption).',
      'Screenshot of file encryption used before emailing CUI (7-Zip AES-256).',
    ],
    remediationSteps: [
      'Encrypt files before emailing CUI — use 7-Zip with AES-256 or Microsoft Purview.',
      'Enable Microsoft 365 Message Encryption for automatic email encryption.',
      'Use SFTP (not FTP) for transferring CUI electronically.',
      'BitLocker To Go encrypts USB drives used to transport data.',
    ],
  },
  {
    id: '3.8.7', domain: 'Media Protection', domainCode: 'MP', title: 'Removable Media Controls',
    requirement: 'Control the use of removable media on system components.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of Group Policy or MDM blocking unauthorized removable media.',
      'Screenshot of your removable media policy.',
    ],
    remediationSteps: [
      'Block USB storage via Group Policy: Computer Configuration > Administrative Templates > System > Removable Storage.',
      'If USB drives are required, only allow company-issued encrypted drives.',
      'Log all removable media connections via endpoint protection.',
    ],
  },
  {
    id: '3.8.8', domain: 'Media Protection', domainCode: 'MP', title: 'Unknown Portable Storage',
    requirement: 'Prohibit the use of portable storage devices when such devices have no identifiable owner.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of policy or training materials prohibiting unknown USB devices.',
      'Screenshot of device control allowlist showing only approved devices.',
    ],
    remediationSteps: [
      'Implement a strict policy: employees must never plug in USB drives of unknown origin.',
      'Use device control software to only allow company-registered devices.',
      'Train employees on USB drop attacks — a common threat vector.',
    ],
  },
  {
    id: '3.8.9', domain: 'Media Protection', domainCode: 'MP', title: 'Backup CUI Protection',
    requirement: 'Protect the confidentiality of backup CUI at storage locations.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of backup encryption settings showing backups are encrypted.',
      'Screenshot of access controls on backup storage showing only admins have access.',
    ],
    remediationSteps: [
      'Encrypt all backups containing CUI.',
      'Restrict access to backup storage to IT administrators only.',
      'Store backups in a secure, physically separate location.',
      'Test backup encryption annually to verify it is working.',
    ],
  },

  // ── 3.9 Personnel Security ───────────────────────────────────────────────
  {
    id: '3.9.1', domain: 'Personnel Security', domainCode: 'PS', title: 'Personnel Screening',
    requirement: 'Screen individuals prior to authorizing access to organizational systems containing CUI.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of background check vendor or records (redact sensitive personal info).',
      'Screenshot of your pre-employment screening policy.',
    ],
    remediationSteps: [
      'Implement background checks for all employees and contractors with CUI access.',
      'Use a background check service (HireRight, Sterling, Checkr).',
      'At minimum, verify: criminal history, employment history, and identity.',
      'Document the screening process in your security policy.',
    ],
  },
  {
    id: '3.9.2', domain: 'Personnel Security', domainCode: 'PS', title: 'Personnel Termination',
    requirement: 'Ensure that CUI is protected during and after personnel actions such as terminations and transfers.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your offboarding checklist.',
      'Screenshot showing terminated employee accounts are disabled on last day.',
    ],
    remediationSteps: [
      'Create a formal offboarding checklist: disable accounts, revoke badges, collect equipment.',
      'Disable all system access on the employee\'s last day — not after.',
      'Transfer any CUI the employee held to their manager.',
      'Conduct an exit interview and remind them of their data handling obligations.',
    ],
  },

  // ── 3.10 Physical Protection ─────────────────────────────────────────────
  {
    id: '3.10.1', domain: 'Physical Protection', domainCode: 'PE', title: 'Physical Access Limits',
    requirement: 'Limit physical access to organizational systems to authorized individuals.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of physical access control system logs (badge entry records).',
      'Photo of locked server room or secured IT area.',
    ],
    remediationSteps: [
      'Install keyed or badge access control on server rooms and areas with IT equipment.',
      'Maintain a list of people who have physical access to IT systems.',
      'Lock all workstations and server equipment when not in use.',
      'Review physical access list quarterly and revoke access when no longer needed.',
    ],
  },
  {
    id: '3.10.2', domain: 'Physical Protection', domainCode: 'PE', title: 'Facility Monitoring',
    requirement: 'Protect and monitor the physical facility and support infrastructure.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of security camera coverage map or recorded footage confirmation.',
      'Screenshot of your physical security monitoring system or alarm system records.',
    ],
    remediationSteps: [
      'Install security cameras covering server rooms, entry points, and sensitive areas.',
      'Use a monitored alarm system for after-hours protection.',
      'Conduct physical security reviews at least annually.',
      'Document your physical security measures in your SSP.',
    ],
  },
  {
    id: '3.10.3', domain: 'Physical Protection', domainCode: 'PE', title: 'Visitor Escort',
    requirement: 'Escort visitors and monitor visitor activity.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your visitor sign-in log.',
      'Screenshot or photo of visitor badge/sign-in procedure.',
    ],
    remediationSteps: [
      'Require all visitors to sign in and show ID.',
      'Issue visitor badges that are visibly different from employee badges.',
      'Escort all visitors in areas with company equipment — never leave them alone.',
      'Log visitor name, company, purpose, host, entry and exit time.',
    ],
  },
  {
    id: '3.10.4', domain: 'Physical Protection', domainCode: 'PE', title: 'Physical Access Logs',
    requirement: 'Maintain audit logs of physical access.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of electronic badge/keycard access logs.',
      'Screenshot of manual sign-in log if no electronic system.',
    ],
    remediationSteps: [
      'Enable logging on all electronic badge or keycard access systems.',
      'Maintain manual sign-in logs if no electronic system is in use.',
      'Retain physical access logs for at least 90 days.',
      'Review logs monthly for unauthorized access attempts.',
    ],
  },
  {
    id: '3.10.5', domain: 'Physical Protection', domainCode: 'PE', title: 'Access Device Management',
    requirement: 'Control and manage physical access devices such as keys, combinations, and cards.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your key/badge inventory.',
      'Screenshot of access device issuance records.',
    ],
    remediationSteps: [
      'Maintain an inventory of all keys, badges, and access cards.',
      'Log who has each access device and their authorization.',
      'Revoke or change physical access credentials immediately when employees leave.',
      'Change combinations or re-key locks when access devices are lost or stolen.',
    ],
  },
  {
    id: '3.10.6', domain: 'Physical Protection', domainCode: 'PE', title: 'Alternate Work Site Protection',
    requirement: 'Enforce safeguarding measures for CUI at alternate work sites.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your remote work security policy.',
      'Screenshot of VPN requirement for remote workers.',
    ],
    remediationSteps: [
      'Create a remote work security policy covering CUI handling at home.',
      'Require VPN for all remote access to company systems.',
      'Require employees to use a private workspace when working with CUI — no family members viewing screens.',
      'Provide guidance on using privacy screens and securing home office environments.',
    ],
  },

  // ── 3.11 Risk Assessment ─────────────────────────────────────────────────
  {
    id: '3.11.1', domain: 'Risk Assessment', domainCode: 'RA', title: 'Risk Assessment',
    requirement: 'Periodically assess the risk to organizational operations, assets, and individuals.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your most recent risk assessment document (title and date).',
      'Screenshot of your risk register.',
    ],
    remediationSteps: [
      'Conduct a formal risk assessment annually (use NIST SP 800-30 as a guide).',
      'Create a risk register documenting identified threats, vulnerabilities, and likelihood.',
      'Update the risk assessment after significant system or operational changes.',
      'Your completion of this assessment is a great starting point for your risk register.',
    ],
  },
  {
    id: '3.11.2', domain: 'Risk Assessment', domainCode: 'RA', title: 'Vulnerability Scanning',
    requirement: 'Scan for vulnerabilities in organizational systems and applications periodically.',
    pointValue: 3,
    evidenceInstructions: [
      'Screenshot of vulnerability scan results showing last scan date and targets.',
      'Screenshot of your vulnerability scanning tool dashboard.',
    ],
    remediationSteps: [
      'Use Tenable Nessus Essentials (free for up to 32 IPs) or OpenVAS (free, open source).',
      'Scan all systems monthly at minimum.',
      'Document scan results and track remediation of findings.',
      'Prioritize and remediate: Critical vulnerabilities within 48 hours, High within 30 days.',
    ],
  },
  {
    id: '3.11.3', domain: 'Risk Assessment', domainCode: 'RA', title: 'Vulnerability Remediation',
    requirement: 'Remediate vulnerabilities in accordance with assessments of risk.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of patch management records showing vulnerabilities closed.',
      'Screenshot of your vulnerability tracking spreadsheet or tool showing open and closed items.',
    ],
    remediationSteps: [
      'Establish SLAs for patching: Critical = 48 hours, High = 30 days, Medium = 90 days.',
      'Track all vulnerabilities from discovery to closure in a central log.',
      'Prioritize based on severity and whether the vulnerability is being actively exploited.',
    ],
  },

  // ── 3.12 Security Assessment ─────────────────────────────────────────────
  {
    id: '3.12.1', domain: 'Security Assessment', domainCode: 'CA', title: 'Security Control Assessment',
    requirement: 'Periodically assess the security controls in organizational systems to determine if they are effective.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your most recent security assessment report.',
      'Screenshot of control testing results.',
    ],
    remediationSteps: [
      'Conduct annual assessments of all security controls — this full assessment is a great start.',
      'Test controls by attempting to bypass them (penetration testing, vulnerability scanning).',
      'Document findings and implement corrective action plans.',
    ],
  },
  {
    id: '3.12.2', domain: 'Security Assessment', domainCode: 'CA', title: 'Plan of Action',
    requirement: 'Develop and implement plans of action to correct deficiencies and reduce vulnerabilities.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your Plan of Action & Milestones (POA&M) document.',
      'Screenshot showing open items with assigned owners and due dates.',
    ],
    remediationSteps: [
      'Create a POA&M documenting every gap identified in this assessment.',
      'For each gap: document the deficiency, risk level, responsible owner, planned completion date, and resources needed.',
      'Review and update the POA&M monthly.',
      'The DoD expects to see a POA&M — this is a requirement for contract compliance.',
    ],
  },
  {
    id: '3.12.3', domain: 'Security Assessment', domainCode: 'CA', title: 'Continuous Monitoring',
    requirement: 'Monitor security controls on an ongoing basis.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of continuous monitoring dashboard or security metrics.',
      'Screenshot of scheduled security review calendar.',
    ],
    remediationSteps: [
      'Implement Microsoft Secure Score (free in M365) to track security posture.',
      'Set up automated monitoring alerts for critical security events.',
      'Conduct quarterly security reviews in addition to annual assessments.',
      'Assign security monitoring responsibilities to a specific person.',
    ],
  },
  {
    id: '3.12.4', domain: 'Security Assessment', domainCode: 'CA', title: 'System Security Plan',
    requirement: 'Develop, document, and periodically update system security plans.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your System Security Plan (SSP) document with title page and last updated date.',
      'Screenshot showing senior official has reviewed and approved the SSP.',
    ],
    remediationSteps: [
      'Create an SSP using the CMMCReady SSP generator.',
      'The SSP should document all security controls, your IT environment, and system boundaries.',
      'Review and update the SSP at least annually.',
      'Have a senior official (e.g., CEO, CISO) review and sign the SSP.',
    ],
  },

  // ── 3.13 System and Communications Protection ────────────────────────────
  {
    id: '3.13.1', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Boundary Protection',
    requirement: 'Monitor, control, and protect communications at external boundaries and key internal boundaries.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your firewall configuration showing boundary protection rules.',
      'Screenshot of network monitoring dashboard.',
    ],
    remediationSteps: [
      'Deploy a business-grade firewall at your network perimeter.',
      'Enable logging on all firewall rules.',
      'Monitor firewall logs for anomalies — set up alerts for unusual traffic.',
      'Use network segmentation to isolate CUI systems from general office networks.',
    ],
  },
  {
    id: '3.13.2', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Security Engineering Principles',
    requirement: 'Employ architectural designs, software development techniques, and systems engineering principles promoting security.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your network architecture diagram.',
      'Screenshot of your secure development policy or security review checklist.',
    ],
    remediationSteps: [
      'Document your network architecture, clearly showing where CUI systems sit.',
      'Implement defense in depth: multiple layers of security controls.',
      'If you develop custom software, follow OWASP secure coding guidelines.',
      'Separate CUI-handling systems from general corporate systems.',
    ],
  },
  {
    id: '3.13.3', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Function Separation',
    requirement: 'Separate user functionality from system management functionality.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot showing admin interfaces are on separate management networks or VLANs.',
      'Screenshot confirming production systems are managed via separate admin accounts.',
    ],
    remediationSteps: [
      'Use VLANs to separate management traffic from user traffic.',
      'Manage servers and network devices through a dedicated management interface, not the production interface.',
      'Use out-of-band management (separate network segment) for critical infrastructure.',
    ],
  },
  {
    id: '3.13.4', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Information Transfer Prevention',
    requirement: 'Prevent unauthorized and unintended information transfer via shared system resources.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of access controls on shared resources.',
      'Screenshot showing data isolation between different user groups.',
    ],
    remediationSteps: [
      'Implement proper access controls on all shared resources (file servers, SharePoint).',
      'Ensure virtual machines are properly isolated if using virtualization.',
      'Review shared resource permissions quarterly.',
    ],
  },
  {
    id: '3.13.5', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Network Segmentation',
    requirement: 'Implement subnetworks for publicly accessible system components.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of network diagram showing DMZ or segmented networks for public-facing systems.',
      'Screenshot of firewall rules isolating public-facing servers from internal systems.',
    ],
    remediationSteps: [
      'Create a DMZ (demilitarized zone) for any public-facing servers.',
      'Firewall rules should restrict traffic between the DMZ and internal networks.',
      'Public-facing web servers should never have direct access to internal CUI systems.',
    ],
  },
  {
    id: '3.13.6', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Default Deny Communications',
    requirement: 'Deny network communications traffic by default.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of firewall rules showing default deny policy.',
      'Screenshot of explicit allow rules only for required traffic.',
    ],
    remediationSteps: [
      'Configure your firewall to block all traffic by default.',
      'Create explicit allow rules only for required business communications.',
      'Remove any "allow all" or overly permissive rules.',
      'Review firewall rules annually and remove rules that are no longer needed.',
    ],
  },
  {
    id: '3.13.7', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Split Tunneling Prevention',
    requirement: 'Prevent remote devices from simultaneously connecting to the system via remote access and communicating via some other connection.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of VPN configuration showing split tunneling is disabled.',
      'Screenshot of full-tunnel VPN policy.',
    ],
    remediationSteps: [
      'Disable split tunneling in your VPN configuration.',
      'With split tunneling disabled, all internet traffic routes through the company VPN when connected.',
      'This prevents home internet traffic from bypassing your security controls.',
    ],
  },
  {
    id: '3.13.8', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Data in Transit Encryption',
    requirement: 'Implement cryptographic mechanisms to prevent unauthorized disclosure of CUI during transmission.',
    pointValue: 3,
    evidenceInstructions: [
      'Screenshot of TLS certificate configuration on web applications and email.',
      'Screenshot of VPN encryption settings showing AES-256.',
      'Screenshot confirming HTTPS is used (not HTTP) for all web services.',
    ],
    remediationSteps: [
      'Enable TLS 1.2 or higher on all web applications — disable TLS 1.0 and 1.1.',
      'Use HTTPS everywhere — set up HTTP-to-HTTPS redirects.',
      'Enable Microsoft 365 email encryption for outgoing CUI emails.',
      'Use AES-256 encryption for your VPN.',
    ],
  },
  {
    id: '3.13.9', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Network Connection Termination',
    requirement: 'Terminate network connections after a defined period of inactivity or at the end of a session.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of session timeout configuration on network devices.',
      'Screenshot of VPN idle timeout settings.',
    ],
    remediationSteps: [
      'Configure network devices (switches, firewalls) to timeout idle connections after 30 minutes.',
      'Set VPN session idle timeout.',
      'Configure web application session timeouts.',
    ],
  },
  {
    id: '3.13.10', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Key Management',
    requirement: 'Establish and manage cryptographic keys.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of your key management system (Azure Key Vault, certificate manager).',
      'Screenshot of your certificate inventory with expiration dates.',
    ],
    remediationSteps: [
      'Create a key management policy documenting how keys are generated, stored, used, and retired.',
      'Use Azure Key Vault or AWS KMS for cloud environments.',
      'Rotate encryption keys annually.',
      'Track all certificates and their expiration dates — set renewal reminders 60 days before expiry.',
    ],
  },
  {
    id: '3.13.11', domain: 'System & Communications Protection', domainCode: 'SC', title: 'FIPS-Validated Cryptography',
    requirement: 'Employ FIPS-validated cryptography when used to protect CUI.',
    pointValue: 5,
    evidenceInstructions: [
      'Screenshot of FIPS 140-2 mode enabled in Windows Group Policy.',
      'Screenshot of BitLocker configuration (uses AES-256, which is FIPS-validated).',
    ],
    remediationSteps: [
      'Enable FIPS 140-2 mode in Windows: Group Policy > Computer Configuration > Windows Settings > Security Settings > Local Policies > Security Options > "System cryptography: Use FIPS compliant algorithms".',
      'BitLocker with AES-256 is FIPS 140-2 validated — ensure you are using AES-256 (not AES-128).',
      'For cloud storage, Azure Storage and AWS S3 use FIPS-validated encryption by default.',
    ],
  },
  {
    id: '3.13.12', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Collaborative Computing Devices',
    requirement: 'Prohibit remote activation of collaborative computing devices and provide indication to users.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of collaboration tool settings requiring user consent before camera/mic activation.',
      'Screenshot of your policy on collaborative computing device use.',
    ],
    remediationSteps: [
      'Ensure all video conferencing tools (Teams, Zoom) require explicit user consent to activate camera/mic.',
      'Train employees to use physical camera covers when not in use.',
      'Create a policy on acceptable use of cameras and microphones in work areas.',
    ],
  },
  {
    id: '3.13.13', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Mobile Code',
    requirement: 'Control and monitor the use of mobile code.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of browser security settings restricting mobile code from untrusted sources.',
      'Screenshot of web filtering settings blocking malicious mobile code.',
    ],
    remediationSteps: [
      'Configure browsers to block scripts from untrusted websites.',
      'Implement web filtering (Cisco Umbrella, Cloudflare Gateway) to block malicious code.',
      'Keep browser extensions to a minimum and audit regularly.',
    ],
  },
  {
    id: '3.13.14', domain: 'System & Communications Protection', domainCode: 'SC', title: 'VoIP Controls',
    requirement: 'Control and monitor the use of VoIP technologies.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of VoIP network segmentation (VLAN configuration).',
      'Screenshot of your VoIP security settings.',
    ],
    remediationSteps: [
      'Place VoIP on a dedicated VLAN separate from your data network.',
      'Enable encryption for VoIP calls where possible (SRTP).',
      'Monitor VoIP usage logs for unusual patterns.',
      'Only use approved VoIP platforms and document them in your SSP.',
    ],
  },
  {
    id: '3.13.15', domain: 'System & Communications Protection', domainCode: 'SC', title: 'Communication Session Authenticity',
    requirement: 'Protect the authenticity of communications sessions.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of TLS certificates on web applications confirming session integrity.',
      'Screenshot of HSTS (HTTP Strict Transport Security) configuration.',
    ],
    remediationSteps: [
      'Enable TLS on all web applications.',
      'Implement HSTS to prevent protocol downgrade attacks.',
      'Use certificate pinning for critical internal applications.',
    ],
  },
  {
    id: '3.13.16', domain: 'System & Communications Protection', domainCode: 'SC', title: 'CUI at Rest Encryption',
    requirement: 'Protect the confidentiality of CUI at rest.',
    pointValue: 3,
    evidenceInstructions: [
      'Screenshot of BitLocker status on Windows systems storing CUI (showing "On" and encrypted).',
      'Screenshot of FileVault status on Macs.',
      'Screenshot of cloud storage encryption settings (Azure Storage, AWS S3, SharePoint).',
    ],
    remediationSteps: [
      'Enable BitLocker on all Windows devices: search "Manage BitLocker" in the Start menu.',
      'Enable FileVault on all Macs: System Preferences > Security & Privacy > FileVault.',
      'Azure SharePoint and OneDrive encrypt data at rest by default — verify this in your tenant settings.',
      'Encrypt databases containing CUI using transparent data encryption.',
    ],
  },

  // ── 3.14 System and Information Integrity ────────────────────────────────
  {
    id: '3.14.1', domain: 'System & Information Integrity', domainCode: 'SI', title: 'Flaw Remediation',
    requirement: 'Identify, report, and correct information system flaws in a timely manner.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of patch management records showing recent patches applied with dates.',
      'Screenshot of your patch management policy with SLA timelines.',
    ],
    remediationSteps: [
      'Enable automatic Windows Updates on all systems.',
      'Use WSUS or Microsoft Endpoint Manager for enterprise-wide patch management.',
      'SLA targets: Critical patches within 48 hours, Important within 30 days.',
      'Track all patching activities and document completion.',
    ],
  },
  {
    id: '3.14.2', domain: 'System & Information Integrity', domainCode: 'SI', title: 'Malicious Code Protection',
    requirement: 'Provide protection from malicious code at appropriate locations.',
    pointValue: 3,
    evidenceInstructions: [
      'Screenshot of antivirus/EDR deployment status showing all endpoints are covered.',
      'Screenshot of last scan date and definition update date across endpoints.',
    ],
    remediationSteps: [
      'Deploy endpoint protection on all systems — Microsoft Defender is free and built into Windows 10/11.',
      'Enable real-time protection and cloud-delivered protection in Microsoft Defender.',
      'Consider upgrading to Microsoft Defender for Endpoint or a third-party EDR (CrowdStrike, SentinelOne) for stronger protection.',
      'Ensure definition updates are automatic and current.',
    ],
  },
  {
    id: '3.14.3', domain: 'System & Information Integrity', domainCode: 'SI', title: 'Security Alerts',
    requirement: 'Monitor security alerts and advisories and take appropriate actions.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of security advisory subscriptions (CISA, Microsoft, vendor newsletters).',
      'Screenshot of your advisory response records.',
    ],
    remediationSteps: [
      'Subscribe to CISA Known Exploited Vulnerabilities catalog at cisa.gov.',
      'Sign up for Microsoft Security Update Guide email notifications.',
      'Subscribe to vendor security bulletins for all software you use.',
      'Assign someone to review and act on security advisories at least weekly.',
    ],
  },
  {
    id: '3.14.4', domain: 'System & Information Integrity', domainCode: 'SI', title: 'Malicious Code Updates',
    requirement: 'Update malicious code protection mechanisms when new releases are available.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of antivirus automatic update settings enabled.',
      'Screenshot showing current definition dates across all endpoints.',
    ],
    remediationSteps: [
      'Configure antivirus to update definitions automatically (daily at minimum).',
      'Enable cloud-delivered protection for real-time threat intelligence.',
      'Set an alert if definitions are more than 24 hours old on any endpoint.',
    ],
  },
  {
    id: '3.14.5', domain: 'System & Information Integrity', domainCode: 'SI', title: 'System Scanning',
    requirement: 'Perform periodic scans of organizational systems and real-time scans of files from external sources.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of scheduled scan configuration (weekly full scan).',
      'Screenshot of real-time scanning settings enabled.',
      'Screenshot of scan results showing last completed scan.',
    ],
    remediationSteps: [
      'Configure weekly full system scans in your endpoint protection tool.',
      'Enable real-time scanning so all file operations are scanned.',
      'Scan all email attachments automatically via your email security gateway.',
      'Scan all removable media upon connection.',
    ],
  },
  {
    id: '3.14.6', domain: 'System & Information Integrity', domainCode: 'SI', title: 'Attack Detection',
    requirement: 'Monitor organizational systems to detect attacks and indicators of potential attacks.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of intrusion detection/prevention system (IDS/IPS) or SIEM dashboard.',
      'Screenshot of security alerts showing monitoring is active.',
    ],
    remediationSteps: [
      'Enable Microsoft Defender for Endpoint (included in M365 Business Premium) — it provides EDR with attack detection.',
      'Implement a SIEM (Microsoft Sentinel free tier) for centralized attack detection.',
      'Set up alerts for critical indicators: multiple failed logins, mass file deletions, unusual outbound traffic.',
      'Assign someone to review security alerts daily.',
    ],
  },
  {
    id: '3.14.7', domain: 'System & Information Integrity', domainCode: 'SI', title: 'Unauthorized Use Detection',
    requirement: 'Identify unauthorized use of organizational systems.',
    pointValue: 1,
    evidenceInstructions: [
      'Screenshot of user activity monitoring configuration.',
      'Screenshot of anomaly detection rules or alerts.',
    ],
    remediationSteps: [
      'Enable Microsoft Defender for Cloud Apps or Microsoft Sentinel UEBA features.',
      'Set up alerts for behavior outside normal patterns: access at unusual hours, mass data downloads, access from new locations.',
      'Define what constitutes "unauthorized use" in your Acceptable Use Policy.',
      'Conduct monthly reviews of user activity logs for unusual patterns.',
    ],
  },
]

export const domains: Domain[] = [
  { code: 'AC', name: 'Access Control', practices: practices.filter(p => p.domainCode === 'AC') },
  { code: 'AT', name: 'Awareness & Training', practices: practices.filter(p => p.domainCode === 'AT') },
  { code: 'AU', name: 'Audit & Accountability', practices: practices.filter(p => p.domainCode === 'AU') },
  { code: 'CM', name: 'Configuration Management', practices: practices.filter(p => p.domainCode === 'CM') },
  { code: 'IA', name: 'Identification & Authentication', practices: practices.filter(p => p.domainCode === 'IA') },
  { code: 'IR', name: 'Incident Response', practices: practices.filter(p => p.domainCode === 'IR') },
  { code: 'MA', name: 'Maintenance', practices: practices.filter(p => p.domainCode === 'MA') },
  { code: 'MP', name: 'Media Protection', practices: practices.filter(p => p.domainCode === 'MP') },
  { code: 'PS', name: 'Personnel Security', practices: practices.filter(p => p.domainCode === 'PS') },
  { code: 'PE', name: 'Physical Protection', practices: practices.filter(p => p.domainCode === 'PE') },
  { code: 'RA', name: 'Risk Assessment', practices: practices.filter(p => p.domainCode === 'RA') },
  { code: 'CA', name: 'Security Assessment', practices: practices.filter(p => p.domainCode === 'CA') },
  { code: 'SC', name: 'System & Communications Protection', practices: practices.filter(p => p.domainCode === 'SC') },
  { code: 'SI', name: 'System & Information Integrity', practices: practices.filter(p => p.domainCode === 'SI') },
]

export const allPractices = practices
export const totalPoints = practices.reduce((sum, p) => sum + p.pointValue, 0)
