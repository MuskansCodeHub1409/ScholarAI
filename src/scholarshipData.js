import schoolData from './data/SchoolScholarship.json';
import undergraduateData from './data/UndergraduateScholar.json';
import postgraduateData from './data/postgraduate.json';

function normalizeData(data, level, prefix) {
  return data
    .filter(item =>
      item && String(item['Scholarship Name'] ?? '').trim()
    )
    .map((item, index) => ({
      id: `${prefix}${index + 1}`,

      name: item['Scholarship Name'],

      provider: item['Provider'] || 'Not specified',

      level: level,

      educationLevel: item['Education Level'] || level,

      state: item['Eligible State'] || 'Not specified',

      category: item['Eligible Category'] || 'Not specified',

      amount: item['Scholarship Amount'] || 'Check official website',

      minMarks: item['Minimum Marks'] ?? 'Check official criteria',

      maxIncome: item['Family Income Limit'] ?? 'Check official criteria',

      deadline: item['Application Closing Date'] || 'Not announced',

      startDate: item['Application Starting Date'] || 'Not announced',

      documents: item['Required Documents'] || 'Check official website',

      link: String(item['Official Website / Apply Link'] || '').trim().toUpperCase() === 'NSP'
  ? 'https://scholarships.gov.in/'
  : String(item['Official Website / Apply Link'] || '').trim(),

      verificationStatus: String(
        item['Verification Status'] || 'Pending'
      ).trim(),

      description: `Scholarship for ${level} students. Please verify eligibility on the official website.`

    }));
}

const scholarshipData = [
  ...normalizeData(schoolData, 'School', 'SCH'),
  ...normalizeData(undergraduateData, 'Undergraduate', 'UG'),
  ...normalizeData(postgraduateData, 'Postgraduate', 'PG')
];

export default scholarshipData;