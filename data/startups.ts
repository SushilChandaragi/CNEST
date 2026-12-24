export interface StartupFounder {
  name: string;
  designation: string;
  photo: string;
  photoWidth: number;
  photoHeight: number;
  objectPosition?: string;
}

export interface StartupOffering {
  name: string;
  description: string;
}

export interface StartupWebsite {
  label: string;
  url: string;
}

export interface StartupProfile {
  id: string;
  name: string;
  registeredEntity: string;
  registrationId: string;
  yearFounded: string;
  dateIncubated?: string;
  incubationStatus?: string;
  thrustArea?: string;
  stage?: string;
  tagline: string;
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  secondaryLogo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  about: string;
  problemAndSolution: string;
  offerings: StartupOffering[];
  targetCustomers: string[];
  sector?: string;
  highlights?: StartupOffering[];
  founders: StartupFounder[];
  websites: StartupWebsite[];
  emails: string[];
  linkedin: string;
}

export const INCUBATED_STARTUPS: StartupProfile[] = [
  {
    id: 'quantumclk-technologies',
    name: 'Quantumclk Technologies',
    registeredEntity: 'Partnership Firm',
    registrationId: 'Firm No: BEL-F00202-2026-27',
    yearFounded: '2026',
    dateIncubated: '28-10-2026',
    thrustArea: 'Deep Tech / Semiconductors',
    tagline: 'Powering the Future with Innovative Low-Power Semiconductor Solutions.',
    logo: {
      src: '/startups/quantumclk-logo.svg',
      alt: 'Quantumclk Technologies logo',
      width: 1000,
      height: 250,
    },
    about:
      "QuantumCLK Technologies is a semiconductor technology company based in Belagavi, Karnataka, India, focused on the development of low-power semiconductor power-management IPs. Founded in January 2026 by professionals with a VLSI background, the company is currently developing a low-power LDO (Low-Dropout Regulator) IP targeting SCL 180 nm process technology for applications including low-power MCUs, IoT devices, and edge devices, with plans to expand into additional PMIC IPs and power-management blocks.",
    problemAndSolution:
      'Modern electronic systems require efficient, reliable, and low-power voltage regulation to maximize battery life and minimize energy consumption. QuantumCLK addresses this need by developing optimized LDO IP for low-power MCUs and emerging IoT and edge applications, alongside semiconductor design services that support innovation in chip development.',
    offerings: [
      {
        name: 'Low-Power LDO IP',
        description:
          'Designing energy-efficient Low-Dropout Regulators optimized for low-power microcontrollers.',
      },
      {
        name: 'PMIC IP Development',
        description:
          'Developing power management semiconductor IPs for next-generation electronic systems.',
      },
      {
        name: 'Semiconductor Design Services',
        description:
          'Providing specialized VLSI design and semiconductor engineering services.',
      },
    ],
    targetCustomers: [
      'Fabless Semiconductor Companies',
      'MCU and SoC Design Companies',
      'IoT and Edge Device Manufacturers',
      'Consumer Electronics Industry',
      'Industrial Electronics and Automation',
      'Semiconductor Startups and R&D Organizations',
    ],
    highlights: [
      {
        name: 'Product Development',
        description: 'Developing proprietary low-power LDO IP.',
      },
      {
        name: 'PMIC Focus',
        description:
          'Building a dedicated portfolio of power management semiconductor IPs.',
      },
      {
        name: 'Industry Services',
        description:
          'Providing semiconductor design services to support chip development and engineering requirements.',
      },
    ],
    founders: [
      {
        name: 'Pramod Kadam',
        designation: 'CEO',
        photo: '/startups/pramod-kadam.webp',
        photoWidth: 449,
        photoHeight: 560,
        objectPosition: 'object-top',
      },
      {
        name: 'Abhay Goudati',
        designation: 'CBO',
        photo: '/startups/abhay-goudati.webp',
        photoWidth: 475,
        photoHeight: 560,
        objectPosition: 'object-top',
      },
    ],
    websites: [
      {
        label: 'quantumclk.tech',
        url: 'https://quantumclk.tech/',
      },
    ],
    emails: ['info@quantumclk.tech'],
    linkedin: 'https://www.linkedin.com/company/quantumclk-technologies/',
  },
  {
    id: 'cleartitle-mymane',
    name: 'clearTitle (MyMane)',
    registeredEntity: 'MyMane Property Tech Private Limited',
    registrationId: 'CIN: U63112KA2026PTC229913',
    yearFounded: '2026',
    incubationStatus: 'Incubation',
    thrustArea: 'AI / ML',
    stage: 'Pilot',
    tagline: 'Clarity Before Commitment',
    logo: {
      src: '/startups/cleartitle-logo.png',
      alt: 'clearTitle logo',
      width: 600,
      height: 127,
    },
    secondaryLogo: {
      src: '/startups/mymane-logo.png',
      alt: 'MyMane logo',
      width: 421,
      height: 119,
    },
    about:
      'MyMane Property Tech Private Limited is a PropTech and AI-driven technology company developing ClearTitle, an intelligent property due-diligence platform. ClearTitle leverages AI to analyse property documents, trace ownership history, identify discrepancies, and flag potential legal risks, enabling lawyers, law firms, and NBFCs to make faster, more informed property-related decisions.',
    problemAndSolution:
      'Property due diligence is often time-consuming and involves manually reviewing complex legal documents and ownership records. ClearTitle uses AI to analyse property documents, trace ownership history, identify discrepancies, and flag potential legal risks, making property verification faster, more structured, and efficient for legal and financial professionals.',
    offerings: [
      {
        name: 'ClearTitle – AI-Powered Property Due Diligence Platform',
        description:
          'An intelligent solution that analyses property documents, verifies ownership records, identifies discrepancies, and highlights potential legal risks to streamline property title verification.',
      },
    ],
    targetCustomers: [
      'Lawyers and Law Firms',
      'NBFCs, Banks, and Financial Institutions',
      'Real Estate Developers and Property Consultants',
    ],
    sector: 'PropTech, LegalTech, AI/ML, and Real Estate Technology',
    founders: [
      {
        name: 'Prajwal R. Goudati',
        designation: 'Co-Founder & CEO',
        photo: '/startups/prajwal-goudati.webp',
        photoWidth: 560,
        photoHeight: 507,
        objectPosition: 'object-[50%_18%]',
      },
      {
        name: 'Chandan S. Hiremath',
        designation: 'Co-Founder & COO',
        photo: '/startups/chandan-hiremath.webp',
        photoWidth: 560,
        photoHeight: 560,
        objectPosition: 'object-top',
      },
    ],
    websites: [
      {
        label: 'cleartitle.tech',
        url: 'https://www.cleartitle.tech',
      },
      {
        label: 'mymane.in',
        url: 'https://www.mymane.in',
      },
    ],
    emails: ['info@mymane.in', 'mymaneindia@gmail.com'],
    linkedin: 'https://www.linkedin.com/company/mymane-property-tech/',
  },
];

