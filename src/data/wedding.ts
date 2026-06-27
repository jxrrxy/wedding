import type { EventDetail, ProgramItem, StoryPhoto } from "@/types";

export const wedding = {
  // Меняйте контент здесь: компоненты читают имена, дату, карту, тексты и программу из этого объекта.
  couple: {
    bride: "Нейрьян",
    groom: "Олжас",
    displayNames: "Олжас & Нейрьян"
  },
  dateIso: "2026-08-07T12:00:00+05:00",
  dateText: "7 августа 2026",
  dayText: "пятница",
  ceremonyTimeText: "12:00",
  receptionTimeText: "17:00",
  timeText: "12:00",
  dressCode: "Формальный дресс-код",
  rsvpDeadline: "до 15 июля",
  venue: {
    name: "Салтанат Сарайы",
    address: "Салтанат Сарайы",
    // Сюда можно поставить прямую ссылку 2ГИС или Google Maps для кнопки маршрута.
    mapRouteUrl: "https://2gis.kz/search/%D0%A1%D0%B0%D0%BB%D1%82%D0%B0%D0%BD%D0%B0%D1%82%20%D0%A1%D0%B0%D1%80%D0%B0%D0%B9%D1%8B",
    // Если нужен iframe карты, вставьте embed URL. Пустая строка оставит красивую статичную карту.
    mapEmbedUrl: ""
  },
  images: {
    hero: "/images/hero-anime-couple.png",
    childBride: "/images/child-bride.png",
    childGroom: "/images/child-groom.png",
    og: "/images/hero-anime-couple.png"
  },
  copy: {
    eyebrow: "Пригласительное письмо",
    heroPhrase: "Присоединяйтесь к нам на свадебную церемонию, где начнется новая глава нашей истории.",
    openButton: "Открыть приглашение",
    storyTitle: "История, которую хочется сохранить",
    storyText:
      "От первых детских улыбок до этого особенного дня путь стал нежной историей о любви, семье и людях, которые рядом.",
    infoTitle: "Детали торжества",
    countdownTitle: "До нашего дня осталось",
    programTitle: "Программа вечера",
    mapTitle: "Как добраться",
    rsvpTitle: "Подтвердите присутствие",
    rsvpText:
      "Пожалуйста, оставьте ответ до 15 июля. Данные сохраняются для организаторов в Google Sheets через подключенный webhook."
  },
  storyPhotos: [
    {
      title: "Нейрьян",
      caption: "Нежность, свет и улыбка, с которой начинается семейная история.",
      image: "/images/child-bride.png"
    },
    {
      title: "Олжас",
      caption: "Теплый характер, уверенность и радость, которую хочется разделить.",
      image: "/images/child-groom.png"
    }
  ] satisfies StoryPhoto[],
  eventDetails: [
    {
      label: "Дата",
      value: "7 августа 2026",
      helper: "пятница"
    },
    {
      label: "Время",
      value: "12:00 / 17:00",
      helper: "церемония и прием"
    },
    {
      label: "Место",
      value: "Салтанат Сарайы",
      helper: "место проведения"
    },
    {
      label: "Адрес",
      value: "Салтанат Сарайы",
      helper: "адрес площадки"
    },
    {
      label: "Дресс-код",
      value: "Formal",
      helper: "формальный стиль"
    }
  ] satisfies EventDetail[],
  program: [
    {
      time: "11:30",
      title: "Сбор гостей",
      description: "Встречаемся, знакомимся и настраиваемся на светлый день."
    },
    {
      time: "12:00",
      title: "Церемония",
      description: "Торжественный момент, ради которого мы собираем самых близких."
    },
    {
      time: "13:00",
      title: "Фотосессия",
      description: "Нежные кадры с гостями, цветами и первыми семейными улыбками."
    },
    {
      time: "17:00",
      title: "Банкет",
      description: "Прием, ужин, тосты, живые эмоции и теплая атмосфера."
    },
    {
      time: "19:00",
      title: "Первый танец",
      description: "Наша маленькая история в музыке и движении."
    },
    {
      time: "20:30",
      title: "Торт",
      description: "Сладкая кульминация вечера."
    },
    {
      time: "22:30",
      title: "Завершение",
      description: "Объятия, благодарности и светлые воспоминания."
    }
  ] satisfies ProgramItem[]
};
