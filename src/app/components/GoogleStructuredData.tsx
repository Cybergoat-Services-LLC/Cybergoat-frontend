import { SOCIAL_LINKS } from '@/config/socials';

export default function GoogleStructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': 'https://www.cybergoat.ae/#organization',
    name: 'CyberGOAT Services LLC',
    alternateName: 'CyberGOAT',
    url: 'https://www.cybergoat.ae',
    logo: 'https://www.cybergoat.ae/CG%20White%20logo_.PNG',
    image: 'https://www.cybergoat.ae/cg-assets/grc_cyber_shield.png',
    description:
      'UAE-sovereign AI GRC SaaS and Workforce Competency Platform headquartered in Dubai Silicon Oasis. Automates continuous compliance across DESC ISR v3.1, UAE Federal PDPL, CBUAE, UAE IA, and ISO/IEC 27001:2022, backed by official EC-Council Authorized Partner (ECRS21832) evidence ingestion.',
    telephone: '+971551846786',
    email: SOCIAL_LINKS.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'IFZA Business Park, Dubai Silicon Oasis',
      addressLocality: 'Dubai',
      addressRegion: 'Dubai',
      addressCountry: 'AE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '25.1212',
      longitude: '55.3773',
    },
    areaServed: [
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Saudi Arabia' },
      { '@type': 'Country', name: 'Qatar' },
      { '@type': 'Country', name: 'Kuwait' },
      { '@type': 'Country', name: 'Bahrain' },
      { '@type': 'Country', name: 'Oman' },
    ],
    sameAs: [
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.x,
      SOCIAL_LINKS.facebook,
      SOCIAL_LINKS.whatsapp,
    ],
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://www.cybergoat.ae/#platform',
    name: 'CyberGOAT Sovereign AI GRC Platform',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Governance, Risk, and Compliance (GRC) Software',
    operatingSystem: 'Web, Sovereign UAE Cloud, On-Premises',
    url: 'https://www.cybergoat.ae',
    description:
      'Sovereign AI GRC automation platform mapping 1,671 controls across 18 regulatory frameworks including DESC ISR v3.1, UAE IA Regulation v1.1, CBUAE, UAE Federal PDPL, and ISO/IEC 27001:2022, with Closed-Loop EC-Council workforce competency evidence ingestion.',
    featureList: [
      '1,671 Unified Controls Across 18 Frameworks',
      'DESC ISR v3.1 (Domains 1, 9, 11) Continuous Compliance Mapping',
      'UAE Federal PDPL (Article 9 & Article 10) & ROPA Registers',
      'ISO/IEC 27001:2022 (Annex A.6.3 & Clause 7.2) Evidence Tracking',
      'Corrective RAG Policy Evaluation Gates with Human CISO Sign-off',
      'Zero-Egress UAE Residency (GCC Cloud, Local Bare-Metal, Air-Gapped On-Prem vLLM)',
      'Cryptographic SHA-256 Workforce Competency Audit Workpapers',
    ],
    provider: {
      '@id': 'https://www.cybergoat.ae/#organization',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How does CyberGOAT help UAE organizations comply with DESC ISR v3.1?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'CyberGOAT maps operational controls and human competency evidence directly to DESC ISR v3.1, including Domain 1 (Information Security Governance), Domain 9 (Roles and Responsibilities of Human Resources), and Domain 11 (Incident Management), producing SHA-256 verified auditor workpapers.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does CyberGOAT keep enterprise compliance data inside the UAE?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. CyberGOAT enforces zero data egress from the UAE across three deployment tiers: Sovereign GCC Cloud (me-central1 GCP / UAE AWS), In-Country UAE Bare-Metal, and On-Premises Air-Gapped vLLM with local model weights.',
        },
      },
      {
        '@type': 'Question',
        name: 'How does CyberGOAT support UAE Federal PDPL and ISO/IEC 27001:2022?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The platform automates ROPA tracking and workforce readiness for UAE Federal PDPL (Decree-Law No. 45/2021) Article 10 (DPO Competence) and Article 9 (Breach Response Readiness), alongside ISO/IEC 27001:2022 Annex A.6.3 and Clause 7.2 competency verification.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where can practitioners access individual EC-Council certification kits?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Individual cybersecurity professionals can explore all accredited EC-Council certification tracks, cloud iLabs, and GCC career benchmarks on the dedicated practitioner portal at https://www.cybergoat.ae/academy (EC-Council Partner ID: ECRS21832).',
        },
      },
    ],
  };

  const courseListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    url: 'https://www.cybergoat.ae/academy',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        url: 'https://www.cybergoat.ae/academy',
        item: {
          '@type': 'Course',
          name: 'CEH v13 AI - Certified Ethical Hacker',
          description:
            'Official EC-Council Ethical Hacking certification track with exam voucher and hands-on cloud iLabs.',
          provider: {
            '@id': 'https://www.cybergoat.ae/#organization',
          },
        },
      },
      {
        '@type': 'ListItem',
        position: 2,
        url: 'https://www.cybergoat.ae/academy',
        item: {
          '@type': 'Course',
          name: 'CHFI v11 - Computer Hacking Forensic Investigator',
          description:
            'Official EC-Council Digital Forensics certification track satisfying DESC ISR Domain 11 incident readiness.',
          provider: {
            '@id': 'https://www.cybergoat.ae/#organization',
          },
        },
      },
      {
        '@type': 'ListItem',
        position: 3,
        url: 'https://www.cybergoat.ae/academy',
        item: {
          '@type': 'Course',
          name: 'C|CISO - Certified Chief Information Security Officer',
          description:
            'Executive CISO governance and UAE PDPL Article 10 leadership track with official EC-Council certification.',
          provider: {
            '@id': 'https://www.cybergoat.ae/#organization',
          },
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListSchema) }}
      />
    </>
  );
}
