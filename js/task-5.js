/*Task-1*/
// Напишіть скрипт, який для об'єкту user, послідовно:
// 1 - додасть поле mood зі значенням 'happy',
// 2 - замінить hobby на 'skydiving',
// 3 - замінить значення premium на false,
// 4 - виведе зміст об'єкта user у форматі
// '<ключ>:<значення>' використовуя Object.keys() та for...of

// const user = {
//   name: 'John',
//   age: 20,
//   hobby: 'tenis',
//   premium: true,
// };

// user.mood = 'happy';
// user.hobby = 'skydiving';
// user.premium = false;

// for (const key of Object.keys(user)) {
//   console.log(`${key}:${user[key]}`);
// }

/*Task-2*/
// Є об'єкт, в якому зберігаються зарплати команди
// Напишіть код для додавання усіх зарплат та
// збережіть його результат в змінній sum.
// Якщо об'єкт salaries пустий, то результат має бути 0

// const salaries = {
//   Mango: 100,
//   Poly: 160,
//   Ajax: 1470,
// };

// let sum = 0;

// for (const salary of Object.values(salaries)) {
//   sum += salary;
// }

/*Task-3*/
// Напишіть функцію getProperty(obj, key),
// яка повертає значення властивості за ключем.
// Якщо такої властивості немає,
// поверніть undefined.

// const product = {
//   name: 'Phone',
//   price: 15000,
//   color: 'white',
// };

// function getProperty(obj, key) {
//   return obj[key];
// }

/*Task-4*/
// Напишіть функцію updateProperty(obj, key, value),
// яка змінює значення властивості.
// Якщо властивості немає,
// додайте її до об'єкта.

// const user = {
//   name: 'Alex',
//   age: 20,
// };

// function updateProperty(obj, key, value) {
//   obj[key] = value;
// }

/*Task-5*/
// Напишіть функцію getStringValues(obj),
// яка повертає новий масив,
// що містить тільки рядкові значення об'єкта.

// const data = {
//   name: 'Alex',
//   age: 25,
//   city: 'Kyiv',
//   isOnline: true,
//   score: 100,
// };

// function getStringValues(obj) {
//   const result = [];
//   for (const value of Object.values(obj)) {
//     if (typeof value === 'string') {
//       result.push(value);
//     }
//   }
//   return result;
// }

/*Task-6*/
// Напишіть функцію invertObject(obj),
// яка міняє місцями ключі та значення об'єкта.
// Наприклад: { a: 1 } повинно стати { 1: "a" }.

// const colors = {
//   red: 'ff0000',
//   green: '00ff00',
//   blue: '0000ff',
// };

// function invertObject(obj) {
//   const result = {};
//   for (const key of Object.keys(obj)) {
//     result[obj[key]] = key;
//   }
//   return result;
// }

/*Task-7*/
// Напишіть функцію getEmptyValues(obj),
// яка повертає масив ключів властивостей,
// значення яких дорівнює null,
// undefined або порожньому рядку.

// const user = {
//   name: 'Alex',
//   email: '',
//   age: null,
//   city: 'Kyiv',
//   phone: undefined,
// };

// function getEmptyValues(obj) {
//   const result = [];
//   for (const key of Object.keys(obj)) {
//     if (!obj[key]) {
//       result.push(key);
//     }
//   }
//   return result;
// }

/*Task-8*/
// Напишіть функцію findKeyByValue(obj, value),
// яка знаходить та повертає ключ,
// значення якого дорівнює переданому value.
// Якщо значення не знайдено, поверніть null.

// const user = {
//   name: 'Alex',
//   city: 'Kyiv',
//   country: 'Ukraine',
//   hobby: 'football',
// };

// function findKeyByValue(obj, value) {
//   for (const key of Object.keys(obj)) {
//     if (obj[key] === value) {
//       return key;
//     }
//   }
// }

/*Task-9*/
// Напишіть функцію filterObject(obj, keys),
// яка повертає новий об'єкт,
// що містить тільки властивості,
// ключі яких є в масиві keys.

// const user = {
//   name: 'Alex',
//   age: 25,
//   city: 'Kyiv',
//   email: 'alex@gmail.com',
//   hobby: 'football',
// };

// const keys = ['name', 'email', 'age'];

// function filterObject(obj, keys) {
//   const result = {};
//   for (const key of keys) {
//     result[key] = obj[key];
//   }
//   return result;
// }

// Варіант з записом тільки тих властивостей, значення яких присутні в user
// function filterObject(obj, keys) {
//   const result = {};
//   for (const key of Object.keys(obj)) {
//     if (keys.includes(key)) {
//       result[key] = obj[key];
//     }
//   }
//   return result;
// }

/*Task-10*/
// Напишіть функцію hasProperty(obj, key),
// яка перевіряє, чи існує властивість в об'єкті.
// Якщо існує — поверніть true, інакше false.

// const user = {
//   name: 'Alex',
//   age: 25,
//   city: 'Lviv',
// };

// function hasProperty(obj, key) {
//   return Object.keys(obj).includes(key);
// }

/* Task-11 */
// Напишіть функцію getAverageValue(obj),
// яка знаходить середнє арифметичне
// усіх числових значень об'єкта.
// Якщо числових значень немає — поверніть 0.

// const scores = {
//   math: 90,
//   english: 80,
//   physics: 100,
//   name: 'Alex',
// };

// function getAverageValue(obj) {
//   let total = 0;
//   let quantity = 0;
//   for (const value of Object.values(obj)) {
//     if (typeof value === 'number') {
//       sum += value;
//       quantity++;
//     }
//   }
//   return quantity !== 0 ? total / quantity : 0;
// }

/*Task-12*/
// Напишіть функцію calculateCartTotal(cart),
// яка обчислює загальну вартість кошика.
// Кожен товар має ціну та кількість.

// const cart = {
//   apple: { price: 30, quantity: 3 },
//   banana: { price: 20, quantity: 5 },
//   orange: { price: 40, quantity: 2 },
// };

// function calculateCartTotal(cart) {
//   let result = 0;
//   for (const product of Object.values(cart)) {
//     result += product.price * product.quantity;
//   }
//   return result;
// }

/*Task-14*/
// Напишіть функцію calcTotalPrice(fruits, fruitName),
// яка приймає массив об'єктів (fruits) і рядок з назвою фрукта (fruitName).
// Функція рахує і повертає загальну вартість фрукта
// з таким ім'ям, ціною та кількістю з об'єкта.

// Зверніть увагу, що в масиві може бути кілька обʼєктів з однаковою
// назвою фрукта, це також треба урахувати.

// const fruits = [
//   { name: 'Яблуко', price: 45, quantity: 7 },
//   { name: 'Апельсин', price: 60, quantity: 4 },
//   { name: 'Банан', price: 125, quantity: 8 },
//   { name: 'Груша', price: 350, quantity: 2 },
//   { name: 'Виноград', price: 440, quantity: 3 },
//   { name: 'Банан', price: 125, quantity: 3 },
// ];

// function calcTotalPrice(fruits, fruitName) {
//   let total = 0;
//   for (const fruit of fruits) {
//     if (fruit.name === fruitName) {
//       total += fruit.price * fruit.quantity;
//     }
//   }
//   return total;
// }
