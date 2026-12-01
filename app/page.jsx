'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const EMAIL = 'tasfiatahsinannita@gmail.com';
const PHONE = '+8801733522836';
const PHONE_DISPLAY = '(+880) 1733522836 (Mobile)';
const WEBSITE = 'https://tasfiatahsinannita.infinityfree.me/';

const stations = [
  {
    id: 0, x: 360, y: 825, color: '#fc8a70', icon: '✳', label: 'EXPERIENCE', category: 'WORK EXPERIENCE · DHAKA, BANGLADESH',
    title: 'Work Experience', year: '2024–CURRENT',
    sections: [
      {
        heading: 'TRAINEE ASSOCIATE OFFICER (IN-HOUSE SOLUTIONS DEVELOPMENT OFFICER) – COMMUNITY BANK BANGLADESH PLC',
        meta: '09/03/2026 – Current · DHAKA, BANGLADESH',
        bullets: [
          'To develop, maintain, and enhance the Bank’s in-house digital platforms, applications, and automation systems in alignment with business and operational requirements.',
          'To design and implement web-based solutions, including front-end, back-end, and database integration activities.',
          'To coordinate with business units and ICT teams for requirement analysis, system development, testing, and deployment of banking solutions.',
          'To ensure secure, scalable, and high-performance application development following banking technology standards and best practices.',
          'To implement security controls, user access management, and data protection measures in compliance with Bank policies and regulatory guidelines.',
          'To prepare and maintain technical documentation, user manuals, and system reports related to application development and support activities.',
          'To perform any other duties assigned by the competent authority related to in-house solutions development and system operations.',
        ],
      },
      {
        heading: 'PERSONAL RESEARCH ASSISTANT – M. SADDAM HOSSAIN KHAN',
        meta: '16/10/2025 – Current · DHAKA, BANGLADESH',
        bullets: [
          'Conducted quantitative research involving structured and numerical datasets, including data cleaning, preprocessing, and feature engineering.',
          'Performed statistical analysis and model evaluation to support research hypotheses.',
          'Contributed extensively to academic writing, including methodology formulation, results interpretation, and discussion sections of research manuscripts.',
        ],
      },
      {
        heading: 'INTERN – COMMUNITY BANK BANGLADESH PLC',
        meta: '01/12/2025 – 28/02/2026 · DHAKA, BANGLADESH',
        bullets: [
          'Assisted in developing a Loan Management System for the bank using PHP (CodeIgniter 3) and MySQL to automate applicant eligibility checks.',
          'Implemented a multi-tier "Maker-Checker-Approver" workflow to ensure secure validation and approval of loan requests.',
          'Collaborated with the development team to build an admin dashboard for managing user roles and system configurations.',
          'Assisted in generating dynamic loan documents and reports using the mPDF library, ensuring accuracy in financial documentation',
        ],
      },
      {
        heading: 'TEACHING ASSISTANT – EAST WEST UNIVERSITY',
        meta: '30/06/2024 – 17/09/2025 · DHAKA, BANGLADESH',
        bullets: [
          'Assisted in delivering course content and providing academic support to students.',
          'Acted as the primary point of contact between students and professors to clarify requirements and resolve academic blockers.',
          'Collaborated with faculty to track progress and ensure timely course delivery.',
          'Assisted in research activities, including data analysis and reporting, which required attention to detail and alignment with academic goals.',
        ],
      },
    ],
  },
  {
    id: 1, x: 790, y: 780, color: '#f6d47c', icon: '✺', label: 'AI RESEARCH', category: 'THESIS · EAST WEST UNIVERSITY',
    title: 'Real-Time Crowd Dynamics Analysis for Potential Stampede Detection Using Explainable AI and Machine Learning',
    year: '2026',
    text: 'Religious festivals, concerts, political rallies, and athletic events are examples of mass gatherings that frequently result in high crowd densities and pose a serious risk of stampede that could cause injury or even death. Traditional rule-based crowd monitoring systems are not able to analyze complex, dynamic crowd behaviors in real time, which emphasizes the need for sophisticated technology solutions. In this study, we propose a crowd image-based and video-based machine learning method to prevent stampedes (Crowd Guardian). The framework was trained using a balanced dataset of 1199 grayscale crowd images (100 × 100 pixels) with binary cross-entropy loss and Adam optimizer. The recognition of crowds was tested after 7 epochs on 5 CNN architectures: Simple CNN, Deep CNN, ResNet101, VGG16 and EfficientNetV2-S. Deep CNN was able to capture density variations and irregular movements, achieving 97% accuracy, 98% precision and 98% recall. SHAP highlighted high-density areas as significant features, enhancing the explainability and trust of AI-driven decisions. In real-time analysis, the Deep CNN was combined with a video pipeline that incorporates the tools of Farneback optical flow, SimpleBlobDetector for head detection (filtered by area, circularity and inertia), Grad-CAM for visual explanations, heuristic rules on head-down/torso motion and flow statistics. A hybrid AND/OR decision fusion method with quiet-scene suppression and 6 × 6 grid risk aggregation was used for incident detection. Crowd Guardian helps make public safety more efficient at large scale events, by minimizing incidents related to stampedes. Crowd Guardian was designed in response to growing big events and the inability of traditional monitoring systems to distinguish between chaotic and orderly crowds, experimental results indicate that with 97% classification accuracy, Crowd Guardian can distinguish between chaotic and orderly crowd flows with fewer false positives.',
    links: [{ label: 'READ THE IJCDS PAPER', href: 'https://doi.org/10.12785/ijcds/1571224329' }],
  },
  {
    id: 2, x: 1220, y: 850, color: '#c2dfa6', icon: '◒', label: 'EDUCATION', category: 'EDUCATION AND TRAINING · DHAKA, BANGLADESH',
    title: 'Education and Training', year: '2017–2025',
    sections: [
      {
        heading: "BACHELOR'S OF SCIENCE IN COMPUTER SCIENCE AND ENGINEERING",
        meta: 'East West University · 20/10/2021 – 18/09/2025 · Dhaka, Bangladesh',
        bullets: [
          'Data Science and analytical methods for structured and numerical data',
          'Statistical analysis and data-driven modeling',
          'Machine learning techniques for prediction and classification',
          'Data preparation, preprocessing, and feature engineering',
          'Explainable Artificial Intelligence (XAI) and model interpretability',
          'Research methodology and empirical analysis',
          'Academic and technical writing for data-driven studies',
          'Field of study: Information and Communication Technologies',
          'Final grade: 3.78/4.00',
          'EQF level: 6 · National classification: 6 · Type of credits: Credit Hours · Number of credits: 140',
          'Thesis: Real-Time Crowd Dynamics Analysis for Potential Stampede Detection Using Explainable AI and Machine Learning',
          'Website: https://www.ewubd.edu/',
        ],
      },
      {
        heading: 'PEARSON EDEXCEL INTERNATIONAL ADVANCED LEVEL',
        meta: 'Willes Little Flower School and College · 06/10/2018 – 21/03/2021 · Dhaka, Bangladesh',
        bullets: ['Field of study: Education science', 'Final grade: 2As, 1B, 1C', 'Website: https://wlfsc.edu.bd/'],
      },
      {
        heading: 'PEARSON EDEXCEL INTERNATIONAL GCSE',
        meta: 'Willes Little Flower School and College · 01/01/2017 – 05/10/2018 · Dhaka, Bangladesh',
        bullets: ['Field of study: Education science', 'Final grade: 6A*s, 1A, 2Bs', 'Website: https://wlfsc.edu.bd/'],
      },
    ],
  },
  {
    id: 3, x: 1650, y: 780, color: '#9edee0', icon: '☺', label: 'PUBLICATIONS', category: 'PUBLICATIONS · 2024–2026',
    title: 'Publications', year: '2024–2026',
    records: [
      {
        title: 'Real-Time Crowd Dynamics Analysis for Potential Stampede Detection Using Explainable AI and Machine Learning',
        details: [
          'Annita, T. T., Hossain, M. S., Rahman, S., Kanij, F., & Rahman, A. (2026). Real-Time Crowd Dynamics Analysis for Potential Stampede Detection Using Explainable AI and ML. IJCDS. doi:10.12785/ijcds/1571224329',
          'Authors: Tasfia Tahsin Annita, Md. Shakil Hossain, Samura Rahman, Kanij Fatema, Anisur Rahman',
          'International Journal of Computing and Digital Systems · VOL. 19, Issue 1, p1-15 · Publisher: University of Bahrain',
        ],
        href: 'https://doi.org/10.12785/ijcds/1571224329',
      },
      {
        title: 'Developing a Framework to Distinguish Green Behaviour Among Plastic Consumers Using Machine Learning Approaches',
        details: [
          'Rafa. S. N., T. T. Annita, M. T. Noor, S. Rahman, V. Dhrubo, M. A. E. Korim, and, A. W. Reza, Developing a Framework to Distinguish Green Behaviour among Plastic Consumers using Machine Learning Approaches, (ICCCNet-2025)',
          'Authors: Sofia Noor Rafa, Tasfia Tahsin Annita, Mohammad Tahmid Noor, Samura Rahman, Victor Dhrubo, Md. Al Ehtesum Korim, Ahmed Wasif Reza',
          '5th International Conference on Computing and Communication Networks · Publisher: Springer',
        ],
        abstract: 'The escalating problem of plastic pollution has become a critical issue in the environment, and a move towards environmentally friendly consumption behaviour is imperative in this regard. With concern about plastic trash growing, it is important to examine factors that drive consumption behaviour towards choosing goods with less use of plastic. Social norms, perceived behaviour control, values, and awareness about the environment have been proven to have a significant impact on consumption behaviour. The current work utilizes machine learning algorithms to explore these determinants in a pool of 500 respondents. Analytic techniques utilized in the work include Logistic Regression, Random Forest Classifier, and Decision Tree Classifier, with Logistic Regression providing 89% predictive accuracy. For model interpretability, Explainable AI (XAI) and SHAP (Shapley Additive Explanations) have been utilized, providing rich insights about factors driving consumption behaviour in a healthy environment. The current study confirms the effectiveness of combining theoretical frameworks with machine learning algorithms in curbing degradation in the environment and driving consumption behaviour towards a healthy environment.',
        href: 'https://doi.org/10.1007/978-3-032-18910-3_26',
      },
      {
        title: 'Advancements in Breast Cancer Detection: A Review of Global Trends, Risk Factors, Imaging Modalities, Machine Learning, and Deep Learning Approaches',
        details: [
          'Rahman, M.A., Khan, M.S.H., Watanobe, Y., Prioty, J.T., Annita, T.T., et al. (2025). Advancements in Breast Cancer Detection. BioMedInformatics, 5(3), 46. https://doi.org/10.3390/biomedinformatics5030046',
          'Authors: Rahman, M. A., Khan, M. S. H., Watanobe, Y., Prioty, J. T., Annita, T. T., Rahman, S., Hossain, M. S., Aitijjo, S. A., Taskin, R. I., Dhrubo, V., Hanip, A., Bhuiyan, T.',
          'BioMedInformatics 5, no. 3: 46 · Publisher: BioMedInformatics',
        ],
        abstract: 'Breast cancer remains a critical global health challenge, with over 2.1 million new cases annually. This review systematically evaluates recent advancements (2022–2024) in machine and deep learning approaches for breast cancer detection and risk management. Our analysis demonstrates that deep learning models achieve 90–99% accuracy across imaging modalities, with convolutional neural networks showing particular promise in mammography (99.96% accuracy) and ultrasound (100% accuracy) applications. Tabular data models using XGBoost achieve comparable accuracy (99.12% accuracy) for risk prediction. The study confirms that lifestyle modifications (dietary changes, BMI management, and alcohol reduction) significantly mitigate breast cancer risk. Key findings include the following: (1) hybrid models combining imaging and clinical data enhance early detection, (2) thermal imaging achieves high diagnostic accuracy (97–100% in optimized models) while offering a cost-effective, less hazardous screening option, (3) challenges persist in data variability and model interpretability. These results highlight the need for integrated diagnostic systems combining technological innovations with preventive strategies. The review underscores AI’s transformative potential in breast cancer diagnosis while emphasizing the continued importance of risk factor management. Future research should prioritize multi-modal data integration and clinically interpretable models.',
        href: 'https://doi.org/10.3390/biomedinformatics5030046',
      },
      {
        title: 'Machine Learning Framework for Early Detection of Autism Spectrum Disorder in Adults Using Feature Scaling and Classification Techniques',
        details: [
          'Alam, N., S. N. Rafa, T. T. Annita, M. A. Rahman, M. S. H. Khan, R. A. Tuhin, and M. M. Uddin. "Machine Learning Framework for Early Detection of Autism Spectrum Disorder in Adults Using Feature Scaling and Classification Techniques" 2024 27th ICCIT',
          'Authors: Nayma Alam; Sofia Noor Rafa; Tasfia Tahsin Annita; Md. Atiqur Rahman; M. Saddam Hossain Khan; Rashedul Amin Tuhin',
          '27th International Conference on Computer and Information Technology (ICCIT), IEEE (2024) · Volume, Issue and Pages: pp. 3248-3253 · Publisher: IEEE · DOI: https://doi.org/10.1109/ICCIT64611.2024.11021812',
        ],
        abstract: 'Autism Spectrum Disorder (ASD) is a neurodevelopmental condition that impacts communication, behavior, and daily functioning, where early diagnosis and support can greatly improve quality of life. However, detecting ASD in adults is challenging due to subtler symptoms and overlaps with other conditions. This study presents a machine learning framework to enhance adult ASD detection, employing feature scaling techniques such as Quantile Transformer, Normalizer, Power Transformer, and Max Abs Scaler to improve model performance. Eight classifiers—Random Forest, AdaBoost, K-Nearest Neighbors, Logistic Regression, Decision Tree, Gaussian Naïve Bayes, Support Vector Machine, and Linear Discriminant Analysis—were evaluated using metrics like Accuracy, Recall, Precision, Specificity, F1-score, and Area Under the Curve (AUC). Results showed that the Decision Tree model achieved 100% accuracy across all metrics on the adult ASD dataset. The findings underscore the importance of optimized machine learning techniques for accurate ASD detection, offering significant potential for early diagnosis and integration into healthcare systems.',
        href: 'https://ieeexplore.ieee.org/document/11021812',
      },
    ],
  },
  {
    id: 4, x: 2070, y: 845, color: '#f5ae87', icon: '✦', label: 'PROFILE & SKILLS', category: 'ABOUT ME · SKILLS · LANGUAGE SKILLS',
    title: 'About Me and Skills', year: 'PROFILE',
    text: 'I am a Computer Science and Engineering graduate with a strong background in data science, machine learning, and applied artificial intelligence. My academic and research experience includes statistical analysis, explainable AI, and working with structured datasets for real-world problem solving. I have contributed to peer-reviewed research and gained practical experience through teaching and software development roles.',
    sections: [
      {
        heading: 'SKILLS',
        bullets: [
          'scientific research methodology',
          'Microsoft Office',
          'Microsoft Excel',
          'Microsoft Word',
          'C++',
          'Git & Githubs',
          'Python (computer programming)',
          'Machine Learning',
          'Data Visualisation',
          'Data Analysis',
          'Data mining',
          'Microsoft Powerpoint',
          'digital image processing',
          'conduct quantitative research',
          'conduct scholarly research',
          'apply teaching strategies',
          'demonstrate when teaching',
          'conduct qualitative research',
          'PHP',
        ],
      },
      {
        heading: 'LANGUAGE SKILLS',
        bullets: [
          'Mother tongue(s): BENGALI',
          'ENGLISH — Listening: C2 · Reading: C1 · Spoken production: C1 · Spoken interaction: C1 · Writing: B2',
          'Levels: A1 and A2: Basic user; B1 and B2: Independent user; C1 and C2: Proficient user',
        ],
      },
    ],
    links: [{ label: 'PERSONAL WEBSITE', href: WEBSITE }],
  },
  {
    id: 5, x: 2420, y: 780, color: '#b8a8ed', icon: '✧', label: 'CERTIFICATIONS', category: 'CERTIFICATIONS · COURSERA',
    title: 'Certifications', year: '2026',
    records: [
      {
        title: 'Generative AI: Prompt Engineering Basics',
        details: ['IBM through Coursera · 04/05/2026', 'Mode of learning: Online'],
        bullets: [
          'Explain the concept and relevance of prompt engineering in generative AI models.',
          'Apply the best practices for creating prompts.',
          'Assess commonly used tools for prompt engineering.',
          'Apply common prompt engineering techniques and approaches for writing effective prompts.',
        ],
        href: 'https://coursera.org/share/0d0f2bb775705eaabe0f1188c351f636',
      },
      {
        title: 'Gen AI: Beyond the Chatbot',
        details: ['Google Cloud through Coursera · 05/05/2026', 'Mode of learning: Online'],
        bullets: [
          'Describe how generative AI transforms organizations across business functions and industries.',
          'Describe how generative AI uses foundation models and prompt engineering to create value.',
          "Describe Google Cloud's unique strengths in the field of generative AI.",
          'Describe the Google Cloud-recommended steps to successfully implement a transformational gen AI solution.',
        ],
        href: 'https://coursera.org/share/ed43cc485e0219dff5b9edc52ac802f0',
      },
      {
        title: 'Foundations of Coding Full-Stack',
        details: ['Microsoft through Coursera · 06/06/2026', 'Mode of learning: Online'],
        bullets: [
          'Microsoft Copilot',
          'Category: Code Reusability',
          'Code Reusability',
          'Category: Debugging',
          'Debugging',
          'Category: Full-Stack Web Development',
          'Full-Stack Web Development',
          'Category: Diagram Design',
          'Diagram Design',
          'Category: Algorithms',
          'Algorithms',
          'Category: Git (Version Control System)',
          'Git (Version Control System)',
          'Category: C# (Programming Language)',
          'C# (Programming Language)',
          'Category: Programming Principles',
          'Programming Principles',
          'Category: Version Control',
          'Version Control',
          'Category: Web Development',
          'Web Development',
          'Category: Computational Logic',
          'Computational Logic',
        ],
        href: 'https://coursera.org/share/24959d54257d2520689a94d8724dfc1b',
      },
      {
        title: 'Introduction to Programming With C#',
        details: ['Microsoft through Coursera · 03/08/2026', 'Mode of learning: Online'],
        bullets: [
          'Microsoft Visual Studio',
          'Category: Object Oriented Programming (OOP)',
          'Object Oriented Programming (OOP)',
          'Category: C# (Programming Language)',
          'C# (Programming Language)',
          'Category: Microsoft Development Tools',
          'Microsoft Development Tools',
          'Category: Object Oriented Design',
          'Object Oriented Design',
          'Category: Microsoft Copilot',
          'Microsoft Copilot',
          'Category: Debugging',
          'Debugging',
          'Category: .NET Framework',
          '.NET Framework',
          'Category: Programming Principles',
          'Programming Principles',
          'Category: Program Development',
          'Program Development',
          'Category: Development Environment',
          'Development Environment',
          'Category: Computer Programming',
          'Computer Programming',
        ],
        href: 'https://coursera.org/share/b6b1f38e5b1a1f477728c1c4e8a8caf9',
      },
    ],
  },
  {
    id: 6, x: 2600, y: 845, color: '#fc8a70', icon: '✉', label: 'CONTACT', category: 'CONTACT DETAILS',
    title: 'Contact Tasfia', year: 'DHAKA, BANGLADESH',
    sections: [
      {
        heading: 'CONTACT DETAILS',
        bullets: [
          `Phone number: ${PHONE_DISPLAY}`,
          `Email address: ${EMAIL}`,
          `Website: ${WEBSITE}`,
        ],
      },
    ],
    links: [
      { label: 'EMAIL TASFIA', href: `mailto:${EMAIL}` },
      { label: `CALL ${PHONE_DISPLAY}`, href: `tel:${PHONE}` },
      { label: 'PERSONAL WEBSITE', href: WEBSITE },
    ],
  },
];
const WORLD = { w: 3000, h: 1300, viewHeight: 900, ground: 790 };
const EXIT_X = 2820;
const stars = Array.from({ length: 115 }, (_, i) => ({
  x: ((i * 127 + 43) * (i * 43 + 17)) % WORLD.w,
  y: 45 + (((i * 79 + 21) * (i * 53 + 7)) % 440),
  size: i % 11 === 0 ? 2.8 : 1.4,
  phase: (i * 17) % 80,
}));
const dataNodes = Array.from({ length: 47 }, (_, i) => ({
  x: 44 + i * 64,
  y: 190 + ((i * 197 + 83) % 440),
}));
const dataPanels = [
  { x: 535, y: 510, w: 230, h: 150, kind: 'code', title: 'SOURCE / NEXT.JS', color: '#58e1d0' },
  { x: 980, y: 520, w: 230, h: 150, kind: 'chart', title: 'MODEL / EVALUATION', color: '#a99bff' },
  { x: 1430, y: 490, w: 230, h: 160, kind: 'network', title: 'DATA / PIPELINE', color: '#67d8ed' },
  { x: 1880, y: 525, w: 230, h: 150, kind: 'database', title: 'DATABASE / SQL', color: '#b5e78a' },
  { x: 2330, y: 500, w: 230, h: 155, kind: 'terminal', title: 'SYSTEM / READY', color: '#ffb779' },
  { x: 2730, y: 500, w: 230, h: 155, kind: 'terminal', title: 'CONTACT / API', color: '#fc8a70' },
];
const fireflies = Array.from({ length: 48 }, (_, i) => ({
  x: ((i * 239 + 91) * (i * 37 + 13)) % WORLD.w,
  y: 660 + (((i * 131 + 19) * (i * 29 + 5)) % 390),
  phase: (i * 29) % 100,
}));

function drawDataPanel(ctx, panel, time) {
  const { x, y, w, h, kind, title, color } = panel;
  const pulse = 0.72 + Math.sin(time / 900 + x) * 0.08;
  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.shadowColor = color;
  ctx.shadowBlur = 20;
  ctx.fillStyle = '#0a1423ed';
  ctx.strokeStyle = `${color}6b`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 11);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.stroke();
  ctx.fillStyle = `${color}19`;
  ctx.fillRect(x + 1, y + 1, w - 2, 27);
  ctx.fillStyle = color;
  ctx.fillRect(x + 14, y + 13, 5, 5);
  ctx.globalAlpha = pulse * 0.8;
  ctx.fillStyle = '#e2eff7';
  ctx.font = '600 8px monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, x + 26, y + 16);
  ctx.globalAlpha = pulse;

  if (kind === 'code') {
    const lengths = [82, 122, 96, 145, 72, 111];
    const colors = ['#58e1d0', '#9cafff', '#e7a5d6', '#8bd5a5'];
    lengths.forEach((length, i) => {
      const lineY = y + 46 + i * 15;
      ctx.fillStyle = '#8291a7';
      ctx.font = '7px monospace';
      ctx.fillText(String(i + 1).padStart(2, '0'), x + 14, lineY);
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = pulse * (i === 3 ? 0.9 : 0.55);
      ctx.fillRect(x + 38 + (i % 3) * 11, lineY - 2, length, 3);
      ctx.fillStyle = '#e1e9f4';
      ctx.globalAlpha = pulse * 0.22;
      ctx.fillRect(x + 47 + (i % 2) * 8, lineY + 4, Math.max(24, length * 0.48), 2);
      ctx.globalAlpha = pulse;
    });
  } else if (kind === 'chart') {
    const left = x + 21;
    const top = y + 47;
    const chartW = w - 42;
    const chartH = h - 69;
    ctx.strokeStyle = '#d7e5ef20';
    ctx.lineWidth = 1;
    for (let row = 0; row < 4; row++) {
      const gridY = top + row * (chartH / 3);
      ctx.beginPath();
      ctx.moveTo(left, gridY);
      ctx.lineTo(left + chartW, gridY);
      ctx.stroke();
    }
    const points = Array.from({ length: 8 }, (_, i) => ({
      x: left + i * (chartW / 7),
      y: top + chartH * (0.72 - i * 0.065 + Math.sin(time / 1100 + i) * 0.035),
    }));
    ctx.beginPath();
    ctx.moveTo(points[0].x, top + chartH);
    points.forEach((point) => ctx.lineTo(point.x, point.y));
    ctx.lineTo(points[points.length - 1].x, top + chartH);
    ctx.closePath();
    const area = ctx.createLinearGradient(0, top, 0, top + chartH);
    area.addColorStop(0, `${color}48`);
    area.addColorStop(1, `${color}00`);
    ctx.fillStyle = area;
    ctx.fill();
    ctx.beginPath();
    points.forEach((point, i) => i ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#e4f2f7';
    ctx.font = '600 10px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('97%', x + w - 15, y + 39);
  } else if (kind === 'network') {
    const rows = [[x + 30, x + 80, x + 130, x + 180], [x + 55, x + 110, x + 165], [x + 30, x + 80, x + 130, x + 180]];
    const rowYs = [y + 60, y + 98, y + 136];
    ctx.strokeStyle = `${color}62`;
    ctx.lineWidth = 1;
    rows[0].forEach((sourceX, i) => {
      rows[1].forEach((targetX, j) => {
        if ((i + j) % 2 === 0) {
          ctx.beginPath();
          ctx.moveTo(sourceX, rowYs[0]);
          ctx.lineTo(targetX, rowYs[1]);
          ctx.lineTo(rows[2][(i + j) % rows[2].length], rowYs[2]);
          ctx.stroke();
        }
      });
    });
    rows.forEach((row, rowIndex) => row.forEach((nodeX, i) => {
      ctx.fillStyle = (i + rowIndex) % 3 === 0 ? '#d9faff' : color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 9;
      ctx.beginPath();
      ctx.arc(nodeX, rowYs[rowIndex], rowIndex === 1 ? 4 : 3, 0, Math.PI * 2);
      ctx.fill();
    }));
    ctx.shadowBlur = 0;
  } else if (kind === 'database') {
    ctx.strokeStyle = `${color}99`;
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      const cylinderY = y + 55 + i * 26;
      ctx.fillStyle = `${color}18`;
      ctx.beginPath();
      ctx.ellipse(x + 57, cylinderY, 29, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 28, cylinderY);
      ctx.lineTo(x + 28, cylinderY + 15);
      ctx.ellipse(x + 57, cylinderY + 15, 29, 9, 0, 0, Math.PI);
      ctx.lineTo(x + 86, cylinderY);
      ctx.stroke();
    }
    ctx.fillStyle = '#dcead4';
    ctx.font = '8px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('SELECT  ·  JOIN  ·  INDEX', x + 105, y + 75);
    ctx.fillStyle = `${color}77`;
    [0, 1, 2, 3].forEach((i) => ctx.fillRect(x + 105, y + 91 + i * 10, 78 + (i % 2) * 26, 3));
  } else {
    ctx.fillStyle = '#a4b4c6';
    ctx.font = '8px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('> npm run build', x + 16, y + 51);
    ctx.fillStyle = color;
    ctx.fillText('✓ compiled successfully', x + 16, y + 72);
    ctx.fillStyle = '#6f849b';
    ctx.fillText('✓ routes generated', x + 16, y + 93);
    ctx.fillStyle = `${color}7a`;
    ctx.fillRect(x + 16, y + 115, w - 32, 1);
    const scan = x + 16 + ((time / 14) % (w - 36));
    ctx.globalAlpha = pulse * 0.8;
    ctx.fillStyle = color;
    ctx.fillRect(scan, y + 111, 3, 9);
  }
  ctx.restore();
}

function drawWorld(ctx, player, found, time, cameraX) {
  const { w, h, ground } = WORLD;
  ctx.clearRect(0, 0, w, h);

  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#07111f');
  sky.addColorStop(0.52, '#0b1b2b');
  sky.addColorStop(0.82, '#102234');
  sky.addColorStop(1, '#101a2b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const cyanGlow = ctx.createRadialGradient(1180, 490, 30, 1180, 490, 760);
  cyanGlow.addColorStop(0, '#24bfa920');
  cyanGlow.addColorStop(1, '#24bfa900');
  ctx.fillStyle = cyanGlow;
  ctx.fillRect(0, 0, w, ground);
  const violetGlow = ctx.createRadialGradient(2140, 370, 20, 2140, 370, 600);
  violetGlow.addColorStop(0, '#8b73ef20');
  violetGlow.addColorStop(1, '#8b73ef00');
  ctx.fillStyle = violetGlow;
  ctx.fillRect(0, 0, w, ground);

  ctx.save();
  ctx.strokeStyle = '#82c8e20c';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 80) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, ground);
  }
  for (let y = 40; y < ground; y += 80) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = '#69d9d21f';
  ctx.lineWidth = 1;
  dataNodes.forEach((node, i) => {
    const next = dataNodes[i + 1];
    if (next) {
      ctx.beginPath();
      ctx.moveTo(node.x, node.y);
      ctx.lineTo(next.x, next.y);
      ctx.stroke();
    }
    if (i % 3 === 0 && dataNodes[i + 4]) {
      ctx.beginPath();
      ctx.moveTo(node.x, node.y);
      ctx.lineTo(dataNodes[i + 4].x, dataNodes[i + 4].y);
      ctx.stroke();
    }
  });
  dataNodes.forEach((node, i) => {
    const glow = 0.42 + (Math.sin(time / 520 + i) + 1) * 0.2;
    ctx.globalAlpha = glow;
    ctx.fillStyle = i % 4 === 0 ? '#a99bff' : '#58e1d0';
    ctx.beginPath();
    ctx.arc(node.x, node.y, i % 5 === 0 ? 2.5 : 1.4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  for (const star of stars) {
    const twinkle = 0.22 + (Math.sin(time / 650 + star.phase) + 1) * 0.2;
    ctx.globalAlpha = twinkle;
    ctx.fillStyle = star.phase % 3 === 0 ? '#a99bff' : '#9fe8e3';
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  dataPanels.forEach((panel) => drawDataPanel(ctx, panel, time));

  for (let i = 0; i < 22; i++) {
    const x = 24 + i * 139 - (cameraX * 0.08 % 139);
    const rackHeight = 72 + (i * 47 % 88);
    const rackY = ground - rackHeight;
    ctx.fillStyle = i % 2 ? '#0c1a2c' : '#102035';
    ctx.strokeStyle = '#62c7d52b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x, rackY, 58, rackHeight, 5);
    ctx.fill();
    ctx.stroke();
    for (let row = 0; row < 4; row++) {
      const slotY = rackY + 11 + row * 17;
      ctx.fillStyle = '#162b3c';
      ctx.fillRect(x + 8, slotY, 42, 10);
      ctx.fillStyle = row % 2 ? '#58e1d0aa' : '#a99bff99';
      ctx.fillRect(x + 12, slotY + 3, 3, 3);
      ctx.fillStyle = '#92b8c945';
      ctx.fillRect(x + 20, slotY + 4, 20 + (i + row) % 15, 2);
    }
  }

  const scanY = 180 + ((time / 36) % 470);
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = '#58e1d0';
  ctx.fillRect(0, scanY, w, 1);
  ctx.restore();

  const floor = ctx.createLinearGradient(0, ground, 0, h);
  floor.addColorStop(0, '#183a43');
  floor.addColorStop(0.12, '#102c39');
  floor.addColorStop(1, '#091827');
  ctx.fillStyle = floor;
  ctx.fillRect(0, ground, w, h - ground);
  ctx.fillStyle = '#58e1d076';
  ctx.fillRect(0, ground, w, 2);
  ctx.save();
  ctx.strokeStyle = '#74d9df10';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 80) {
    ctx.moveTo(x, ground);
    ctx.lineTo(x, h);
  }
  for (let y = ground + 48; y < h; y += 48) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.setLineDash([3, 15]);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#69ddcca8';
  ctx.beginPath();
  ctx.moveTo(55, 945);
  ctx.bezierCurveTo(340, 900, 380, 870, 520, 890);
  ctx.bezierCurveTo(760, 920, 780, 760, 1030, 820);
  ctx.bezierCurveTo(1290, 900, 1380, 910, 1530, 850);
  ctx.bezierCurveTo(1760, 760, 1870, 740, 2050, 840);
  ctx.bezierCurveTo(2260, 950, 2400, 920, 2630, 830);
  ctx.bezierCurveTo(2750, 790, 2820, 900, 2920, 845);
  ctx.stroke();
  ctx.restore();

  for (const fly of fireflies) {
    const drift = Math.sin(time / 1100 + fly.phase) * 18;
    const flicker = 0.28 + (Math.sin(time / 340 + fly.phase) + 1) * 0.34;
    ctx.save();
    ctx.globalAlpha = flicker;
    ctx.fillStyle = fly.phase % 2 ? '#a99bff' : '#58e1d0';
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(fly.x, fly.y + drift, fly.phase % 5 === 0 ? 2.5 : 1.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  stations.forEach((station) => {
    const collected = found.includes(station.id);
    const pulse = 0.5 + (Math.sin(time / 420 + station.id * 2) + 1) * 0.22;
    ctx.save();
    ctx.translate(station.x, station.y + Math.sin(time / 580 + station.id) * 7);
    ctx.globalAlpha = collected ? 0.12 : pulse * 0.22;
    ctx.fillStyle = station.color;
    ctx.shadowColor = station.color;
    ctx.shadowBlur = collected ? 12 : 48;
    ctx.beginPath();
    ctx.ellipse(0, 22, collected ? 42 : 55 + pulse * 7, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    ctx.strokeStyle = collected ? '#d5deca88' : `${station.color}dd`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -26, 43, Math.PI, 0);
    ctx.lineTo(43, 20);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = `${station.color}65`;
    ctx.beginPath();
    ctx.arc(0, -26, 35, Math.PI, 0);
    ctx.lineTo(35, 18);
    ctx.stroke();
    ctx.fillStyle = collected ? '#67736d' : `${station.color}b0`;
    ctx.fillRect(-48, 14, 11, 12);
    ctx.fillRect(37, 14, 11, 12);
    const portal = ctx.createLinearGradient(0, -70, 0, 12);
    portal.addColorStop(0, `${station.color}00`);
    portal.addColorStop(0.7, `${station.color}18`);
    portal.addColorStop(1, `${station.color}36`);
    ctx.fillStyle = portal;
    ctx.beginPath();
    ctx.moveTo(-34, 12);
    ctx.lineTo(-34, -26);
    ctx.arc(0, -26, 34, Math.PI, 0);
    ctx.lineTo(34, 12);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = collected ? 0.18 : 0.65 + pulse * 0.25;
    ctx.strokeStyle = station.color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 20, 35 + pulse * 4, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = collected ? '#67736d' : station.color;
    ctx.beginPath();
    ctx.arc(0, -24, 23, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff5e5dd';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = collected ? '#e5eee0' : '#202a36';
    ctx.font = '18px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(collected ? '✓' : station.icon, 0, -23);
    for (let mote = 0; mote < 3; mote++) {
      const angle = time / 1050 + station.id + mote * (Math.PI * 2 / 3);
      ctx.globalAlpha = collected ? 0.12 : 0.38 + pulse * 0.35;
      ctx.fillStyle = station.color;
      ctx.beginPath();
      ctx.arc(Math.cos(angle) * 55, -26 + Math.sin(angle) * 48, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const label = collected ? 'DISCOVERED' : station.label;
    ctx.font = '600 10px monospace';
    const labelWidth = Math.max(94, ctx.measureText(label).width + 26);
    ctx.fillStyle = '#111a2bd9';
    ctx.beginPath();
    ctx.roundRect(-labelWidth / 2, 45, labelWidth, 25, 12);
    ctx.fill();
    ctx.strokeStyle = `${station.color}88`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#f7f1e6';
    ctx.fillText(label, 0, 57);
    ctx.restore();
  });

  const unlocked = found.length === stations.length;
  ctx.save();
  ctx.translate(EXIT_X, 810);
  ctx.globalAlpha = unlocked ? 0.58 + Math.sin(time / 240) * 0.18 : 0.16;
  ctx.fillStyle = unlocked ? '#8df3cf' : '#a6b0bd';
  ctx.shadowColor = ctx.fillStyle;
  ctx.shadowBlur = unlocked ? 35 : 8;
  ctx.beginPath();
  ctx.ellipse(0, 4, 58, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = unlocked ? 24 : 0;
  ctx.strokeStyle = unlocked ? '#bbf6df' : '#8c98a2';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(0, -30, 30, 53, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#f3eddf';
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(unlocked ? 'QUEST COMPLETE' : `${found.length}/${stations.length} MEMORIES`, 0, 47);
  ctx.restore();

  const walking = player.moving ? Math.sin(time / 72) : Math.sin(time / 340);
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.fillStyle = '#11192599';
  ctx.beginPath();
  ctx.ellipse(0, 28, 22, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.22 + Math.sin(time / 360) * 0.05;
  ctx.fillStyle = '#ffd69a';
  ctx.beginPath();
  ctx.arc(0, 1, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#f2b68f';
  ctx.beginPath();
  ctx.roundRect(-13, -7, 26, 33, 9);
  ctx.fill();
  ctx.fillStyle = '#e87868';
  ctx.beginPath();
  ctx.roundRect(-13, -13, 26, 15, 6);
  ctx.fill();
  ctx.fillStyle = '#e9d8bd';
  ctx.beginPath();
  ctx.roundRect(-13, -2, 26, 5, 2);
  ctx.fill();
  ctx.fillStyle = '#dfaa87';
  ctx.beginPath();
  ctx.arc(0, -19, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#293247';
  ctx.beginPath();
  ctx.arc(0, -21, 10, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(player.facing < 0 ? -11 : 1, -21, 10, 5);
  ctx.fillStyle = '#292c38';
  ctx.beginPath();
  ctx.arc(player.facing < 0 ? -4 : 4, -18, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#18232e';
  ctx.fillRect(-8, 25 + walking * 3, 6, 9);
  ctx.fillRect(3, 25 - walking * 3, 6, 9);
  ctx.restore();
}

export default function Home() {
  const canvasRef = useRef(null);
  const playerRef = useRef({ x: 100, y: 900, facing: 1, moving: false });
  const keysRef = useRef(new Set());
  const foundRef = useRef([]);
  const activeRef = useRef(null);
  const nearbyRef = useRef(null);
  const [found, setFound] = useState([]);
  const [active, setActive] = useState(null);
  const [nearby, setNearby] = useState(null);
  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);

  const updateNearby = useCallback((station) => {
    if (nearbyRef.current?.id === station?.id) return;
    nearbyRef.current = station;
    setNearby(station);
  }, []);

  const openStation = useCallback((station) => {
    activeRef.current = station;
    setActive(station);
    setStarted(true);
  }, []);

  const collectStation = useCallback((station) => {
    if (foundRef.current.includes(station.id)) return;
    const nextFound = [...foundRef.current, station.id];
    foundRef.current = nextFound;
    setFound(nextFound);
    openStation(station);
  }, [openStation]);

  const moveBy = useCallback((dx, dy) => {
    setStarted(true);
    const player = playerRef.current;
    player.x = Math.max(34, Math.min(WORLD.w - 85, player.x + dx));
    player.y = Math.max(800, Math.min(1120, player.y + dy));
    if (dx) player.facing = Math.sign(dx);
    const near = stations.find((station) => Math.hypot(station.x - player.x, station.y - player.y) < 54);
    if (near) {
      collectStation(near);
      updateNearby(near);
    } else {
      updateNearby(null);
    }
    if (player.x > EXIT_X - 35 && foundRef.current.length === stations.length) setWon(true);
  }, [collectStation, updateNearby]);

  useEffect(() => {
    const down = (event) => {
      const key = event.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
      if (key === 'escape') {
        activeRef.current = null;
        setActive(null);
        setWon(false);
      }
      if (key === 'e' && !activeRef.current && !won && nearbyRef.current && foundRef.current.includes(nearbyRef.current.id)) {
        event.preventDefault();
        openStation(nearbyRef.current);
      }
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) keysRef.current.add(key);
    };
    const up = (event) => keysRef.current.delete(event.key.toLowerCase());
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);

    let frame;
    let last = 0;
    const tick = (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.round(rect.width * dpr);
        const height = Math.round(rect.height * dpr);
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        const scale = rect.height / WORLD.viewHeight;
        const viewWidth = rect.width / scale;
        const player = playerRef.current;
        let cameraX = Math.max(0, Math.min(WORLD.w - viewWidth, player.x - viewWidth / 2));
        const viewHeight = rect.height / scale;
        const followRatio = rect.height < 700 ? 0.52 : 0.64;
        const cameraY = Math.max(0, Math.min(WORLD.h - viewHeight, player.y - viewHeight * followRatio));
        if (WORLD.w < viewWidth) cameraX = (WORLD.w - viewWidth) / 2;

        const dt = Math.min((time - last) / 16.67 || 1, 2);
        last = time;
        const keys = keysRef.current;
        let dx = 0;
        let dy = 0;
        if (!activeRef.current && !won) {
          if (keys.has('arrowleft') || keys.has('a')) dx -= 1;
          if (keys.has('arrowright') || keys.has('d')) dx += 1;
          if (keys.has('arrowup') || keys.has('w')) dy -= 1;
          if (keys.has('arrowdown') || keys.has('s')) dy += 1;
        }
        player.moving = Boolean(dx || dy);
        if (player.moving) {
          const length = Math.hypot(dx, dy);
          moveBy((dx / length) * 4.2 * dt, (dy / length) * 4.2 * dt);
          cameraX = Math.max(0, Math.min(WORLD.w - viewWidth, player.x - viewWidth / 2));
        }
        ctx.setTransform(dpr * scale, 0, 0, dpr * scale, -cameraX * dpr * scale, -cameraY * dpr * scale);
        drawWorld(ctx, player, foundRef.current, time, cameraX);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [moveBy, openStation, won]);

  const closeCard = () => {
    activeRef.current = null;
    setActive(null);
  };
  const nudge = (key) => {
    const deltas = { ArrowUp: [0, -65], ArrowDown: [0, 65], ArrowLeft: [-65, 0], ArrowRight: [65, 0] };
    const [dx, dy] = deltas[key];
    moveBy(dx, dy);
  };
  const openById = (id) => {
    const station = stations.find((item) => item.id === id);
    if (station) openStation(station);
  };

  return <main className="game-screen">
    <canvas className="world-canvas" ref={canvasRef} aria-label="Full-screen portfolio game world. Use arrow keys or WASD to explore and collect portfolio sections." />
    <div className="scene-vignette" aria-hidden="true" />
    <header className="game-topbar">
      <a className="game-brand" href="#" aria-label="Tasfia Tahsin Annita portfolio home">TA<span>✳</span></a>
      <div className="world-label"><span className="online-dot" /> PORTFOLIO QUEST <i>·</i> WORLD 01</div>
      <nav className="game-nav" aria-label="Portfolio sections">
        {stations.map((station) => <button key={station.id} onClick={() => openById(station.id)}>{station.label}</button>)}
        <a href={`tel:${PHONE}`} aria-label={`Call Tasfia at ${PHONE_DISPLAY}`}>CALL <span>↗</span></a>
      </nav>
    </header>

      {!started && <section className="hero-overlay" aria-label="Introduction">
        <span className="eyebrow">CSE GRADUATE · SOFTWARE · DATA SCIENCE · APPLIED AI</span>
        <h1>Tasfia Tahsin<br/><em>Annita.</em></h1>
        <p>I am a Computer Science and Engineering graduate with a strong background in data science, machine learning, and applied artificial intelligence.</p>
        <button className="hero-cta" onClick={() => setStarted(true)}>ENTER THE WORLD <span>↗</span></button>
        <span className="hero-keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> OR ARROW KEYS</span>
    </section>}

    <div className="quest-hud" aria-live="polite">
      <div className="quest-label"><span>YOUR QUEST</span><strong>Discover my portfolio</strong></div>
      <div className="memory-progress">
        <span className="progress-count">{String(found.length).padStart(2, '0')} <i>/ {String(stations.length).padStart(2, '0')}</i></span>
        <div className="progress-track"><span style={{ width: `${(found.length / stations.length) * 100}%` }} /></div>
      </div>
      <div className="memory-dots" aria-label={`${found.length} of ${stations.length} portfolio sections found`}>
        {stations.map((station) => <span key={station.id} className={found.includes(station.id) ? 'is-found' : ''} style={{ '--memory-color': station.color }} />)}
      </div>
    </div>

    {started && !active && !won && !nearby && <div className="explore-hint"><span className="hint-spark">✳</span> Find a glowing memory to reveal a portfolio section</div>}

    {nearby && found.includes(nearby.id) && !active && !won && <div className="reopen-prompt" role="status">
      <span>{nearby.label} · DISCOVERED</span>
      <button onClick={() => openStation(nearby)}><kbd>E</kbd><span className="mobile-reopen-label">TAP</span> REOPEN SECTION <b>↗</b></button>
    </div>}

    {active && <div className="project-card" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <button className="close-card" onClick={closeCard} aria-label="Close portfolio card">×</button>
      <span className="eyebrow">PORTFOLIO UNLOCKED · 0{active.id + 1}</span>
      <h2 id="project-title">{active.title}</h2>
      <span className="card-category">{active.category} <i>·</i> {active.year}</span>
      {active.text && <p>{active.text}</p>}
      {active.sections && <div className="card-sections">
        {active.sections.map((section) => <section className="card-section" key={section.heading}>
          <h3>{section.heading}</h3>
          {section.meta && <small className="card-section-meta">{section.meta}</small>}
          {section.bullets && <ul className="card-highlights">
            {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>}
        </section>)}
      </div>}
      {active.records && <ul className="card-records">
        {active.records.map((record) => <li key={record.title}>
          {record.href
            ? <a href={record.href} target="_blank" rel="noreferrer">{record.title}<span> ↗</span></a>
            : <span className="publication-title">{record.title}</span>}
          {record.details && <div className="card-record-details">
            {record.details.map((detail) => <small key={detail}>{detail}</small>)}
          </div>}
          {record.abstract && <p className="card-record-abstract">{record.abstract}</p>}
          {record.bullets && <ul className="card-record-bullets">
            {record.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>}
        </li>)}
      </ul>}
      {active.links
        ? <div className="card-links">
          {active.links.map((link) => <a key={link.href} href={link.href} target={link.href.startsWith('https://') ? '_blank' : undefined} rel={link.href.startsWith('https://') ? 'noreferrer' : undefined}>{link.label} <span>↗</span></a>)}
          {active.id !== 6 && <a href={`tel:${PHONE}`}>CALL {PHONE_DISPLAY} <span>↗</span></a>}
        </div>
        : <div className="card-links">
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Tell me about ${active.title}`)}`}>CONTACT TASFIA <span>↗</span></a>
          <a href={`tel:${PHONE}`}>CALL {PHONE_DISPLAY} <span>↗</span></a>
        </div>}
      <span className="card-glint" aria-hidden="true" />
    </div>}

    {won && <div className="project-card win-card" role="dialog" aria-modal="true" aria-labelledby="quest-complete">
      <span className="eyebrow">QUEST COMPLETE</span>
      <h2 id="quest-complete">You found<br/><em>every discovery.</em></h2>
      <p>Thanks for exploring my work. For research or software opportunities, I’d love to hear from you.</p>
      <a href={`mailto:${EMAIL}`}>EMAIL TASFIA <span>↗</span></a>
      <button className="close-card" onClick={() => setWon(false)} aria-label="Close completion card">×</button>
    </div>}

    <div className="mobile-pad" aria-label="Movement controls">
      <button onClick={() => nudge('ArrowUp')} aria-label="Move up">↑</button>
      <div><button onClick={() => nudge('ArrowLeft')} aria-label="Move left">←</button><button onClick={() => nudge('ArrowDown')} aria-label="Move down">↓</button><button onClick={() => nudge('ArrowRight')} aria-label="Move right">→</button></div>
    </div>

    <footer className="game-footer">
      <span>SOFTWARE SOLUTIONS · RESEARCH · APPLIED AI</span>
      <span className="footer-center"><i /> DHAKA, BANGLADESH</span>
      <span>© TASFIA TAHSIN ANNITA 2026</span>
    </footer>
  </main>;
}
