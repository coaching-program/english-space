// Общий каталог уроков по уровням + назначенные уроки учеников
// Чтобы добавить новый урок в общий каталог на GitHub:
// 1. Загрузите HTML-файл урока в папку lessons/catalog/ (или lessons/andrey/, lessons/sofia/)
// 2. Добавьте объект урока в массив window.LESSON_CATALOG ниже с нужным уровнем:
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
  // Пример добавления новых уроков в общий каталог:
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
  // ,{
  //   id: "a1-1",
  //   level: "A1",
  //   number: 1,
  //   title: "A1 Lesson 1: Daily Routine",
  //   subtitle: "Present Simple и распорядок дня",
  //   duration: "50 мин",
  //   file: "lessons/catalog/a1_lesson_1.html",
  //   homework: "Рассказать про свой обычный день"
  // }
];

// Какие ID уроков из каталога закреплены за учениками по умолчанию:
window.STUDENT_ASSIGNMENTS = {
  andrey: ["starter-1"],
  sofia: []
};
