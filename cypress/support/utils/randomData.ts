export const firstNames = [
  'John', 'Michael', 'Robert', 'David', 'James',
  'William', 'Richard', 'Thomas', 'Charles', 'Christopher',
  'Daniel', 'Matthew', 'Anthony', 'Mark', 'Donald',
  'Steven', 'Paul', 'Andrew', 'Joshua', 'Kenneth'
];

export const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones',
  'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
  'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'
];

/**
 * Returns a random first name from the list.
 */
export function getRandomFirstName(): string {
  return firstNames[Math.floor(Math.random() * firstNames.length)]!;
}

/**
 * Returns a random last name from the list.
 */
export function getRandomLastName(): string {
  return lastNames[Math.floor(Math.random() * lastNames.length)]!; 
}

/**
 * Generates a short unique Employee ID. Example: EMP54321
 */
export function generateEmployeeId(): string {
  return 'EMP' + Math.floor(10000 + Math.random() * 90000);
}

/**
 * Generates a random date of birth between 1960 and 2000. Format: YYYY-DD-MM
 */
function twoDigits(num: number): string {
  return (num < 10 ? '0' : '') + num;
}

export function generateRandomDOB(): string {
  const start = new Date(1960, 0, 1);
  const end = new Date(2000, 0, 1);
  const dob = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));

  const year = dob.getFullYear();
  const day = twoDigits(dob.getDate());
  const month = twoDigits(dob.getMonth() + 1);

  return `${year}-${day}-${month}`;
}

/**
 * Generates a random email based on first and last name. Example: john.smith@company.com
 */
export function generateEmail(firstName: string, lastName: string): string {
  const domain = 'example.com';
  return `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}`;
}