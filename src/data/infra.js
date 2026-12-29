/* IT Infrastructure areas: drives the Services menu, mobile drawer and /infrastructure page */
export const INFRA=[
{id:'network',name:'Network',title:'Networking & Connectivity',icon:'wifi',items:[
['Network Operations & Management','LAN/WAN design, enterprise Wi-Fi deployment, SD-WAN, structured cabling and load balancing.'],
['Managed Firewall & VPN Services','Perimeter security, site-to-site VPNs, zero-trust network access (ZTNA) and bandwidth management.'],
['NOC (Network Operations Center) Services','24/7 infrastructure uptime monitoring, alerting, incident triage and patch management.']]},
{id:'cloud',name:'Cloud',title:'Cloud Infrastructure Services',icon:'cloud',items:[
['Cloud Architecture','Public, private and hybrid cloud design across AWS, Azure or GCP.'],
['Cloud Migration','Moving workloads to AWS, Azure or GCP.'],
['FinOps','Cloud cost optimization.'],
['Infrastructure as Code (IaC)','Repeatable, version-controlled provisioning of cloud environments.']]},
{id:'application',name:'Application',title:'Application Services',icon:'web',items:[
['Application Deployment','Release pipelines, environment setup and configuration management.'],
['Application Monitoring','Performance, availability and error tracking for business applications.'],
['Application Maintenance','Updates, patching and troubleshooting after go-live.']]},
{id:'ai',name:'AI Implementation',title:'AI Implementation',icon:'cpu',items:[
['AI Readiness Assessment','Identifying useful use cases and checking data and infrastructure readiness.'],
['AI Integration & Deployment','Connecting AI models and assistants to your existing tools and workflows.'],
['AI Operations & Governance','Monitoring, access control and responsible-use policies.']]},
{id:'core',name:'Core Infrastructure & Compute',title:'Core Infrastructure & Compute',icon:'server',items:[
['Data Center & Server Management','Physical and virtual server provisioning, colocation, blade/rack hardware management and virtualization (VMware, Hyper-V, Proxmox).'],
['Storage & Backup Management','SAN/NAS administration, enterprise data archiving, automated backups and Disaster Recovery as a Service (DRaaS).']]},
{id:'workplace',name:'Workplace & End-User Computing',title:'Workplace & End-User Computing (EUC)',icon:'users',items:[
['IT Helpdesk & Deskside Support','L1/L2/L3 technical support, ticketing, remote troubleshooting and on-site dispatch.'],
['Endpoint & Device Management','Laptop and desktop provisioning, Mobile Device Management (MDM), OS imaging and IT Asset Management (ITAM).'],
['Unified Communications & Collaboration','Microsoft 365 / Google Workspace administration, enterprise email, VoIP/IP telephony and video conferencing room setups.']]},
{id:'security',name:'Security & Compliance',title:'Infrastructure Security & Compliance',icon:'shieldcheck',items:[
['Endpoint Detection & Response (EDR / MDR)','Managed antivirus, threat hunting and device-level security enforcement.'],
['Identity & Access Management (IAM)','Active Directory / Entra ID administration, Single Sign-On (SSO) and Multi-Factor Authentication (MFA).'],
['Vulnerability Management & Audit Readiness','Infrastructure hardening, penetration testing and compliance alignment (ISO 27001, SOC 2, DPDPA).']]},
{id:'physical',name:'Physical & Facility IT',title:'Physical & Facility IT',icon:'building',items:[
['Physical Security & Surveillance','IP CCTV installation, biometric/RFID access control and server room environmental monitoring.'],
['Annual Maintenance Contract (AMC)','Scheduled preventive hardware maintenance and break-fix support for office IT assets.']]}];
