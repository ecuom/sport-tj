/*
  Список видео. Чтобы поменять название или порядок — правим только здесь.
  Каждое видео: title и источник:
    file: "videos/имя.mp4"   — файл лежит рядом с сайтом
    yt:   "ID_ролика"        — видео на YouTube (по ссылке «для всех, у кого есть ссылка»)
*/
window.CATEGORIES = [
  {
    id: "warm", title: "Разминка", img: "img/warm.jpg", pos: "50% 30%",
    videos: [
      { title: "Утренняя зарядка", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/utrennyaya-zaryadka.mp4" },
      { title: "Зарядка", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/zaryadka.mp4" },
      { title: "Мягкая разминка", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/myagkaya-razminka.mp4" }
    ]
  },
  {
    id: "back", title: "Спина и шея", img: "img/yoga.jpg", pos: "50% 35%",
    videos: [
      { title: "Здоровая спина", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/zdorovaya-spina.mp4" },
      { title: "Осанка", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/osanka.mp4" },
      { title: "Шейно-воротниковая зона", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/sheya.mp4" }
    ]
  },
  {
    id: "stretch", title: "Растяжка", img: "img/stretch.jpg", pos: "60% 30%",
    videos: [
      { title: "Растяжка", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/rastyazhka.mp4" },
      { title: "Вечерняя растяжка", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/vechernyaya-rastyazhka.mp4" },
      { title: "Пилатес", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/pilates.mp4" }
    ]
  },
  {
    id: "core", title: "Таз и суставы", img: "img/core.jpg", pos: "70% 30%",
    videos: [
      { title: "Тазовое дно", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/tazovoe-dno.mp4" },
      { title: "Тазобедренные суставы", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/tbs.mp4" },
      { title: "Тазобедренные суставы, часть 2", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/tbs1.mp4" },
      { title: "Тазобедренные суставы, ягодицы", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/tbs2.mp4" }
    ]
  },
  {
    id: "power", title: "С гантелями", img: "img/dumb.jpg", pos: "50% 25%",
    videos: [
      { title: "Силовая", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/silovaya.mp4" },
      { title: "Подтянутые ручки", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/ruchki.mp4" },
      { title: "Силовая для ягодиц", file: "https://github.com/ecuom/sport-tj/releases/download/v1.0.0/silovaya-yagoditsy.mp4" }
    ]
  }
];
