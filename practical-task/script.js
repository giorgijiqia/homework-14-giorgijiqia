const homeTeam = 'დინამო';
const awayTeam = 'ტორპედო';
const stadium = 'ბორის პაიჭაძის სტადიონი';

let homeGoals = 0;
let awayGoals = 0;

console.log('მატჩი იწყება:', homeTeam, '—', awayTeam);
console.log('სტადიონი:', stadium);
console.log(homeTeam, homeGoals, ':', awayGoals, awayTeam);

homeGoals = homeGoals + 1;
console.log('გოლი!', homeTeam, homeGoals, ':', awayGoals, awayTeam);

awayGoals = awayGoals + 1;
console.log('გოლი!', homeTeam, homeGoals, ':', awayGoals, awayTeam);

homeGoals = homeGoals + 1;
console.log('გოლი!', homeTeam, homeGoals, ':', awayGoals, awayTeam);

const fanName = prompt('რა გქვია?');

console.log('გულშემატკივარი:', fanName);

alert('მადლობა, ' + fanName + ', რომ გვიგულშემატკივრე!');

console.log('საბოლოო ანგარიში:', homeTeam, homeGoals, ':', awayGoals, awayTeam);