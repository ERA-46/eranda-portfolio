export type ExperienceItem = {
  logo: string;
  company: string;
  position: string;
  years: string;
  description: string;
  link?: string;
};

export const experience: ExperienceItem[] = [
  {
    logo:"/ej-tech-logo.png",
    company:"EJ Tech Solutions",
    position: "Founder",
    years: "Mar 2026 – Present",
    link: "https://ejtechno.com",
    description:
    "• IT support: computer setup, software troubleshooting, virus removal, data backup, and custom PC builds\n"+
    "• Web services: custom business websites, Google Business Profile setup, SEO, and website maintenance\n"+
    "• Installations: dashcams, indoor and outdoor security cameras, smart home devices, and WiFi setup" 
  },
  {
    logo:"/astro-logo.png",
    company:"Astrographic Industries",
    position: "Digital Print Technician and Workplace Technology Support",
    years: "July 2026 – Present",
    description:
    "• Operate digital printing and finishing equipment within the digital production department.\n"+
    "• Review work orders to check job specifications, select the correct materials and colour combinations, and meet delivery deadlines.\n" +
    "• Diagnose and repair print and production equipment through manual troubleshooting of mechanical, electrical, and calibration faults.\n" +
    "• Diagnose and resolve hardware, software, printing, user account, email, and network connectivity issues, as well as handle routine basic troubleshooting.\n" +
    "• Install, configure, and deploy computers, peripherals, operating systems, business applications, and third-party software integrations.\n" +
    "• Operate print management and RIP software, handle graphic file preparation, and optimize print settings across various materials and applications.\n" +
    "• Maintain consistent print quality and color accuracy through routine calibration, material selection, and adherence to project specifications."
  },
  {
    logo: "/staples-logo.png",
    company: "Staples Coquitlam Canada",
    position: "Sales Associate",
    years: "Jan 2026 – Apr 2026",
    description:
    "• Provide technical support and sales assistance in the technology department.\n" +
    "• Perform computer diagnostics, troubleshooting, and repair services for customer devices.\n" +
    "• Assist customers with computer setup, software installation, and system optimization.\n" +
    "• Conduct data transfers and device migrations between computers.\n" +
    "• Support customers with account setup, password recovery, and general technical issues.\n" +
    "• Deliver customer-focused solutions while recommending appropriate technology products and services."
  },
  {
    logo: "/icp-logo.png",
    company: "ICP Technologies Sri Lanka",
    position: "Intern Software Engineer",
    years: "Jan 2023 – Mar 2023",
    description:
    "• Built foundational knowledge in modern web development using Node.js and React through guided tutorials and hands-on exercises.\n" +
    "• Implemented application features while learning Ruby development fundamentals.\n" +
    "• Performed manual QA testing by executing test cases, identifying bugs, and documenting issues in detailed test reports.\n" +
    "• Participated in daily stand-up meetings and collaborated with team members using Slack.\n" +
    "• Worked within a collaborative development environment following coding standards and basic Agile practices."
},

];
