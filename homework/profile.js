const firstName = 'გიორგი';
const lastName = 'ჯიქია';
const birthYear = 2009;
const city = 'ჩხოროწყუ';
const favoriteSubject = 'მათემატიკა';

const currentYear = 2026;
const age = currentYear - birthYear;

let completedLessons = 13;
let currentTopic = 'GitHub Pages';

console.log('===== ჩემი პროფილი =====');
console.log('სახელი:', firstName, lastName);
console.log('ქალაქი:', city);
console.log('ასაკი:', age);
console.log('საყვარელი საგანი:', favoriteSubject);
console.log('გავლილი გაკვეთილები:', completedLessons);
console.log('ახლა ვსწავლობ:', currentTopic);

completedLessons = completedLessons + 1;
currentTopic = 'JavaScript';

console.log('----- განახლება -----');
console.log('გავლილი გაკვეთილები:', completedLessons);
console.log('ახლა ვსწავლობ:', currentTopic);

const visitorName = prompt('რა გქვია?');

console.log('სტუმარი:', visitorName);

alert('გამარჯობა, ' + visitorName + '! მე ვარ ' + firstName + '. მადლობა, რომ ჩემი პროფილი ნახე.');