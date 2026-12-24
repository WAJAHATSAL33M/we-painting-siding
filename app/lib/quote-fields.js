export const quoteFields = {
  'Full Name': 100,
  'Email Address': 200,
  'Phone Number': 30,
  'Full Address': 300,
  Service: 25,
  'Project Type': 20,
  'Additional Details': 5000,
};
export const quoteServices = ['Exterior', 'Interior', 'Exterior & Interior', 'Other'];
export const projectTypes = ['Residential', 'Commercial'];

export const shortQuoteFields = {
  'Full Name': quoteFields['Full Name'],
  'Email Address': quoteFields['Email Address'],
  'Phone Number': quoteFields['Phone Number'],
  'Full Address': quoteFields['Full Address'],
  'Project Details': quoteFields['Additional Details'],
};
