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
    {
    id: 4,
    slug: 'department-of-agricultural-marketing-job-circular-2026',
    title: 'Department of Agricultural Marketing (DAM) Job Circular 2026',
    organization: 'Department of Agricultural Marketing (DAM), Ministry of Agriculture',
    category: 'government',
    employmentType: 'full-time',
    location: 'Dhaka, Bangladesh',
    vacancies: 97,
    salary: 'Grade 12–20 (BDT 20,000–58,700/month under National Pay Scale 2026)',
    education: "Educational qualifications vary by position, ranging from JSC/Class 8 and SSC to HSC, a 4-year Diploma in Agriculture, or a Bachelor's degree.",
    experience: 'Fresh candidates may apply for most positions; valid heavy driving license and heavy vehicle driving proficiency required for Heavy Vehicle Driver.',
    ageLimit: '18–32 years as of 01-11-2026 (18–35 years for Heavy Vehicle Driver)',
    applicationStartDate: '16-11-2026',
    applicationDeadline: '10-12-2026',
    publishedAt: '09-11-2026',
    description: `The Department of Agricultural Marketing (DAM), under the Ministry of Agriculture, has published a government recruitment circular for 97 vacancies across eight positions under Grades 12 to 20.

Available positions:

1. Field and Market Inspector (মাঠ ও বাজার পরিদর্শক) – 5 vacancies
   Grade 12 – BDT 24,300–58,700

2. Steno-Typist-Cum-Computer Operator (সাঁটলিপিকার-কাম-কম্পিউটার অপারেটর) – 9 vacancies
   Grade 13 – BDT 24,000–58,000

3. Computer Operator (কম্পিউটার অপারেটর) – 1 vacancy
   Grade 13 – BDT 24,000–58,000

4. Accountant (হিসাব রক্ষক) – 3 vacancies
   Grade 14 – BDT 23,500–56,800

5. Heavy Vehicle Driver (গাড়ী চালক (ভারী)) – 1 vacancy
   Grade 15 – BDT 22,800–55,200

6. Office Assistant-Cum-Computer Typist (অফিস সহকারী-কাম-কম্পিউটার মুদ্রাক্ষরিক) – 39 vacancies
   Grade 16 – BDT 21,900–52,900

7. Cashier (ক্যাশিয়ার) – 1 vacancy
   Grade 16 – BDT 21,900–52,900

8. Office Sahayak (অফিস সহায়ক) – 38 vacancies
   Grade 20 – BDT 20,000–48,400

Eligible Bangladeshi citizens can apply online through the official DAM Teletalk application portal from 16-11-2026 at 10:00 AM until 10-12-2026 at 04:00 PM. Candidates must pay the application fee via SMS from a Teletalk pre-paid mobile number within 72 hours of submitting the online application.`,
    responsibilities: [
        'Perform duties and responsibilities associated with the selected position as specified by the Department of Agricultural Marketing.',
        'Follow applicable government service rules, departmental instructions, and official directives.',
        'Maintain accurate records, reports, typing/shorthand work, accounting/cash handling, vehicle operation, or general office support according to the assigned role.',
        'Carry out additional official duties assigned by the competent authority.'
    ],
    requirements: [
        'Must be a genuine citizen of Bangladesh and meet the age limit of 18–32 years (or 18–35 years for Heavy Vehicle Driver) as of 01-11-2026.',
        'Meet the post-specific educational qualifications (JSC/Class 8, SSC, HSC, 4-year Diploma in Agriculture, or Bachelor’s degree in relevant disciplines).',
        'Meet required shorthand/typing speeds, computer operating skills, computer aptitude test requirements, or valid heavy driving license requirements depending on the post.',
        'Provide accurate information and present original certificates, NID/birth certificate, citizenship/character certificates, quota documents (if applicable), and an NOC (for government/semi-government/autonomous employees) during the viva.'
    ],
    applicationInstructions: 'Visit https://dam.teletalk.com.bd between 16-11-2026 (10:00 AM) and 10-12-2026 (04:00 PM). Complete the online application form, upload a recent color photograph (300x300 px, max 100KB) and signature (300x80 px, max 60KB), verify all details, and submit to get a User ID and Applicant’s Copy. Within 72 hours of submission, pay the non-refundable fee via two SMS to 16222 from a Teletalk pre-paid number: BDT 168 for Post 1 (Grade 12), BDT 112 for Posts 2–7 (Grades 13–16), and BDT 56 for Post 8 (Grade 20) or for underrepresented/PWD/third-gender applicants across all grades. Download and keep the Applicant’s Copy and payment confirmation for future reference.',
    applicationLink: 'https://dam.teletalk.com.bd',
    officialNoticeLink: 'https://dam.teletalk.com.bd/docs/DAM20261109.pdf',
    featured: false,
    status: 'open'
},
    {
    id: 5,
    slug: 'ministry-of-social-welfare-job-circular-2026',
    title: 'Ministry of Social Welfare Job Circular 2026',
    organization: 'Administration-1 Section, Ministry of Social Welfare',
    category: 'government',
    employmentType: 'full-time',
    location: 'Dhaka, Bangladesh',
    vacancies: 33,
    salary: 'Grade 13–20 (BDT 20,000–58,000/month under National Pay Scale 2026)',
    education: "Educational qualifications vary by position, ranging from SSC to HSC or a Bachelor's degree (including Science or Commerce).",
    experience: 'Computer training, word processing/email/fax skills or aptitude tests required for technical/clerical posts; fresh graduates eligible where applicable.',
    ageLimit: '18–32 years as of 01-12-2026 (up to 40 years for departmental candidates of Posts 1 and 4)',
    applicationStartDate: '30-11-2026',
    applicationDeadline: '20-12-2026',
    publishedAt: '23-11-2026',
    description: `The Administration-1 Section of the Ministry of Social Welfare, Bangladesh Secretariat, Dhaka, has published a government recruitment circular for 33 vacancies across seven positions under Grades 13 to 20.

Available positions:

1. Steno-Typist-Cum-Computer Operator (সাঁট-মুদ্রাক্ষরিক কাম কম্পিউটার অপারেটর) – 4 vacancies
   Grade 13 – BDT 24,000–58,000

2. Computer Operator (কম্পিউটার অপারেটর) – 2 vacancies
   Grade 13 – BDT 24,000–58,000

3. Cashier (ক্যাশিয়ার) – 1 vacancy
   Grade 14 – BDT 23,500–56,800

4. Office Assistant-Cum-Computer Typist (অফিস সহকারী কাম-কম্পিউটার মুদ্রাক্ষরিক) – 5 vacancies
   Grade 16 – BDT 21,900–52,900

5. Office Assistant-Cum-Computer Typist (Reserved for Accounts Cell) (অফিস সহকারী কাম-কম্পিউটার মুদ্রাক্ষরিক (হিসাব কোষের জন্য সংরক্ষিত)) – 1 vacancy
   Grade 16 – BDT 21,900–52,900

6. Data Entry/Control Operator (ডাটা এন্ট্রি/কন্ট্রোল অপারেটর) – 1 vacancy
   Grade 16 – BDT 21,900–52,900

7. Office Sahayak (অফিস সহায়ক) – 19 vacancies
   Grade 20 – BDT 20,000–48,400

Eligible Bangladeshi citizens can apply online through the official MSW Teletalk application portal from 30-11-2026 at 10:00 AM until 20-12-2026 at 05:00 PM. Candidates must pay the application fee via SMS from a Teletalk pre-paid mobile number within 72 hours of submitting the online application.`,
    responsibilities: [
        'Perform duties and responsibilities associated with the selected position under the Ministry of Social Welfare.',
        'Follow applicable government service rules, departmental instructions, and recruitment regulations (including Bangladesh Secretariat Non-Cadre Recruitment Rules, 2014 [Amended 2020], Accounts Cell Recruitment Rules, 2018, and Computer Personnel Recruitment Rules, 2019).',
        'Carry out shorthand, computer typing/operation, data entry, cash handling, word processing/email/fax tasks, or office support duties according to the assigned role.',
        'Perform additional official duties assigned by the competent authority.'
    ],
    requirements: [
        'Must be a genuine citizen of Bangladesh and meet the age limit of 18–32 years as of 01-12-2026 (up to 40 years for departmental candidates of Posts 1 and 4).',
        'Meet the post-specific educational qualifications (SSC, HSC, or Bachelor’s degree in relevant disciplines such as Science or Commerce).',
        'Meet required shorthand/typing speeds, computer training/word processing/email/fax proficiency, or Standard Aptitude Test requirements depending on the post.',
        'Provide accurate information and present original certificates, NID/birth certificate, citizenship/character certificates, quota documents (if applicable), and an NOC (for government/semi-government/autonomous employees) during the viva.'
    ],
    applicationInstructions: 'Visit https://msw.teletalk.com.bd between 30-11-2026 (10:00 AM) and 20-12-2026 (05:00 PM). Complete the online application form (selecting the appropriate Departmental Status if applicable), upload a color photograph (300x300 px, max 100KB) and signature (300x80 px, max 60KB), verify all details, and submit to get a User ID and Applicant’s Copy. Within 72 hours of submission, pay the non-refundable fee via two SMS to 16222 from a Teletalk pre-paid number: BDT 112 for Posts 1–6 (Grades 13–16) and BDT 56 for Post 7 (Grade 20) or for underrepresented/PWD/third-gender applicants across all grades. Download and keep the Applicant’s Copy and payment confirmation for future reference.',
    applicationLink: 'https://msw.teletalk.com.bd',
    officialNoticeLink: 'https://msw.teletalk.com.bd/msw2026/docs/msw2026%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A7%8B%E0%A6%97_%E0%A6%AC%E0%A6%BF%E0%A6%9C%E0%A7%8D%E0%A6%9E%E0%A6%AA%E0%A7%8D%E0%A6%A4%E0%A6%BF%20.pdf',
    featured: false,
    status: 'open'
},
    {
    id: 6,
    slug: 'taxes-zone-14-dhaka-job-circular-2026',
    title: 'Taxes Zone-14, Dhaka Job Circular 2026',
    organization: 'Office of the Commissioner of Taxes, Taxes Zone-14, Dhaka',
    category: 'government',
    employmentType: 'full-time',
    location: 'Dhaka, Bangladesh',
    vacancies: 49,
    salary: 'Grade 13–20 (BDT 20,000–58,000/month under Pay and Allowances Order 2026)',
    education: "Educational qualifications vary by position, ranging from SSC to HSC (at least second division or equivalent GPA) or a Bachelor's degree (including Science honours or at least second class/equivalent CGPA).",
    experience: 'Computer word processing, email, and fax operation skills/experience or Standard Aptitude Test required for technical/clerical posts; fresh graduates eligible where applicable.',
    ageLimit: '18–32 years as of 01-11-2026',
    applicationStartDate: '22-11-2026',
    applicationDeadline: '13-12-2026',
    publishedAt: '15-11-2026',
    description: `The Office of the Commissioner of Taxes, Taxes Zone-14, Dhaka, has published a government recruitment circular for 49 temporary vacancies across six categories under Grades 13 to 20, inviting applications from genuine permanent residents of Dhaka district.

Available positions:

1. Computer Operator (কম্পিউটার অপারেটর) – 1 vacancy
   Grade 13 – BDT 24,000–58,000

2. Head Assistant (প্রধান সহকারী) – 8 vacancies
   Grade 13 – BDT 24,000–58,000

3. Upper Division Assistant (উচ্চমান সহকারী) – 5 vacancies
   Grade 14 – BDT 23,500–56,800

4. Steno-Typist-Cum-Computer Operator (সাঁটমুদ্রাক্ষরিক-কাম-কম্পিউটার অপারেটর) – 15 vacancies
   Grade 14 – BDT 23,500–56,800

5. Office Assistant-Cum-Office Computer Typist (অফিস সহকারী-কাম-অফিস কম্পিউটার মুদ্রাক্ষরিক) – 9 vacancies
   Grade 16 – BDT 21,900–52,900

6. Office Sahayak (অফিস সহায়ক) – 11 vacancies
   Grade 20 – BDT 20,000–48,400

Eligible permanent residents of Dhaka district can apply online through the official TAX14 Teletalk application portal from 22-11-2026 at 10:00 AM until 13-12-2026 at 05:00 PM. Candidates must pay the application fee via SMS from a Teletalk pre-paid mobile number within 72 hours of receiving their User ID.`,
    responsibilities: [
        'Perform duties and responsibilities associated with the selected position under Taxes Zone-14, Dhaka.',
        'Follow applicable government service rules, departmental instructions, and recruitment regulations (including Tax Department 10th to 20th Grade Recruitment Rules, 2025, and Ministry of Public Administration rules where applicable).',
        'Carry out computer operation, shorthand/typing, word processing, email/fax handling, administrative/assistant tasks, or office support duties according to the assigned role.',
        'Perform additional official duties assigned by the competent authority.'
    ],
    requirements: [
        'Must be a citizen of Bangladesh and a genuine permanent resident of Dhaka district (not married or pledged to marry a non-citizen, and not convicted by a criminal court), meeting the age limit of 18–32 years as of 01-11-2026.',
        'Meet the post-specific educational qualifications (SSC, HSC with at least second division/equivalent GPA, or Bachelor’s degree/Science honours with required class/CGPA) and apply for only one post.',
        'Meet required shorthand/typing speeds, word processing/email/fax experience, or Standard Aptitude Test requirements depending on the post, and pass written, practical (where applicable), and viva examinations.',
        'Present original certificates, NID/birth certificate, district residency/citizenship certificate, character certificate, quota documents (if applicable), Applicant’s Copy, admit card color print, and an NOC (for government/semi-government/autonomous employees, plus civil surgeon fitness and police verification upon final selection) during the viva.'
    ],
    applicationInstructions: 'Visit https://tax14.teletalk.com.bd between 22-11-2026 (10:00 AM) and 13-12-2026 (05:00 PM) to apply for a single post. Complete the online application form (selecting Departmental Candidate if applicable for tax department employees), upload a color photograph (300x300 px, max 100KB) and signature (300x80 px, max 60KB), verify all details, and submit to get a User ID and Applicant’s Copy. Within 72 hours of submission, pay the non-refundable fee via two SMS to 16222 from a Teletalk pre-paid number: BDT 112 for Posts 1–5 (Grades 13–16) and BDT 56 for Post 6 (Grade 20) or for underrepresented/PWD/third-gender applicants across all posts. Download and print a color copy of the Applicant’s Copy and payment confirmation for future reference.',
    applicationLink: 'https://tax14.teletalk.com.bd',
    officialNoticeLink: 'https://tax14.teletalk.com.bd/docs/TAX1420261115.pdf',
    featured: false,
    status: 'open'
},
    {
    id: 7,
    slug: 'nsi-job-circular-2026',
    title: 'NSI Job Circular 2026',
    organization: 'Department under the Chief Adviser’s/Prime Minister’s Office (NSI)',
    category: 'government',
    employmentType: 'full-time',
    location: 'Dhaka, Bangladesh',
    vacancies: 766,
    salary: 'Grade 9–20 (BDT 20,000–105,900/month under National Pay Scale 2026)',
    education: "Educational qualifications vary by position, ranging from JSC/Class 8 and SSC to HSC, a Bachelor's degree (including Science, Commerce, Engineering/EEE/ETE, or CSE/IT/ICT), or a Master's degree.",
    experience: 'Relevant technical skills, trade course/darkroom experience, driving license, or shorthand/typing speeds required for specific posts; fresh candidates eligible where applicable.',
    ageLimit: '18–32 years as of 01-11-2026 (up to 40 years for departmental candidates of Posts 6, 10, and 12; relaxable for ex-armed forces/police in Post 11)',
    applicationStartDate: '03-12-2026',
    applicationDeadline: '23-12-2026',
    publishedAt: '2026',
    description: `A government recruitment circular has been published for 766 vacancies across 17 categories under Grades 9 to 20 in an agency under the Chief Adviser’s/Prime Minister’s Office.

Available positions:

1. Assistant Director (সহকারী পরিচালক) – 158 vacancies
   Grade 9 – BDT 44,000–105,900

2. Telephone Engineer (টেলিফোন ইঞ্জিনিয়ার) – 1 vacancy
   Grade 9 – BDT 44,000–105,900

3. Assistant Programmer (সহকারী প্রোগ্রামার) – 1 vacancy
   Grade 9 – BDT 44,000–105,900

4. Field Officer (ফিল্ড অফিসার) – 93 vacancies
   Grade 10 – BDT 32,000–77,300

5. Computer Operator (কম্পিউটার অপারেটর) – 4 vacancies
   Grade 13 – BDT 24,000–58,000

6. Steno-Typist-Cum-Computer Operator (সাঁটলিপিকার-কাম-কম্পিউটার অপারেটর) – 3 vacancies
   Grade 13 – BDT 24,000–58,000

7. Accountant-Cum-Cashier (অ্যাকাউনট্যান্ট কাম-ক্যাশিয়ার) – 7 vacancies
   Grade 13 – BDT 24,000–58,000

8. Computer Technician (কম্পিউটার টেকনিশিয়ান) – 1 vacancy
   Grade 14 – BDT 23,500–56,800

9. Photographer (ফটোগ্রাফার) – 2 vacancies
   Grade 14 – BDT 23,500–56,800

10. Stenotypist-Cum-Computer Operator (সাঁটমুদ্রাক্ষরিক-কাম-কম্পিউটার অপারেটর) – 20 vacancies
    Grade 14 – BDT 23,500–56,800

11. Wireless Operator (ওয়্যারলেস অপারেটর) – 23 vacancies
    Grade 15 – BDT 22,800–55,200

12. Office Assistant-Cum-Computer Typist (অফিস সহকারী-কাম-কম্পিউটার মুদ্রাক্ষরিক) – 54 vacancies
    Grade 16 – BDT 21,900–52,900

13. Driver (গাড়িচালক) – 12 vacancies
    Grade 16 – BDT 21,900–52,900

14. Field Staff (ফিল্ড স্টাফ) – 288 vacancies
    Grade 17 – BDT 21,400–51,900

15. Despatch Rider (ডেসপ্যাচ রাইডার) – 2 vacancies
    Grade 18 – BDT 21,000–50,900

16. Darkroom Assistant (ডার্করুম অ্যাসিসট্যান্ট) – 1 vacancy
    Grade 18 – BDT 21,000–50,900

17. Office Sahayak (অফিস সহায়ক) – 76 vacancies
    Grade 20 – BDT 20,000–48,400

Eligible permanent citizens of Bangladesh can apply online through http://ndr.teletalk.com.bd from 03-12-2026 at 08:00 PM until 23-12-2026 at 08:00 PM, and pay the fee via SMS within 72 hours (by 26-12-2026 at 08:00 PM).`,
    responsibilities: [
        'Perform duties and responsibilities associated with the selected post under the recruiting agency.',
        'Follow applicable government service rules, departmental directives, and examination regulations (including bringing no mobile phone or electronic devices into the exam center).',
        'Carry out administrative, field, technical, engineering, shorthand/typing, accounting, driving, photography/darkroom, wireless/telegraph, or office support duties according to the assigned role.'
    ],
    requirements: [
        'Must be a permanent citizen of Bangladesh and meet the age limit of 18–32 years as of 01-11-2026 (subject to departmental relaxation up to 40 years or ex-armed forces/police relaxation where specified).',
        'Meet the post-specific educational qualifications, physical height/chest measurements (for Field Officer and Field Staff), shorthand/typing speeds, computer skills, trade/darkroom experience, or valid driving license requirements.',
        'Submit the online application and pay the required fee within the specified deadline.'
    ],
    applicationInstructions: 'Visit http://ndr.teletalk.com.bd between 03-12-2026 (08:00 PM) and 23-12-2026 (08:00 PM). Complete the online application form, upload the required photograph and signature, verify all details, and submit to obtain a User ID and Applicant’s Copy. Within 72 hours of submission (no later than 26-12-2026 at 08:00 PM), pay the application fee (plus applicable VAT and commission) via two SMS to 16222 from a Teletalk pre-paid mobile number: BDT 200 for Posts 1–4, BDT 100 for Posts 5–13, and BDT 50 for Posts 14–17. Download or print and preserve the Applicant’s Copy and payment confirmation for future reference.',
    applicationLink: 'http://ndr.teletalk.com.bd',
    officialNoticeLink: 'https://teletalkjob.com/wp-content/uploads/2026/11/nsi-job-circular-2026-official-notice.pdf',
    featured: true,
    status: 'open'
}
];
