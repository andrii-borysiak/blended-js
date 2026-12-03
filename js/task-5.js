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

/*Task-13*/
// Створіть об'єкт calculator з наступними методами:
// read(a, b) - приймає два аргумента і зберігає їх як властивості об'єкта,
// sum() - повертає сумму збереженних значень (з перевіркою на наявність властивостей в об'єкті),
// mult() - перемножає збереженні значення і повертає результат (з перевіркою на наявність властивостей в об'єкті),
// винесіть перевірку на наявність властивостей в об'єкті в окремий метод exist().

// Якщо вказані властивості в обʼєкті відсутні (тобто метод exist повертає false),
// методи sum і mult мають повертати рядок 'No such propeties'

// const calculator = {
//   read(a, b) {
//     this.a = a;
//     this.b = b;
//   },
//   sum() {
//     if (this.exist()) {
//       return this.a + this.b;
//     } else {
//       return 'No such properties';
//     }
//   },
//   mult() {
//     if (this.exist()) {
//       return this.a * this.b;
//     } else {
//       return 'No such properties';
//     }
//   },
//   exist() {
//     return this.a && this.b;
//   },
// };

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

/* Task-15 */
// Створіть об'єкт car з методами:
//
// start() - запускає автомобіль,
// stop() - зупиняє автомобіль,
// accelerate(speed) - збільшує швидкість,
// brake(speed) - зменшує швидкість,
// getSpeed() - повертає поточну швидкість,
// getStatus() - повертає статус автомобіля.
//
// Умови:
// 1. Автомобіль спочатку вимкнений.
// 2. Не можна прискорювати вимкнений автомобіль.
// 3. Швидкість не може бути меншою за 0.
// 4. Після stop() швидкість повинна дорівнювати 0.
//

// const car = {
//   isStarted: false,
//   currentSpeed: 0,
//   start() {
//     this.isStarted = true;
//     return this;
//   },
//   stop() {
//     this.isStarted = false;
//     this.currentSpeed = 0;
//     return this;
//   },
//   accelerate(speed) {
//     if (this.isStarted) {
//       this.currentSpeed += speed;
//     }
//   },
//   brake(speed) {
//     if (this.currentSpeed > speed) {
//       this.currentSpeed -= speed;
//       return this;
//     } else {
//       this.stop();
//     }
//   },
//   getSpeed() {
//     return this.currentSpeed;
//   },
//   getStatus() {
//     return this.isStarted;
//   },
// };

/* Task-16 */
// Створіть об'єкт student з методами:
//
// setGrades(math, english, physics) - зберігає три оцінки,
// getAverage() - повертає середню оцінку,
// getMinGrade() - повертає найменшу оцінку,
// getMaxGrade() - повертає найбільшу оцінку,
// isExcellent() - перевіряє, чи всі оцінки не менші за 10.
//
// Умови:
// 1. Оцінки повинні бути від 1 до 12.
// 2. Якщо оцінки не задані, методи повертають "No grades".
//
// const student = {
//   grades: [],

//   setGrades(...args) {
//     // rest
//     for (const item of args) {
//       if (item > 0 && item <= 12) {
//         this.grades.push(item);
//       }
//     }
//   },

//   getAverage() {
//     let sum = 0;
//     for (const item of this.grades) {
//       sum += item;
//     }
//     return this.grades.length > 0
//       ? Math.round(sum / this.grades.length)
//       : 'No grades';
//   },

//   getMinGrade() {
//     return this.grades.length > 0 ? Math.min(...this.grades) : 'No grades'; // spread
//   },

//   getMaxGrade() {
//     return this.grades.length > 0 ? Math.max(...this.grades) : 'No grades'; // spread
//   },

//   isExcellent() {
//     if (this.grades.length === 0) {
//       return 'No grades';
//     }
//     for (const item of this.grades) {
//       if (item < 10) {
//         return false;
//       }
//     }
//     return true;
//   },
// };

/* Task-17 */
// Створіть об'єкт warehouse з методами:
//
// addProduct(name, quantity) - додає товар,
// removeProduct(name, quantity) - зменшує кількість товару,
// getQuantity(name) - повертає кількість товару,
// getTotalQuantity() - повертає загальну кількість усіх товарів,
// getProductCount() - повертає кількість різних товарів.
//
// Умови:
// 1. Кожен товар зберігається як окрема властивість об'єкта.
// 2. Якщо товар уже існує, збільшуємо його кількість.
// 3. Якщо товару немає, створюємо нову властивість.
// 4. Не можна видалити більше товару, ніж є.
// 5. Для підрахунку кількості товарів використовуйте Object.keys().
//
// const warehouse = {
//   addProduct(name, quantity) {
//     this[name] = quantity;
//   },
//   remove(name, quantity) {
//     this[name] -= quantity;
//   },
//   getQuantity(name) {
//     if (!this[name]) {
//       return 'No such product';
//     }
//     return this[name];
//   },
//   getTotalQuantity() {
//     let total = 0;
//     for (const value of Object.values(this)) {
//       if (typeof value === 'number') {
//         total += value;
//       }
//     }
//     return total;
//   },
//   getProductCount() {
//     let counter = 0;
//     for (const value of Object.values(this)) {
//       if (typeof value === 'number') {
//         count++;
//       }
//     }
//     return counter;
//   },
// };

/* Task-18 */
// Створіть об'єкт parking з методами:
//
// park(carNumber) - додає автомобіль на парковку,
// leave(carNumber) - видаляє автомобіль,
// isParked(carNumber) - перевіряє наявність автомобіля,
// getFreePlaces() - повертає кількість вільних місць,
// getParkedCars() - повертає кількість автомобілів,
// getParkingInfo() - виводить інформацію про парковку.
//
// Умови:
// 1. Парковка має 5 місць.
// 2. Номер автомобіля є ключем об'єкта.
// 3. Значення властивості може бути true.
// 4. Не можна додати автомобіль, якщо парковка заповнена.
// 5. Не можна додати автомобіль, який уже припаркований.
// 6. Для підрахунку автомобілів використовуйте Object.keys().
//
// const parking = {
//   park(carNumber) {
//     if (this[carNumber] === undefined && this.getFreePlaces() > 0) {
//       this[carNumber] = true;
//     }
//   },
//   leave(carNumber) {
//     if (this[carNumber]) {
//       delete this[carNumber];
//     }
//   },
//   isParked(carNumber) {
//     return this[carNumber] ? true : false;
//   },
//   getFreePlaces() {
//     return 5 - this.getParkedCars().length;
//   },
//   getParkedCars() {
//     const parked = [];
//     for (const key of Object.keys(this)) {
//       if (typeof this[key] === 'boolean') {
//         parked.push(key);
//       }
//     }
//     return parked;
//   },
//   getParkingInfo() {
//     console.log(
//       `Всього місць - 5\nВільні місця - ${this.getFreePlaces()}\nПрипарковані автомобілі:\n${this.getParkedCars().join('\n')}`
//     );
//   },
// };
