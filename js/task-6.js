/*Task-1*/
// Дано масив чисел [1, 2, 3, 4, 5]. Створіть новий масив, що містить
// квадрати кожного елементу вхідного масиву.
// Очікуваний результат: [1, 4, 9, 16, 25].

// const numbers = [1, 2, 3, 4, 5];

// const squareArray = array => array.map(number => Math.pow(number, 2));

/*Task-2*/
// Дано масив об'єктів. Створіть новий масив, що містить всі значення
// з масивів values кожного об'єкту, збережених в одному масиві.
// Очікуваний результат: [1, 2, 3, 4, 5, 6, 7, 8, 9].

// const data = [
//   { id: 1, values: [1, 2, 3] },
//   { id: 2, values: [4, 5, 6] },
//   { id: 3, values: [7, 8, 9] },
// ];

// const getDataValues = array => array.flatMap(item => item.values);

/*Task-3*/
// Дано масив об'єктів.
// Перевірте, чи є хоча б один об'єкт з віком менше 20 років.
// Очікуваний результат: true.

// const people = [
//   { name: 'John', age: 27 },
//   { name: 'Jane', age: 31 },
//   { name: 'Bob', age: 19 },
// ];

// const checkAge = array => array.some(item => item.age < 20);

/*Task-4*/
// Дано масив чисел [2, 4, 6, 8, 10].
// Перевірте, чи є кожен елемент масиву парним. Очікуваний результат: true.

// const numbers = [2, 4, 6, 8, 10];

// const checkEven = array => array.every(item => item % 2 === 0);

/*Task-5*/
// Знайдіть перше непарне число

// const numbers = [2, 1, 6, 8, 9, 10, 12];

// const findFirstOdd = array => array.find(item => item % 2 !== 0);

/*Task-6*/
// Відсортуйте масив чисел [4, 2, 5, 1, 3]
// у порядку зростання. Очікуваний результат: [1, 2, 3, 4, 5].

// const numbersArray = [4, 2, 5, 1, 3];

// const sortByAscendingOrder = array => array.toSorted((a, b) => a - b);

/*Task-7*/
// Відсортуйте масив рядків ["banana", "orange", "apple", "pear"]
//  у порядку алфавіту.
// Очікуваний результат: ["apple", "banana", "orange", "pear"].

// const stringArray = ['banana', 'orange', 'apple', 'pear'];

// const sortAlphabetically = array =>
//   array.toSorted((a, b) => a.localeCompare(b));

/*Task-8*/
//  Відсортуйте масив об'єктів за віком у порядку зростання.
// Очікуваний результат: [{name: "Bob", age: 19}, {name: "John", age: 27}, {name: "Jane", age: 31}].

// const users = [
//   { name: 'John', age: 27 },
//   { name: 'Jane', age: 31 },
//   { name: 'Bob', age: 19 },
// ];

// const sortByAgeInAscendingOrder = array =>
//   array.toSorted((a, b) => a.age - b.age);

/*Task-9*/
// Дано масив об'єктів.
// Створіть новий масив, що містить тільки об'єкти, в яких
// вік більше 20 років.
// Очікуваний результат: [{name: "John", age: 27}, {name: "Jane", age: 31}]

// const user = [
//   { name: 'John', age: 27 },
//   { name: 'Jane', age: 31 },
//   { name: 'Bob', age: 19 },
// ];

// const filterByAgeOver20 = array => array.filter(item => item.age > 20);

/*Task-11*/
// Напишіть дві функції
// letMeSeeYourName(callback) - запитує ім"я користувача через prompt та викликає callback функцію
// greet(name) - колбек, що приймає ім"я та виводить у консоль рядок "Привіт < name > "
// Потрібно реалізувати перевірку, що prompt не порожній

// function letMeSeeYourName(callback) {
//   const name = prompt("Введіть ім'я користувача");
//   if (name !== null && name.trim() !== '') {
//     callback(name.trim());
//   }
// }

// function greet(name) {
//   console.log(`Привіт ${name}`);
// }

/*Task-15*/
// Створи функцію savePassword(password), яка приймає пароль
// та повертає внутрішню функцію.
//
// Внутрішня функція повинна приймати аргумент input
// і перевіряти, чи збігається він зі збереженим паролем.
//
// Якщо паролі збігаються — повернути true,
// якщо ні — повернути false.
//
// Використай замикання (Closure).

// Приклад використання:
// const checkPassword = savePassword('qwerty');

// console.log(checkPassword('qwerty')); // true
// console.log(checkPassword('12345')); // false

// function savePassword(password) {
//   return input => input === password;
// }

// Створи функцію createMultiplier(multiplier),
// яка приймає множник та повертає внутрішню функцію.
//
// Внутрішня функція приймає число
// та множить його на збережений множник.
//
// Приклад використання:
// const double = createMultiplier(2);
// const triple = createMultiplier(3);

// console.log(double(10)); // 20
// console.log(triple(10)); // 30

// function createMultiplier(multiplier) {
//   return number => number * multiplier;
// }
