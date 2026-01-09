const fs = require('fs');
const path = require('path');

const csvPath = '/Users/amirzakaria/Desktop/data-collection/customer_level_data_form.csv';
const csvContent = fs.readFileSync(csvPath, 'utf-8');

const lines = csvContent.split('\n').filter(line => line.trim() !== '');
const headers = lines[0].split(',');

// Helper to safely get value at index
const getValue = (row, index) => {
    // Handle quoted values containing commas
    // This is a simple parser and might need adjustment if the CSV is complex
    // But looking at the data, it seems mostly simple, except for "Metal Fabricator (Grills, Gates)"
    // Let's use a regex to split by comma but ignore commas inside quotes
    const matches = row.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
    // Actually, a simple split might fail. Let's try a better regex or a library if available.
    // Since I can't install libraries, I'll use a robust regex.

    // Simple split by comma for now, assuming no commas in values except where quoted
    // Let's implement a basic CSV parser
    const values = [];
    let currentVal = '';
    let insideQuote = false;

    for (let i = 0; i < row.length; i++) {
        const char = row[i];
        if (char === '"') {
            insideQuote = !insideQuote;
        } else if (char === ',' && !insideQuote) {
            values.push(currentVal.trim());
            currentVal = '';
        } else {
            currentVal += char;
        }
    }
    values.push(currentVal.trim());

    return values[index] ? values[index].replace(/^"|"$/g, '') : '';
};

const uniqueValues = (colIndex) => {
    const values = new Set();
    for (let i = 1; i < lines.length; i++) {
        const val = getValue(lines[i], colIndex);
        if (val) values.add(val);
    }
    return Array.from(values);
};

const customerTypes = uniqueValues(2);
const propertyType1s = uniqueValues(4);
const propertyType2s = uniqueValues(5);
const propertyTitles = uniqueValues(6);
const mortgageTypes = uniqueValues(7);
const msmStatuses = uniqueValues(11);
const religions = uniqueValues(17);
const categories = uniqueValues(18);

// Dependent Dropdowns
// Type of Employment (13) -> Industry (14) -> Sub Industry (15) -> Occupation (16)
const employmentData = {};

for (let i = 1; i < lines.length; i++) {
    const row = lines[i];
    const empType = getValue(row, 13);
    const industry = getValue(row, 14);
    const subIndustry = getValue(row, 15);
    const occupation = getValue(row, 16);

    if (empType) {
        if (!employmentData[empType]) {
            employmentData[empType] = {};
        }

        if (industry) {
            if (!employmentData[empType][industry]) {
                employmentData[empType][industry] = {};
            }

            if (subIndustry) {
                if (!employmentData[empType][industry][subIndustry]) {
                    employmentData[empType][industry][subIndustry] = [];
                }

                if (occupation && !employmentData[empType][industry][subIndustry].includes(occupation)) {
                    employmentData[empType][industry][subIndustry].push(occupation);
                }
            }
        }
    }
}

const output = `
export const CUSTOMER_TYPES = ${JSON.stringify(customerTypes, null, 2)};
export const PROPERTY_TYPE_1_OPTIONS = ${JSON.stringify(propertyType1s, null, 2)};
export const PROPERTY_TYPE_2_OPTIONS = ${JSON.stringify(propertyType2s, null, 2)};
export const PROPERTY_TITLE_OPTIONS = ${JSON.stringify(propertyTitles, null, 2)};
export const MORTGAGE_TYPE_OPTIONS = ${JSON.stringify(mortgageTypes, null, 2)};
export const MSM_STATUS_OPTIONS = ${JSON.stringify(msmStatuses, null, 2)};
export const RELIGION_OPTIONS = ${JSON.stringify(religions, null, 2)};
export const CATEGORY_OPTIONS = ${JSON.stringify(categories, null, 2)};

export const EMPLOYMENT_DATA = ${JSON.stringify(employmentData, null, 2)};
`;

fs.writeFileSync('app/dropdownData.ts', output);
