const person = {
  name: 'reo',
  'current city': 'tokyo',
};

console.log(person.name);
console.log(person['current city']);

const nama = 'REo';
const size = 350;

const test = {
  nama,
  size,
};

const test2 = {
  nama: 'latte',
  ...test,
};

console.log(test);
console.log(test2);

const o1 = { a: 1 };
const o2 = { a: 2 };
const o3 = { a: 3 };
