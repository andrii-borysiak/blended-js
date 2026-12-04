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

// const users = [
//   { name: 'John', age: 27 },
//   { name: 'Jane', age: 31 },
//   { name: 'Bob', age: 19 },
// ];

// const filterByAgeOver20 = array => array.filter(item => item.age > 20);

/*Task-10*/
// Дано масив чисел [1, 2, 3, 4, 5].
// Застосуйте метод для обчислення суми елементів масиву.

// const numbers = [1, 2, 3, 4, 5];

// const addNumbers = array => array.reduce((acc, item) => acc + item, 0);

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

/*Task-12*/
//Дано масив чисел:

// const numbers = [10, 25, 48, 7, 32, 18];
// //Завдання: Знайдіть найбільше число за допомогою reduce.
// //Очікуваний результат:
// //48

// const findMax = array => array.reduce((acc, item) => Math.max(item, acc), 0);

/*Task-13*/
//Підрахунок кількості повторень
//Дано масив:
// const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
// //Завдання: За допомогою reduce підрахуйте, скільки разів кожен фрукт зустрічається в масиві.
// //Очікуваний результат:
// //{
//  // apple: 3,
//  // banana: 2,
//  // orange: 1
// //}

// const countItems = array =>
//   array.reduce((obj, item) => {
//     obj[item] = (obj[item] || 0) + 1;
//     return obj;
//   }, {});

/*Task-14*/
//Згладження вкладеного масиву
//Дано вкладений масив:

// const nestedArray = [
//   [1, 2],
//   [3, 4],
//   [5, 6],
// ];
// //Завдання: За допомогою reduce перетворіть вкладений масив у плаский.
// //Очікуваний результат:
// //[1, 2, 3, 4, 5, 6]

// const flattenArray = array => array.reduce((acc, item) => acc.concat(item), []);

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

/*Task-16*/
// Створи функцію createBankAccount(initialBalance),
// яка приймає початковий баланс банківського рахунку
// та повертає внутрішню стрілочну функцію.
//
// Внутрішня функція повинна приймати два аргументи:
// operation — тип операції;
// amount — сума.
//
// Реалізуй такі операції:
//
// 1. 'deposit' — поповнює рахунок на вказану суму.
// 2. 'withdraw' — знімає гроші, якщо достатньо коштів.
// 3. 'balance' — повертає поточний баланс.
//
// Якщо коштів недостатньо, поверни:
// 'Недостатньо коштів'.
//
// Якщо операція невідома, поверни:
// 'Невідома операція'.
//
// Важливо:
// - Використовуй Closure (замикання).
// - Змінна balance повинна бути приватною.
// - Баланс повинен зберігатися між викликами функції.
// - Не використовуй глобальні змінні.
//
// Приклад використання:

// const myAccount = createBankAccount(1000);

// console.log(myAccount('balance')); // 1000
// console.log(myAccount('deposit', 500)); // 1500
// console.log(myAccount('withdraw', 200)); // 1300
// console.log(myAccount('withdraw', 2000));
// // 'Недостатньо коштів'

// console.log(myAccount('balance')); // 1300

// const otherAccount = createBankAccount(20000);

// console.log(otherAccount('withdraw', 200));
// console.log(otherAccount('balance'));
// console.log(otherAccount('deposit', 3000));
// console.log(otherAccount('balance'));

// function createBankAccount(initialBalance) {
//   let balance = initialBalance;
//   return (operation, amount) => {
//     switch (operation) {
//       case 'deposit':
//         return (balance += amount);
//       case 'withdraw':
//         return amount <= balance ? (balance -= amount) : 'Недостатньо коштів';
//       case 'balance':
//         return balance;
//       default:
//         return 'Невідома операція';
//     }
//   };
// }

/*Task-17*/
// Є масив гравців. Знайди імена гравців,
// які набрали більше 1000 очок і мають рівень не нижче 10.
// Поверни масив лише з їхніми іменами.

// const players = [
//   { name: 'Alex', score: 1500, level: 12 },
//   { name: 'Mia', score: 800, level: 15 },
//   { name: 'Max', score: 2000, level: 8 },
//   { name: 'Luna', score: 1200, level: 10 },
// ];

// Очікуваний результат: ['Alex', 'Luna']

// const filterPlayers = (array, score, level) =>
//   array
//     .filter(item => item.score > score && item.level >= level)
//     .map(item => item.name);

/* Task-18 */
// У масиві зберігаються учасники кулінарного конкурсу.
// Знайди першого учасника, якому більше 30 років
// і який приготував свою фірмову страву.

// const participants = [
//   { name: 'John', age: 25, cookedDish: true },
//   { name: 'Sarah', age: 35, cookedDish: false },
//   { name: 'Mike', age: 42, cookedDish: true },
//   { name: 'Anna', age: 31, cookedDish: true },
// ];

// Очікуваний результат:
// { name: 'Mike', age: 42, cookedDish: true }

// const findParticipant = (array, age) =>
//   array.find(item => item.age > age && item.cookedDish);

/*Task-19*/
// Є список планет із рівнем кисню та температурою.
// Перевір, чи всі планети придатні для висадки:
// кисень має бути не менше 20,
// температура — від -20 до 40 включно.

// const planets = [
//   { name: 'Mars-2', oxygen: 25, temperature: 10 },
//   { name: 'Kepler-9', oxygen: 30, temperature: -5 },
//   { name: 'Nova-7', oxygen: 15, temperature: 20 },
// ];

// Очікуваний результат: false

// const arePlanetsHabitable = (array, minOxygen, minTemperature, maxTemperature) =>
//   array.every(
//     item =>
//       item.oxygen >= minOxygen &&
//       item.temperature >= minTemperature &&
//       item.temperature <= maxTemperature
//   );

/* Task-20*/
// У магазині канцелярії проходить акція «Купи один — отримай другий у подарунок».
// На складі є певна кількість кожного товару.
// Перевір, чи вистачить товарів, щоб до кожної покупки додати
// ще один такий самий товар у подарунок.
// Якщо кількість парна — поверни назву товару з повідомленням
// "Gift available".
// Якщо непарна — "Gift unavailable".
// Поверни новий масив із результатами перевірки.

// const products = [
//   { name: 'Notebook', quantity: 8 },
//   { name: 'Pen', quantity: 5 },
//   { name: 'Pencil', quantity: 12 },
//   { name: 'Eraser', quantity: 3 },
//   { name: 'Ruler', quantity: 10 },
// ];

// Очікуваний результат:
// [
//   "Notebook — Gift available",
//   "Pen — Gift unavailable",
//   "Pencil — Gift available",
//   "Eraser — Gift unavailable",
//   "Ruler — Gift available"
// ]

// const checkProduct = array =>
//   array.map(item =>
//     item.quantity % 2 === 0
//       ? `${item.name} — Gift available`
//       : `${item.name} — Gift unavailable`
//   );

/* Task-21 */
// Є список учасників туристичного походу.
// Перевір, чи хоча б один учасник має запас їжі
// більше ніж на 10 днів і має намет.

// const tourists = [
//   { name: 'Tom', foodDays: 5, hasTent: true },
//   { name: 'Kate', foodDays: 15, hasTent: false },
//   { name: 'Nick', foodDays: 20, hasTent: true },
// ];

// Очікуваний результат: true

// const checkTourists = (array, minFoodDays) =>
//   array.some(item => item.hasTent && item.foodDays > minFoodDays);

/* Task-22 */
// Є користувачі та масиви їхніх постів.
// Для кожного користувача порахуй загальну кількість лайків.
// Поверни масив об'єктів із ім'ям користувача та кількістю лайків.

// const users = [
//   {
//     name: 'Alex',
//     posts: [{ likes: 10 }, { likes: 20 }, { likes: 5 }],
//   },
//   {
//     name: 'Mia',
//     posts: [{ likes: 15 }, { likes: 25 }],
//   },
//   {
//     name: 'Max',
//     posts: [{ likes: 7 }, { likes: 3 }],
//   },
// ];

// Очікуваний результат:
// [
//   { name: 'Alex', totalLikes: 35 },
//   { name: 'Mia', totalLikes: 40 },
//   { name: 'Max', totalLikes: 10 }
// ]

// const countLikes = array =>
//   array.map(item => ({
//     name: item.name,
//     totalLikes: item.posts.reduce((acc, post) => acc + post.likes, 0),
//   }));

/* Task-23 */
// Є масив учасників конкурсу з їхніми балами.
// Відсортуй учасників за кількістю балів від найбільшого до найменшого.
// Якщо бали однакові — відсортуй їх за іменем в алфавітному порядку.
// Поверни новий масив, не змінюючи початковий.

// const participants = [
//   { name: 'Olivia', score: 85 },
//   { name: 'James', score: 95 },
//   { name: 'Emma', score: 95 },
//   { name: 'Liam', score: 78 },
//   { name: 'Sophia', score: 85 },
// ];

// Очікуваний результат:
// [
//   { name: "Emma", score: 95 },
//   { name: "James", score: 95 },
//   { name: "Olivia", score: 85 },
//   { name: "Sophia", score: 85 },
//   { name: "Liam", score: 78 }
// ]

// const sortParticipants = array =>
//   array.toSorted(
//     (item1, item2) =>
//       item2.score - item1.score || item1.name.localeCompare(item2.name)
//   );
