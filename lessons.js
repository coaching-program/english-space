// Общий каталог уроков по возрастам, уровням и сквозным темам + база учеников EnglishSpace
// Возрастные группы: "5-7 лет", "8-10 лет", "11-14 лет", "15-18 лет", "Взрослые (18+)"
// Уровни: "Starter", "A1", "A2", "B1", "B2", "C1"

window.LESSON_CATALOG = [
  {
    id: "starter-1",
    ageGroup: "11-14 лет",
    level: "Starter",
    topic: "Знакомство и о себе",
    number: 1,
    title: "Starter Lesson 1: Hi! I am...",
    subtitle: "Глагол to be (I am / It is), первые US-фразы и цифры 1-12",
    duration: "50 мин",
    file: "lessons/catalog/starter_lesson_1_v3.html",
    homework: "Выучить и записать голосовое по рассказу Сэма (Слайд 7) + написать 3 предложения про себя."
  },
  {
    id: "starter-2",
    ageGroup: "11-14 лет",
    level: "Starter",
    topic: "Семья и друзья",
    number: 2,
    title: "Starter Lesson 2: He & She - My Squad",
    subtitle: "Глагол to be (He is / She is), слова-описания и US-фразы",
    duration: "50 мин",
    file: "lessons/catalog/starter_lesson_2_v2.html",
    homework: "Выучить и записать голосовое со Слайда 7 + написать 4 предложения (2 с He is и 2 с She is)."
  }
];

window.PLATFORM_STUDENTS = [
  {
    id: "andrey",
    fullName: "Андрей",
    age: "12",
    level: "Starter",
    country: "Россия",
    city: "Москва",
    timezone: "МСК +0",
    parentPhone: "",
    parentName: "",
    grade: "",
    goals: "",
    notes: "",
    color: "from-indigo-500 to-blue-600"
  },
  {
    id: "sofia",
    fullName: "Софья",
    age: "",
    level: "A1",
    country: "Россия",
    city: "Москва",
    timezone: "МСК +0",
    parentPhone: "",
    parentName: "",
    grade: "",
    goals: "",
    notes: "",
    color: "from-pink-500 to-rose-500"
  }
];

window.STUDENT_ASSIGNMENTS = {
  andrey: ["starter-2"]
};
