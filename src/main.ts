// номер 1 типизация переменных

const userName: string = "Аня";
const age: number = 19;
const email: string = "anya@mail.com";
const isAuthorized: boolean = true;
const balance: number = 500;
const languages: string[] = ["JavaScript","TypeScript"];
console.log(userName, age, email, isAuthorized, balance, languages);


// номер 2 про функции типизация

function sum(a: number, b: number): number {
  return a + b;
}

function isAdult(age: number): boolean {
  return age >= 18; 
}

function getFullName(name: string, surname: string): string {
  return name + "" + surname;
}
function calculateDiscount(price: number, discount: number): number {
  return price - price * discount / 100;
}
function printMessage(message: string): void {
  console.log(message);
}
console.log(sum(2,3 ));
console.log(isAdult(age));
console.log(getFullName("Аня","Иванова "));
console.log(calculateDiscount(100, 10));
printMessage("Привет!!");  

//номер 3 массивы 
const numbers: number[] = [12, 45, 7, 89, 34, 16]; 

function getSum(array: number[]): number {
  let result = 0;

  for (const number of array) {
    result = result + number;
  }

  return result;
}
function getBiggest(array: number[]): number {
  let biggest = array[0];

  for (const number of array) {
    if (number > biggest) {
      biggest = number;
    }
  }

  return biggest;
}
function getAverage(array: number[]): number {
  return getSum(array) / array.length; 
}
function getEvenNumbers(array: number[]): number[]  {
  return array.filter(number => number % 2 === 0); 
}

function hasNumber(array: number[], number: number): boolean {
  return array.includes(number);
}

console.log(getSum(numbers));
console.log(getBiggest(numbers));
console.log(getAverage(numbers));
console.log( getEvenNumbers(numbers));
console.log(hasNumber(numbers, 45));

//номерр 4 Union Types
function formatId(id: number | string): string {
  return "ID: " + id;
}

function getLength(value: string | number): number {
  if (typeof value === "string") {
    return value.length;
  }
  return String(Math.abs(value)).length;
}

console.log(formatId(125));
console.log(formatId("абв"));
console.log(getLength("привет"));
console.log(getLength(-123));


// номер 5 про Студенты
interface Student {
  id: number;
  name: string;
  age: number;
  grades: number[];
  isActive: boolean;
  email?: string;
}

//посев иишкой
const students: Student[] = [
  { id: 1, name: "Аня", age: 99, grades: [5, 4, 5], isActive: true },
  { id: 2, name: "Иван", age: 20, grades: [3, 4], isActive: true },
  { id: 3, name: "Маша", age: 18, grades: [5, 5], isActive: false },
  { id: 4, name: "Олег", age: 21, grades: [4, 3], isActive: true },
  { id: 5, name: "Лена", age: 19, grades: [5, 4], isActive: true },
];

function getAverageGrade(student: Student): number {
  if (student.grades.length === 0) {
    return 0;
  }
  let total = 0;

  for (const grade of student.grades) {
    total = total + grade;
  }
  return total /student.grades.length;
}
function getActiveStudents(): Student[] {
  return students.filter(student => student.isActive);  //смотрим всё в массиве и получаем массив с тем что нам нужно
}

function findStudentById(id: number): Student| undefined {
  return students.find(student =>  student.id === id);//берём первый элемент шо нам нужен
}
function getBestStudent(): Student | undefined {
  if (students.length === 0) {
    return undefined;
  }
  let bestStudent = students[0]; 


  for (const student of students) {
    if (getAverageGrade(student) > getAverageGrade(bestStudent)) { 
      bestStudent = student;
    }
  }
  return bestStudent;
}
function printStudent(student: Student): void {
  console.log(student.id, student.name, student.age, student.grades);
}  
console.log(getAverageGrade(students[0]));
console.log( getActiveStudents()); 
console.log(findStudentById(2));
console.log(getBestStudent());
printStudent(students[0]);   
//Интернет-магазин - не разобрался - не стал делать