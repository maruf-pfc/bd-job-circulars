/**
 * Government Job Circulars Database
 *
 * DATA ENTRY & MAINTENANCE GUIDE
 * ──────────────────────────────
 * • FILE 1 OF 2 FOR REGULAR DATA ENTRY.
 * • Add new circulars at the TOP of the array so newest appear first.
 * • `id`: Unique number for each job (1, 2, 3...).
 * • `slug`: URL slug (e.g. 'assistant-commissioner-bpsc-dhaka').
 *    This slug dynamically generates the details page: /jobs/[slug]
 * • `category`: Must be 'government'.
 * • `officialNoticeLink`: URL of the official notice webpage or portal (displayed in interactive iframe).
 * • `applicationDeadline`: Date in 'DD-MM-YYYY' format (e.g. '31-12-2026'). The site dynamically marks expired circulars as closed.
 *
 * TEMPLATE FOR NEW CIRCULAR:
 * {
 *   id: 1,
 *   slug: 'post-title-organization-location',
 *   title: 'Official Job Post Title',
 *   organization: 'Ministry or Agency Name',
 *   category: 'government',
 *   employmentType: 'full-time', // 'full-time' | 'part-time' | 'contractual' | 'internship'
 *   location: 'Dhaka, Bangladesh',
 *   vacancies: 50,
 *   salary: 'Grade 9 (BDT 22,000–53,060/month)',
 *   education: "Bachelor's degree or equivalent",
 *   experience: 'Fresh graduates eligible',
 *   ageLimit: '21–30 years',
 *   applicationStartDate: '01-11-2026',
 *   applicationDeadline: '30-11-2026',
 *   publishedAt: '24-10-2026',
 *   description: 'Full official description and overview...',
 *   responsibilities: ['Task 1', 'Task 2'],
 *   requirements: ['Qualification 1', 'Qualification 2'],
 *   applicationInstructions: 'How to apply step by step...',
 *   applicationLink: 'https://bpsc.teletalk.com.bd',
 *   officialNoticeLink: 'https://bpsc.teletalk.com.bd/circular',
 *   featured: true,
 *   status: 'open'
 * }
 */

import type { Job } from '$lib/types/job.js';

export const governmentJobs: Job[] = [
    {
        id: 1,
        slug: 'taxes-zone-6-dhaka-job-circular-2026',
        title: 'Taxes Zone-6, Dhaka Job Circular 2026',
        organization: 'Office of the Commissioner of Taxes, Taxes Zone-6, Dhaka',
        category: 'government',
        employmentType: 'full-time',
        location: 'Dhaka, Bangladesh',
        vacancies: 41,
        applicationStartDate: '25-10-2026',
        applicationDeadline: '14-11-2026',
        publishedAt: '18-10-2026',
        description: `The Office of the Commissioner of Taxes, Taxes Zone-6, Dhaka, has published a government recruitment circular for 41 vacancies across seven categories.

Available positions:
1. Computer Operator – 1 vacancy
2. Head Assistant – 8 vacancies
3. Stenographer Cum-Computer Operator – 2 vacancies
4. Stenotypist-Cum-Computer Operator – 9 vacancies
5. Office Assistant-Cum-Computer Typist – 10 vacancies
6. Driver – 2 vacancies
7. Office Sohayok (Office Support Staff) – 9 vacancies

Interested and eligible candidates must submit their applications online through the official TAX6 Teletalk application portal within the specified application period. Candidates should review the official circular for post-specific educational qualifications, experience, age limits, salary grades, and other eligibility requirements.`,
        responsibilities: [
            'Perform duties associated with the selected position as specified in the official recruitment circular.',
            'Follow the applicable government service rules and departmental instructions.'
        ],
        requirements: [
            'Meet the educational qualifications specified for the selected post in the official circular.',
            'Meet the age and other eligibility criteria specified in the official notice.',
            'Provide accurate information and required documents when completing the online application.',
            'Review any post-specific experience, technical skills, or practical examination requirements before applying.'
        ],
        applicationInstructions: 'Visit the official TAX6 Teletalk application portal at https://tax6.teletalk.com.bd. Select the appropriate post, complete the online application form, upload the required photograph and signature, review the application, and submit it. Pay the application fee following the instructions in the official circular. Keep the Applicant’s Copy and payment confirmation for future reference.',
        applicationLink: 'https://tax6.teletalk.com.bd',
        officialNoticeLink: 'https://tax6.teletalk.com.bd/docs/TAX620261018.pdf',
        featured: false,
        status: 'open'
    },
    {
        id: 2,
        slug: 'taxes-zone-24-dhaka-job-circular-2026',
        title: 'Taxes Zone-24, Dhaka Job Circular 2026',
        organization: 'Office of the Commissioner of Taxes, Taxes Zone-24, Dhaka',
        category: 'government',
        employmentType: 'full-time',
        location: 'Dhaka, Bangladesh',
        vacancies: 62,
        salary: 'Grade 13–20 (BDT 8,250–26,590/month, depending on position)',
        education: 'Educational qualifications vary by position, ranging from SSC to a university degree.',
        experience: 'Fresh candidates may apply if they meet the respective post requirements.',
        ageLimit: 'As specified in the official recruitment circular.',
        applicationStartDate: '01-12-2026',
        applicationDeadline: '21-12-2026',
        publishedAt: '18-10-2026',
    
        description: `The Office of the Commissioner of Taxes, Taxes Zone-24, Dhaka, under the Internal Resources Division, Ministry of Finance, has published a government recruitment circular for 62 vacancies across six different categories.
    
    Available positions:
    
    1. Personal Assistant (ব্যক্তিগত সহকারী) – 2 vacancies
       Grade 13 – BDT 11,000–26,590
    
    2. Head Assistant (প্রধান সহকারী) – 10 vacancies
       Grade 13 – BDT 11,000–26,590
    
    3. Upper Division Assistant (উচ্চমান সহকারী) – 16 vacancies
       Grade 14 – BDT 10,200–24,680
    
    4. Stenotypist-Cum-Computer Operator (সাঁট-মুদ্রাক্ষরিক কাম-কম্পিউটার অপারেটর) – 10 vacancies
       Grade 14 – BDT 10,200–24,680
    
    5. Office Assistant-Cum-Computer Typist (অফিস সহকারী কাম-কম্পিউটার মুদ্রাক্ষরিক) – 14 vacancies
       Grade 16 – BDT 9,300–22,490
    
    6. Office Sohayok (অফিস সহায়ক) – 10 vacancies
       Grade 20 – BDT 8,250–20,010
    
    Eligible candidates can apply online through the official TAX24 Teletalk application portal.
    
    The online application process will begin on 1 December 2026 at 09:00 AM and end on 21 December 2026 at 04:00 PM.
    
    Candidates should carefully review the official recruitment notice for detailed educational qualifications, typing and shorthand requirements, age limits, application fees, and other eligibility conditions before applying.`,
    
        responsibilities: [
            'Perform duties and responsibilities associated with the selected position.',
            'Follow applicable government service rules and departmental instructions.',
            'Maintain official records, documents, and administrative activities as required.',
            'Carry out additional duties assigned by the respective departmental authorities.'
        ],
    
        requirements: [
            'Meet the educational qualifications specified for the selected position in the official circular.',
            'Candidates for Personal Assistant, Head Assistant, and Upper Division Assistant positions must meet the specified university degree requirements.',
            'Candidates for Stenotypist-Cum-Computer Operator must meet the prescribed shorthand and computer typing speed requirements.',
            'Candidates for Office Assistant-Cum-Computer Typist must meet the specified educational and computer typing requirements.',
            'Candidates for Office Sohayok must possess the required SSC or equivalent qualification.',
            'Meet the applicable age limit and other eligibility conditions.',
            'Provide accurate information and required documents during the online application process.'
        ],
    
        applicationInstructions: 'Visit the official TAX24 Teletalk application portal at https://tax24.teletalk.com.bd. Select your desired position, complete the online application form, upload the required photograph and signature, carefully review the information, and submit the application. Pay the application fee according to the instructions provided in the official recruitment circular. Download and preserve the Applicant’s Copy and payment confirmation for future reference. Online applications will be accepted from 01-12-2026 at 09:00 AM until 21-12-2026 at 04:00 PM.',
    
        applicationLink: 'https://tax24.teletalk.com.bd',
        officialNoticeLink: 'https://tax24.teletalk.com.bd/tax24_2026/docs/TAX241125.pdf',
    
        featured: false,
        status: 'open'
    },
    {
        id: 3,
        slug: 'dhaka-south-city-corporation-job-circular-2026',
        title: 'Dhaka South City Corporation Job Circular 2026',
        organization: 'Dhaka South City Corporation (DSCC)',
        category: 'government',
        employmentType: 'full-time',
        location: 'Dhaka, Bangladesh',
        vacancies: 6,
        salary: 'Grade 16 (BDT 9,300–22,490/month)',
        education: 'HSC or equivalent with at least second division or equivalent GPA.',
        experience: 'Not specified.',
        ageLimit: '18–32 years',
        applicationStartDate: '24-11-2026',
        applicationDeadline: '15-12-2026',
        publishedAt: '18-11-2026',
        description: `Dhaka South City Corporation (DSCC) has published a recruitment circular for 6 vacancies in the Registration Assistant (Birth-Death Registration) position.
    
    Position: Registration Assistant (Birth-Death Registration)
    Vacancies: 6
    Grade: 16
    Salary: BDT 9,300–22,490.
    
    Candidates must have HSC or equivalent qualifications with at least second division or equivalent GPA. Required typing speed is 20 words per minute in both Bangla and English.
    
    Applications will be accepted online through the official DSCC Teletalk portal.`,
        responsibilities: [],
        requirements: [
            'HSC or equivalent with at least second division or equivalent GPA.',
            'Bangla typing speed: 20 words per minute.',
            'English typing speed: 20 words per minute.',
            'Computer operating skills.',
            'Age: 18–32 years.'
        ],
        applicationInstructions: 'Apply online through https://dscc.teletalk.com.bd. Applications start on 24-11-2026 at 10:00 AM and close on 15-12-2026 at 04:00 PM.',
        applicationLink: 'https://dscc.teletalk.com.bd',
        officialNoticeLink: 'https://dscc.teletalk.com.bd/dscc_2024_2026/docs/DSCC20261118.pdf',
        featured: false,
        status: 'open'
    },
];
