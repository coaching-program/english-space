// Реестр уроков платформы EnglishSpace
// Чтобы добавить новый урок на GitHub:
// 1. Загрузите HTML-файл урока в папку lessons/andrey/ или lessons/sofia/
// 2. Добавьте новый объект в массив нужного ученика ниже.

window.PLATFORM_LESSONS = {
  andrey: [
    {
      id: "andrey-lesson-1",
      number: 1,
      title: "Starter Lesson 1: Hi! I am...",
      subtitle: "Глагол to be (I am / It is), первые US-фразы и цифры 1-12",
      level: "Starter",
      duration: "50 мин",
      file: "lessons/andrey/starter_lesson_1.html",
      homework: "Выучить и записать голосовое по рассказу Сэма (Слайд 7) + написать 3 предложения про себя."
    }
    // Пример добавления второго урока:
    // ,{
    //   id: "andrey-lesson-2",
    //   number: 2,
    //   title: "Starter Lesson 2: You are / He is / She is",
    //   subtitle: "Знакомство с друзьями и базовые прилагательные",
    //   level: "Starter",
    //   duration: "50 мин",
    //   file: "lessons/andrey/starter_lesson_2.html",
    //   homework: "Описание домашнего задания"
    // }
  ],
  sofia: [
    // Добавьте первый HTML-урок для Софьи в папку lessons/sofia/ и пропишите его здесь:
    // {
    //   id: "sofia-lesson-1",
    //   number: 1,
    //   title: "Урок 1: Знакомство",
    //   subtitle: "Базовые фразы и диалоги",
    //   level: "A1",
    //   duration: "50 мин",
    //   file: "lessons/sofia/lesson_1.html",
    //   homework: "Домашнее задание к уроку 1"
    // }
  ]
};
