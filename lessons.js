// Общий каталог уроков по уровням + база учеников платформы EnglishSpace
// Чтобы добавить новый урок на GitHub постоянно:
// 1. Загрузите HTML-файл в папку lessons/catalog/
// 2. Добавьте объект урока в window.LESSON_CATALOG ниже с нужным уровнем:
//    "Starter", "A1", "A2", "B1", "B2", "C1"

window.LESSON_CATALOG = [
  {
    id: "starter-1",
    level: "Starter",
    number: 1,
    title: "Starter Lesson 1: Hi! I am...",
    subtitle: "Глагол to be (I am / It is), первые US-фразы и цифры 1-12",
    duration: "50 мин",
    file: "lessons/andrey/starter_lesson_1.html",
    homework: "Выучить и записать голосовое по рассказу Сэма (Слайд 7) + написать 3 предложения про себя."
  }
  // Пример добавления нового урока в общий каталог:
  // ,{
  //   id: "starter-2",
  //   level: "Starter",
  //   number: 2,
  //   title: "Starter Lesson 2: You are / He is / She is",
  //   subtitle: "Знакомство с друзьями и базовые прилагательные",
  //   duration: "50 мин",
  //   file: "lessons/catalog/starter_lesson_2.html",
  //   homework: "Написать 5 предложений про друзей"
  // }
];

// Начальный список учеников (вы также можете добавлять и редактировать учеников прямо на платформе):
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

// Назначенные уроки по умолчанию (пусто - учитель сам выбирает урок из каталога перед занятием):
window.STUDENT_ASSIGNMENTS = {};
