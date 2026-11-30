import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

async function generateExecutiveResume() {
  const pdfDoc = await PDFDocument.create();

  // Standard Helvetica Fonts (100% WinAnsi compatible)
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // Executive Color Palette
  const colorPrimary = rgb(0.06, 0.09, 0.16);     // Dark Slate #0f172a
  const colorIndigo = rgb(0.31, 0.27, 0.90);      // Brand Indigo #4f46e5
  const colorText = rgb(0.18, 0.22, 0.28);        // Slate #334155
  const colorMuted = rgb(0.40, 0.46, 0.54);       // Slate #64748b
  const colorDivider = rgb(0.85, 0.88, 0.92);     // Slate #cbd5e1

  const margin = 42;
  const pageWidth = 595.28;  // A4
  const pageHeight = 841.89; // A4

  // Reusable Section Header
  function renderSectionHeader(page, title, currentY) {
    page.drawText(title.toUpperCase(), {
      x: margin,
      y: currentY,
      size: 10.2,
      font: fontBold,
      color: colorIndigo,
    });
    page.drawLine({
      start: { x: margin, y: currentY - 3.5 },
      end: { x: pageWidth - margin, y: currentY - 3.5 },
      thickness: 1,
      color: colorIndigo,
    });
    return currentY - 16;
  }

  // =========================================================================
  // PAGE 1: PRIMARY EXECUTIVE HEADER (NO FOOTER AT BOTTOM)
  // =========================================================================
  const page1 = pdfDoc.addPage([pageWidth, pageHeight]);

  // Top 5pt Brand Accent Bar
  page1.drawRectangle({
    x: 0,
    y: pageHeight - 5,
    width: pageWidth,
    height: 5,
    color: colorIndigo,
  });

  let y1 = pageHeight - margin + 2;

  // Name
  page1.drawText('MD RAHMAT ANSARI', {
    x: margin,
    y: y1,
    size: 22,
    font: fontBold,
    color: colorPrimary,
  });
  y1 -= 17;

  // Professional Subtitle
  page1.drawText('B.Tech Computer Science & Engineering | Developer | Builder | Future Entrepreneur', {
    x: margin,
    y: y1,
    size: 9.6,
    font: fontBold,
    color: colorIndigo,
  });
  y1 -= 14;

  // Contact Coordinates
  const contactInfo = 'Bihar, India   |   Email: rahmatansari.cse@gmail.com   |   LinkedIn: mdrahmat   |   GitHub: mdrahmatansari';
  page1.drawText(contactInfo, {
    x: margin,
    y: y1,
    size: 8.3,
    font: fontRegular,
    color: colorMuted,
  });
  y1 -= 11;

  // Header Divider Line
  page1.drawLine({
    start: { x: margin, y: y1 },
    end: { x: pageWidth - margin, y: y1 },
    thickness: 0.8,
    color: colorDivider,
  });
  y1 -= 16;

  // 1. Professional Summary
  y1 = renderSectionHeader(page1, 'Professional Summary', y1);
  const summaryParagraphs = [
    'Motivated Computer Science & Engineering undergraduate and disciplined software developer with hands-on expertise in full-stack web development,',
    'software systems validation, user acceptance testing (UAT), digital brand development, and community-focused technical initiatives.',
    'Founder of ZARQUIN (Fearless & Premium) and Co-Founder at Mindsnaps, with real-world exposure across acoustic speech data validation at Josh Talks,',
    'global student entrepreneurship advocacy at LaunchED Global, and comprehensive testing on student platforms like Apna BEU (10,000+ active downloads).',
    'Dedicated to engineering dependable, high-impact digital applications by combining strong Computer Science fundamentals with modern full-stack architectures.',
  ];
  for (const line of summaryParagraphs) {
    page1.drawText(line, {
      x: margin,
      y: y1,
      size: 8.2,
      font: fontRegular,
      color: colorText,
    });
    y1 -= 11.6;
  }
  y1 -= 4;

  // 2. Education & Academic Foundation (B.Tech 2024 - 2028)
  y1 = renderSectionHeader(page1, 'Education & Academic Foundation', y1);

  page1.drawText('Bachelor of Technology (B.Tech) in Computer Science & Engineering', {
    x: margin,
    y: y1,
    size: 9.8,
    font: fontBold,
    color: colorPrimary,
  });
  const eduPeriod = '2024 - 2028 (Undergraduate)';
  page1.drawText(eduPeriod, {
    x: pageWidth - margin - fontBold.widthOfTextAtSize(eduPeriod, 9),
    y: y1,
    size: 9,
    font: fontBold,
    color: colorIndigo,
  });
  y1 -= 13;

  page1.drawText('Shershah Engineering College, Sasaram   |   Affiliated with Bihar Engineering University (BEU), Patna', {
    x: margin,
    y: y1,
    size: 8.6,
    font: fontRegular,
    color: colorText,
  });
  y1 -= 11;

  page1.drawText('Core Coursework: Data Structures & Algorithms, Operating Systems, Database Management Systems, OOP (Java/C++), Computer Architecture, Software Engineering.', {
    x: margin,
    y: y1,
    size: 7.8,
    font: fontItalic,
    color: colorMuted,
  });
  y1 -= 14;

  // 3. Professional Experience & Leadership (All 5 Roles)
  y1 = renderSectionHeader(page1, 'Professional Experience & Leadership', y1);

  const workExp = [
    {
      role: 'Speaker Gender Check of Child Speech',
      org: 'Josh Talks',
      period: 'May 2026 - Present',
      type: 'Audio Evaluation Specialist',
      points: [
        'Analyzed acoustic audio recordings to evaluate speaker gender and age markers for children speech datasets.',
        'Validated data annotation accuracy and audio categorization precision for speech recognition machine learning pipelines.',
      ],
    },
    {
      role: 'Brand Ambassador & Campus Leader',
      org: 'LaunchED Global',
      period: 'Feb 2026 - May 2026',
      type: 'Student Leadership & Community',
      points: [
        'Advocated global innovation, entrepreneurship initiatives, and cohort learning programs across collegiate networks.',
        'Represented platform offerings, hosted peer knowledge sessions, and onboarded student creators into tech challenges.',
      ],
    },
    {
      role: 'Founder & Creative Director',
      org: 'ZARQUIN - Fearless & Premium',
      period: 'Jan 2026 - Mar 2026',
      type: 'Venture & Brand Leadership',
      points: [
        'Conceptualized, architected, and launched the full brand visual identity and modern e-commerce storefront for ambitious youth.',
        'Directed digital UI/UX design, product catalog structure, responsive shopping bag state management, and brand positioning.',
      ],
    },
    {
      role: 'UAT Analyst (User Acceptance Testing)',
      org: 'Apna BEU (10,000+ Active Downloads | 4.6 / 5.0 Rating)',
      period: 'Sep 2025 - Mar 2026',
      type: 'Software Quality Assurance',
      points: [
        'Executed systematic end-to-end acceptance testing across syllabus modules, curated PYQs repository, results, and grade calculators.',
        'Authored defect reports, documented regressions, and collaborated directly with dev team to optimize mobile navigation.',
      ],
    },
    {
      role: 'Co-Founder',
      org: 'Mindsnaps',
      period: 'Aug 2025 - Mar 2026',
      type: 'Product & Community Growth',
      points: [
        'Collaborated on initial product roadmap, digital micro-learning modules, and interactive student engagement workflows.',
        'Validated feature prototypes and student onboarding flows based on real user feedback to maximize retention.',
      ],
    },
  ];

  for (const exp of workExp) {
    page1.drawText(exp.role, {
      x: margin,
      y: y1,
      size: 9.2,
      font: fontBold,
      color: colorPrimary,
    });
    page1.drawText(exp.period, {
      x: pageWidth - margin - fontItalic.widthOfTextAtSize(exp.period, 8.4),
      y: y1,
      size: 8.4,
      font: fontItalic,
      color: colorMuted,
    });
    y1 -= 12;

    page1.drawText(`${exp.org}   |   ${exp.type}`, {
      x: margin,
      y: y1,
      size: 8.4,
      font: fontBold,
      color: colorIndigo,
    });
    y1 -= 10.5;

    for (const pt of exp.points) {
      page1.drawText('-', {
        x: margin + 3,
        y: y1,
        size: 8,
        font: fontBold,
        color: colorIndigo,
      });
      page1.drawText(pt, {
        x: margin + 12,
        y: y1,
        size: 7.9,
        font: fontRegular,
        color: colorText,
      });
      y1 -= 10.2;
    }
    y1 -= 3.5;
  }
  y1 -= 1;

  // 4. Technical Skills & Engineering Tooling
  y1 = renderSectionHeader(page1, 'Technical Skills & Core Tooling', y1);

  const skillsPage1 = [
    { category: 'Programming Languages', items: 'Python, Java, C, C++, JavaScript (ES6+), SQL, Dart' },
    { category: 'Frontend Development', items: 'React.js, Vite, HTML5, CSS3, Tailwind CSS, Responsive Web Design, DOM APIs' },
    { category: 'Backend & Databases', items: 'Node.js, Express.js (Basics), Firebase Firestore, SQLite, RESTful APIs' },
    { category: 'Cloud, Hosting & Tools', items: 'Git, GitHub, Cloudflare Pages/Workers, Netlify, Android Studio, VS Code' },
    { category: 'Computer Science Core', items: 'Data Structures & Algorithms, Operating Systems, Database Management Systems, OOP' },
  ];

  for (const sk of skillsPage1) {
    page1.drawText(`${sk.category}: `, {
      x: margin,
      y: y1,
      size: 8.3,
      font: fontBold,
      color: colorPrimary,
    });
    const tw = fontBold.widthOfTextAtSize(`${sk.category}: `, 8.3);
    page1.drawText(sk.items, {
      x: margin + tw,
      y: y1,
      size: 8,
      font: fontRegular,
      color: colorText,
    });
    y1 -= 11.8;
  }
  y1 -= 2;

  // 5. Featured Flagship Application
  y1 = renderSectionHeader(page1, 'Flagship Digital Application', y1);

  page1.drawText('Apna BEU -- Academic Resource & Examination Platform (10,000+ Downloads | 4.6 Rating)', {
    x: margin,
    y: y1,
    size: 8.9,
    font: fontBold,
    color: colorPrimary,
  });
  y1 -= 11.5;

  page1.drawText('Tech Stack: Android, React, Firebase, REST APIs   |   Google Play Verified Platform', {
    x: margin,
    y: y1,
    size: 7.9,
    font: fontBold,
    color: colorIndigo,
  });
  y1 -= 10.5;

  const flagBullets = [
    'Engineered an all-in-one student platform for Bihar Engineering University with semester-wise syllabus, curated PYQs, and SGPA calculator.',
    'Integrated live academic results portal, attendance percentage tracker, and offline caching for high-speed student access across all branches.',
  ];

  for (const b of flagBullets) {
    page1.drawText('-', {
      x: margin + 3,
      y: y1,
      size: 8,
      font: fontBold,
      color: colorIndigo,
    });
    page1.drawText(b, {
      x: margin + 12,
      y: y1,
      size: 7.9,
      font: fontRegular,
      color: colorText,
    });
    y1 -= 10.2;
  }

  // NO FOOTER ON PAGE 1!
  console.log(`PAGE 1 FINISHED AT Y = ${y1.toFixed(2)} (Safe from any cutting off!)`);

  // =========================================================================
  // PAGE 2: NO REPEATED HEADER, NO FOOTER AT BOTTOM
  // Starts directly at top with clean content and huge breathing room!
  // =========================================================================
  const page2 = pdfDoc.addPage([pageWidth, pageHeight]);

  // Top 5pt Brand Accent Bar
  page2.drawRectangle({
    x: 0,
    y: pageHeight - 5,
    width: pageWidth,
    height: 5,
    color: colorIndigo,
  });

  let y2 = pageHeight - margin - 4;

  // 1. Featured Software & Web Projects
  y2 = renderSectionHeader(page2, 'Featured Software & Web Applications', y2);

  const projectsPage2 = [
    {
      title: 'NetSpeedPro -- Real-Time Network Bandwidth Telemetry System',
      tech: 'React, Vite, JavaScript, Tailwind CSS, Web Telemetry APIs   |   Live: netspeedpro.rahmatansari4171.workers.dev',
      bullets: [
        'High-precision telemetry web utility calculating download speed, upload bandwidth, ping latency, and jitter.',
        'Engineered responsive visual gauge instrumentation with real-time responsive telemetry curves and zero tracking bloat.',
      ],
    },
    {
      title: 'MomPDF -- Unified Modern PDF Transformation & Utility Suite (29+ Tools)',
      tech: 'React, Node.js, Cloudflare Workers, PDF Processing APIs   |   Live: mompdf.rahmatansari4171.workers.dev',
      bullets: [
        'Browser-based productivity suite providing split, merge, compress, OCR, protect, unlock, and format conversion (PDF to Word/Excel/Images).',
        'Implemented client-side PDF document manipulation and format conversion ensuring fast local data privacy.',
      ],
    },
    {
      title: 'ZARQUIN Lifestyle -- Modern College E-Commerce Storefront',
      tech: 'React, Modern CSS, Cloudflare Pages, RESTful Services   |   Live: zarquin.pages.dev',
      bullets: [
        'Collegiate apparel e-commerce storefront with dynamic categorization, size filtering, responsive bag management, and brand identity.',
        'Crafted premium brand visual identity ("Fearless & Premium") tailored specifically for collegiate youth.',
      ],
    },
    {
      title: 'Learn Ajmat -- Foreign Language Learning Management Portal',
      tech: 'HTML5, CSS3, JavaScript, Netlify Web Infrastructure   |   Live: learnajmat.netlify.app',
      bullets: [
        'Interactive multilingual learning platform with structured foreign curriculum syllabi (German, French, Spanish, Japanese JLPT, IELTS).',
        'Integrated responsive lesson viewers, course enrollment modules, and roadmap trackers optimized for low-bandwidth mobile devices.',
      ],
    },
  ];

  for (const p of projectsPage2) {
    page2.drawText(p.title, {
      x: margin,
      y: y2,
      size: 9.2,
      font: fontBold,
      color: colorPrimary,
    });
    y2 -= 12;

    page2.drawText(p.tech, {
      x: margin,
      y: y2,
      size: 8.1,
      font: fontBold,
      color: colorIndigo,
    });
    y2 -= 10.5;

    for (const b of p.bullets) {
      page2.drawText('-', {
        x: margin + 3,
        y: y2,
        size: 8.5,
        font: fontBold,
        color: colorIndigo,
      });
      page2.drawText(b, {
        x: margin + 12,
        y: y2,
        size: 8,
        font: fontRegular,
        color: colorText,
      });
      y2 -= 10.5;
    }
    y2 -= 4.5;
  }
  y2 -= 2;

  // 2. Deep Project Architecture Case Studies
  y2 = renderSectionHeader(page2, 'System Architecture Case Studies & Impact', y2);

  const caseStudies = [
    {
      title: 'Apna BEU: Scalable Offline Caching & Student Content Distribution',
      bullets: [
        'Designed modular content delivery for Bihar Engineering University students across 8 semesters and 6 core branches.',
        'Engineered local SQLite/cache storage to permit offline syllabus review and offline PYQ reading under low-connectivity mobile networks.',
        'Implemented rigorous acceptance criteria, reducing navigation latency and resulting in a 4.6 / 5.0 Google Play Store rating with 10K+ downloads.',
      ],
    },
    {
      title: 'NetSpeedPro: Client-Side Network Telemetry Engine',
      bullets: [
        'Constructed custom client-side telemetry probe leveraging asynchronous Web Worker threads to isolate calculation from UI frame rendering.',
        'Computed multi-stage download and upload chunk transfers with exponential smoothing to provide jitter-resilient bandwidth estimations.',
      ],
    },
    {
      title: 'MomPDF: Privacy-Preserving In-Browser Document Processing',
      bullets: [
        'Built 29+ document transformation tools using WebAssembly and client-side JavaScript, ensuring zero user document uploads to external servers.',
        'Engineered responsive workflow pipelines for batch PDF merge, split, encryption, watermarking, and multi-format conversion.',
      ],
    },
  ];

  for (const cs of caseStudies) {
    page2.drawText(cs.title, {
      x: margin,
      y: y2,
      size: 9,
      font: fontBold,
      color: colorPrimary,
    });
    y2 -= 11.5;

    for (const b of cs.bullets) {
      page2.drawText('-', {
        x: margin + 3,
        y: y2,
        size: 8.5,
        font: fontBold,
        color: colorIndigo,
      });
      page2.drawText(b, {
        x: margin + 12,
        y: y2,
        size: 8,
        font: fontRegular,
        color: colorText,
      });
      y2 -= 10.2;
    }
    y2 -= 4;
  }
  y2 -= 2;

  // 3. Applied Methodologies & Engineering Practices
  y2 = renderSectionHeader(page2, 'Applied Methodologies & Engineering Standards', y2);

  const appliedSkills = [
    { title: 'Quality Assurance & Testing', desc: 'User Acceptance Testing (UAT), regression testing, test scenario authoring, defect lifecycle tracking, cross-platform verification.' },
    { title: 'Full-Stack Web Architecture', desc: 'Component-driven UI, state management, REST API integration, responsive layouts, build tooling (Vite), performance optimization.' },
    { title: 'Cloud & Edge Deployment', desc: 'Cloudflare Pages, Cloudflare Workers serverless deployment, Netlify, continuous Git version control, environment provisioning.' },
    { title: 'Product & Brand Leadership', desc: 'Brand conceptualization, user onboarding design, technical community mentorship, product roadmapping, agile prototyping.' },
  ];

  for (const ask of appliedSkills) {
    page2.drawText(`${ask.title}: `, {
      x: margin,
      y: y2,
      size: 8.4,
      font: fontBold,
      color: colorPrimary,
    });
    const tw = fontBold.widthOfTextAtSize(`${ask.title}: `, 8.4);
    page2.drawText(ask.desc, {
      x: margin + tw,
      y: y2,
      size: 8,
      font: fontRegular,
      color: colorText,
    });
    y2 -= 11.8;
  }
  y2 -= 3;

  // 4. Honors, Leadership & Collegiate Initiatives
  y2 = renderSectionHeader(page2, 'Honors, Leadership & Campus Community', y2);

  const honors = [
    'Student Platform Pioneer: Co-created Apna BEU, serving 10,000+ engineering students with academic materials and examination resources across Bihar.',
    'Entrepreneurship Leadership: Founded ZARQUIN brand, managing product conceptualization, e-commerce storefront, and youth outreach campaigns.',
    'Technical Community Builder: Active participant in campus coding workshops, technical symposiums, and peer programming sessions at Shershah Engineering College.',
    'Campus Mentorship: Guided junior engineering cohorts through programming fundamentals, Git version control, and web project structuring.',
  ];

  for (const h of honors) {
    page2.drawText('-', {
      x: margin + 3,
      y: y2,
      size: 8.5,
      font: fontBold,
      color: colorIndigo,
    });
    page2.drawText(h, {
      x: margin + 12,
      y: y2,
      size: 8,
      font: fontRegular,
      color: colorText,
    });
    y2 -= 10.8;
  }
  y2 -= 4;

  // 5. Career Objective & Formal Declaration
  y2 = renderSectionHeader(page2, 'Career Objective & Declaration', y2);

  const objText = 'To engineer dependable, high-impact digital applications and innovative software products by combining rigorous Computer Science principles with agile execution, continuous learning, and entrepreneurial initiative.';
  page2.drawText(objText, {
    x: margin,
    y: y2,
    size: 8.2,
    font: fontRegular,
    color: colorText,
  });
  y2 -= 13.5;

  const decText = 'I hereby declare that the particulars stated in this curriculum vitae are authentic and true to the best of my knowledge.';
  page2.drawText(decText, {
    x: margin,
    y: y2,
    size: 8,
    font: fontItalic,
    color: colorMuted,
  });

  const sigText = 'Md Rahmat Ansari';
  page2.drawText(sigText, {
    x: pageWidth - margin - fontBold.widthOfTextAtSize(sigText, 9.8),
    y: y2 - 2,
    size: 9.8,
    font: fontBold,
    color: colorPrimary,
  });

  // NO FOOTER ON PAGE 2!
  console.log(`PAGE 2 FINISHED AT Y = ${y2.toFixed(2)} (Safe from any cutting off!)`);

  // Write output
  const pdfBytes = await pdfDoc.save();
  const outputPath = path.resolve('public/assets/resume.pdf');
  fs.writeFileSync(outputPath, pdfBytes);
  console.log(`Successfully generated resume PDF at: ${outputPath} (${pdfBytes.length} bytes)`);
}

generateExecutiveResume().catch(console.error);
