const fs = require('fs');

const genders = ['Male', 'Female'];
const maleNames = [
  'James',
  'John',
  'Robert',
  'Michael',
  'William',
  'David',
  'Richard',
  'Joseph',
  'Thomas',
  'Christopher',
  'Charles',
  'Daniel',
  'Matthew',
  'Anthony',
  'Mark',
  'Donald',
  'Steven',
  'Paul',
  'Andrew',
  'Joshua',
];
const femaleNames = [
  'Mary',
  'Patricia',
  'Jennifer',
  'Linda',
  'Elizabeth',
  'Barbara',
  'Susan',
  'Jessica',
  'Sarah',
  'Karen',
  'Nancy',
  'Lisa',
  'Betty',
  'Helen',
  'Sandra',
  'Donna',
  'Carol',
  'Ruth',
  'Sharon',
  'Michelle',
];
const lastNames = [
  'Smith',
  'Johnson',
  'Williams',
  'Brown',
  'Jones',
  'Garcia',
  'Miller',
  'Davis',
  'Rodriguez',
  'Martinez',
  'Hernandez',
  'Lopez',
  'Gonzalez',
  'Wilson',
  'Anderson',
  'Thomas',
  'Taylor',
  'Moore',
  'Jackson',
  'Martin',
];

const people = [];

const getThreeDigits = () => Math.floor(Math.random() * 900) + 100;

function randChoice(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

for (let index = 0; index < 20; index++) {
  const person = {};
  const gender = randChoice(genders);

  person['gender'] = gender;

  if (gender === 'Male') {
    person['firstName'] = randChoice(maleNames);
  } else {
    person['firstName'] = randChoice(femaleNames);
  }

  person['lastName'] = lastNames[Math.floor(Math.random() * lastNames.length)];
  person['age'] = Math.floor(Math.random() * (78 - 18 + 1)) + 18;

  person[
    'email'
  ] = `${person.firstName.toLowerCase()}.${person.lastName.toLowerCase()}@gmail.com`;
  person[
    'phone'
  ] = `${getThreeDigits()}-${getThreeDigits()}-${getThreeDigits()}`;

  people.push(person);
}

// Convert people array to JSON and write to file
const peopleJSON = JSON.stringify(people, null, 2);
fs.writeFileSync('people.json', peopleJSON);
console.log('People data has been written to people.json');
