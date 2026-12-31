import { Lang, ModuleId } from '../types';

export interface ModulePreviewData {
  id: ModuleId;
  title: string;
  description: string;
  meta: string;
  previewHeading: string;
  previewItems: { label: string; value: string; note?: string }[];
}

export interface TranslationContent {
  header: {
    toDemo: string;
    fontScaleLabel: string;
    fontSmaller: string;
    fontDefault: string;
    fontLarger: string;
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
    ctaScroll: string;
  };
  demoBlock: {
    betaTag: string;
    betaText: string;
    openDemoLink: string;
    loginLabel: string;
    loginValue: string;
    passwordLabel: string;
    passwordValue: string;
    copyAction: string;
    copiedLabel: string;
  };
  modules: {
    section1Title: string;
    section2Title: string;
    section1: ModulePreviewData[];
    section2: ModulePreviewData[];
    openPlatformButton: string;
    closePreview: string;
    previewBadge: string;
  };
  bottom: {
    ericTitle: string;
    ericDesc: string;
    ericAction: string;
    platformsTitle: string;
    platformsDesc: string;
    techTitle: string;
    techDesc: string;
    techPortalAction: string;
  };
  footer: {
    privacy: string;
    terms: string;
    support: string;
    domain: string;
    attribution: string;
  };
  ericDrawer: {
    title: string;
    subtitle: string;
    examplesTitle: string;
    examples: { query: string; reply: string; targetModule: ModuleId; targetLabel: string }[];
    inputPlaceholder: string;
    sendButton: string;
    openModuleAction: string;
    close: string;
    customReplyPrefix: string;
  };
  modals: {
    close: string;
    privacy: {
      title: string;
      paragraphs: string[];
    };
    terms: {
      title: string;
      paragraphs: string[];
    };
    support: {
      title: string;
      intro: string;
      channels: { label: string; value: string }[];
      formTitle: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      sendButton: string;
      sentConfirm: string;
    };
  };
  bgFallbackNotice: string;
}

export const TRANSLATIONS: Record<Lang, TranslationContent> = {
  ru: {
    header: {
      toDemo: 'К демо',
      fontScaleLabel: 'Размер шрифта',
      fontSmaller: 'Уменьшить шрифт',
      fontDefault: 'Обычный шрифт',
      fontLarger: 'Увеличить шрифт',
    },
    hero: {
      title: 'ZION.CITY',
      subtitle: 'одно окно для жизни, общения и бизнеса',
      description:
        'Заменяет десяток разрозненных приложений: семейный чат, новости, личный архив документов, магазины, запись на услуги и CRM для вашей компании в одном защищённом пространстве со встроенным ИИ-помощником.',
      ctaScroll: 'Открыть демо версию',
    },
    demoBlock: {
      betaTag: 'БЕТА',
      betaText: 'Сейчас открыт свободный тест веб-версии. Регистрация не нужна — демо-кабинет уже заполнен.',
      openDemoLink: 'Открыть демо версию',
      loginLabel: 'Логин',
      loginValue: 'demo',
      passwordLabel: 'Пароль',
      passwordValue: 'demo',
      copyAction: 'Копировать',
      copiedLabel: 'Скопировано',
    },
    modules: {
      section1Title: 'Для жизни и общения',
      section2Title: 'Для дела и покупок',
      openPlatformButton: 'Перейти на zioncity.app',
      closePreview: 'Закрыть',
      previewBadge: 'Предпросмотр раздела',
      section1: [
        {
          id: 'family',
          title: 'Семья',
          description: 'Семейное древо, закрытый чат и общий календарь.',
          meta: '4 участника · 2 события',
          previewHeading: 'Семейное пространство',
          previewItems: [
            { label: 'Семейный чат', value: '3 новых сообщения', note: 'Елена: «В субботу к 12:00 едем к родителям»' },
            { label: 'Состав семьи', value: '4 участника', note: 'Алексей, Елена, Дамир, Нина Викторовна' },
            { label: 'Ближайшее событие', value: 'Сб, 12:00', note: 'Семейный обед · ул. Достык, 48' },
          ],
        },
        {
          id: 'news',
          title: 'Новости',
          description: 'Ваша лента, каналы и видео без лишнего шума.',
          meta: '3 публикации',
          previewHeading: 'Персональная лента',
          previewItems: [
            { label: 'Городской вестник', value: '25 мин назад', note: 'Обновлённое расписание веломаршрутов и парковых зон' },
            { label: 'Клуб предпринимателей', value: '2 часа назад', note: 'Прямая онлайн-запись для малых мастерских без комиссий' },
            { label: 'D.I.O.S. Видеожурнал', value: 'Вчера', note: 'Обзор клиента для Mac, Windows и Linux (4 мин)' },
          ],
        },
        {
          id: 'journal',
          title: 'Журнал',
          description: 'Личный блог и сейф для документов.',
          meta: '4 документа в сейфе',
          previewHeading: 'Личные записи и зашифрованный сейф',
          previewItems: [
            { label: 'Личные документы', value: '4 файла (E2E)', note: 'Удостоверение, договор на квартиру, медполис, гарантия' },
            { label: 'Последняя заметка', value: 'Сегодня, 08:40', note: 'План на неделю и список дел по компании' },
            { label: 'Защита архива', value: 'Сквозное шифрование', note: 'Ключи доступа хранятся на устройстве пользователя' },
          ],
        },
        {
          id: 'goodwill',
          title: 'Добрая Воля',
          description: 'События, группы и инициативы рядом.',
          meta: '3 инициативы рядом',
          previewHeading: 'Инициативы сообщества',
          previewItems: [
            { label: 'Высадка саженцев', value: '34 участника', note: 'Воскресенье, 10:00 · Центральный сквер' },
            { label: 'Сбор тёплых вещей', value: '19 участников', note: 'Ежедневно 10:00–19:00 · адресная передача' },
            { label: 'Урок цифровой безопасности', value: '14 участников', note: 'Среда, 15:00 · для старшего поколения' },
          ],
        },
      ],
      section2: [
        {
          id: 'organizations',
          title: 'Организации',
          description: 'Профиль компании, команда, задачи и CRM.',
          meta: '4 сделки · 3 задачи',
          previewHeading: 'ТОО «ТехноДом Сервис» · CRM',
          previewItems: [
            { label: 'ТОО «Арман Логистик»', value: '840 000 ₸', note: 'Стадия: согласование счёта' },
            { label: 'Сеть кофеен «Зерно»', value: '420 000 ₸', note: 'Стадия: в работе' },
            { label: 'Команда и задачи', value: '8 сотрудников', note: '3 текущие задачи на этой неделе' },
          ],
        },
        {
          id: 'things',
          title: 'Вещи',
          description: 'Свой магазин, покупки, продажи и учёт имущества.',
          meta: '5 позиций в каталоге',
          previewHeading: 'Витрина и личный учёт',
          previewItems: [
            { label: 'Кофемашина Delonghi', value: '165 000 ₸', note: 'Витрина · Центр, самовывоз' },
            { label: 'Детский велосипед 20"', value: '45 000 ₸', note: 'Витрина · Бостандыкский р-н' },
            { label: 'MacBook Pro 14"', value: 'В учёте', note: 'Серийный номер и гарантия в сейфе' },
          ],
        },
        {
          id: 'services',
          title: 'Сервисы',
          description: 'Поиск услуг рядом и онлайн-запись.',
          meta: '3 мастера рядом',
          previewHeading: 'Запись на услуги рядом',
          previewItems: [
            { label: 'Мастерская «Колесо Сервис»', value: 'от 8 000 ₸', note: '1,2 км · окна: сегодня 16:00, завтра 11:00' },
            { label: 'Барбершоп «Северный»', value: '6 500 ₸', note: '600 м · окно сегодня в 18:30' },
            { label: 'Юридическое бюро «Право и Дело»', value: '15 000 ₸', note: 'Онлайн или офис в центре' },
          ],
        },
        {
          id: 'finance',
          title: 'Финансы',
          description: 'Кошелёк и прямые расчёты внутри платформы.',
          meta: 'Баланс 245 000 ₸',
          previewHeading: 'Кошелёк и история операций',
          previewItems: [
            { label: 'Доступный баланс', value: '245 000 ₸', note: 'Прямые расчёты без скрытых комиссий' },
            { label: 'ТОО «ТехноДом Сервис»', value: '+185 000 ₸', note: 'Выплата за проект · вчера' },
            { label: 'Клиника «МедЛайн»', value: '-12 000 ₸', note: 'Предоплата за приём · сегодня' },
          ],
        },
      ],
    },
    bottom: {
      ericTitle: 'Помощник ERIC',
      ericDesc: 'Отвечает на вопросы и помогает управлять разделами обычным текстом.',
      ericAction: 'Открыть примеры команд',
      platformsTitle: 'Где работает',
      platformsDesc: 'В браузере, на iPhone (App Store) и в программе D.I.O.S. для Mac, Windows и Linux.',
      techTitle: 'О технологии',
      techDesc: 'Архитектура Web 4.0, сквозное шифрование и децентрализованная сеть Reticulum.',
      techPortalAction: 'Открыть портал технологий',
    },
    footer: {
      privacy: 'Политика конфиденциальности',
      terms: 'Условия использования',
      support: 'Поддержка',
      domain: 'zioncity.app',
      attribution: 'Intelligent Business Systems® 2026',
    },
    ericDrawer: {
      title: 'Помощник ERIC',
      subtitle: 'Пишите простым языком — ERIC найдёт нужные данные или подскажет раздел.',
      examplesTitle: 'Примеры запросов обычным текстом',
      examples: [
        {
          query: 'Что запланировано в семейном календаре на этой неделе?',
          reply: 'На этой неделе два события: в субботу в 12:00 семейный обед у родителей, в воскресенье в 10:30 визит к стоматологу для Дамира.',
          targetModule: 'family',
          targetLabel: 'Предпросмотр «Семья»',
        },
        {
          query: 'Покажи документы в моём сейфе и сроки действия',
          reply: 'В сейфе раздела «Журнал» сохранены 4 файла в зашифрованном виде: удостоверение личности, договор на квартиру, медполис и гарантия на технику.',
          targetModule: 'journal',
          targetLabel: 'Предпросмотр «Журнал»',
        },
        {
          query: 'Какие активные сделки сейчас в CRM нашей компании?',
          reply: 'В модуле «Организации» 4 активные сделки на общую сумму 1 870 000 ₸. Ближайшая к закрытию — поставка оборудования для ТОО «Арман Логистик».',
          targetModule: 'organizations',
          targetLabel: 'Предпросмотр «Организации»',
        },
        {
          query: 'Запиши меня на шиномонтаж или техосмотр рядом',
          reply: 'В разделе «Сервисы» есть свободные окна сегодня в 16:00 и завтра в 11:00 у мастерской «Колесо Сервис» в 1,2 км от вас.',
          targetModule: 'services',
          targetLabel: 'Предпросмотр «Сервисы»',
        },
      ],
      inputPlaceholder: 'Напишите вопрос помощнику ERIC...',
      sendButton: 'Спросить',
      openModuleAction: 'Открыть раздел',
      close: 'Закрыть',
      customReplyPrefix: 'Запрос обработан в демо-режиме:',
    },
    modals: {
      close: 'Закрыть',
      privacy: {
        title: 'Политика конфиденциальности',
        paragraphs: [
          'ZION.CITY строится по принципу минимизации данных: переписки в модуле «Семья» и документы в «Журнале» не используются для таргетированной рекламы и не передаются сторонним брокерам.',
          'На этой странице-презентации выбранный язык и размер шрифта сохраняются локально только в localStorage вашего устройства.',
          'При переходе на платформу zioncity.app вы самостоятельно управляете приватностью профиля, документов и публикаций.',
        ],
      },
      terms: {
        title: 'Условия использования',
        paragraphs: [
          'Платформа ZION.CITY находится на этапе открытого бета-тестирования. Для быстрого входа в тестовую веб-версию на zioncity.app доступны учётные данные demo / demo.',
          'Все демо-сценарии, балансы и заявки на тестовом стенде носят ознакомительный характер.',
          'Разработка и сопровождение платформы осуществляется командой Intelligent Business Systems® (2026).',
        ],
      },
      support: {
        title: 'Поддержка пользователей',
        intro: 'Если у вас есть вопросы по работе бета-версии, подключению компании или приложению D.I.O.S., свяжитесь с командой напрямую.',
        channels: [
          { label: 'Веб-платформа', value: 'zioncity.app' },
          { label: 'Разработчик', value: 'Intelligent Business Systems®' },
          { label: 'Telegram для связи', value: 'https://t.me/AllexMaster' },
        ],
        formTitle: 'Быстрое обращение',
        emailPlaceholder: 'Ваш email или @telegram',
        messagePlaceholder: 'Опишите вопрос обычными словами',
        sendButton: 'Отправить сообщение',
        sentConfirm: 'Сообщение зафиксировано в демо-форме. Для оперативного ответа напишите в Telegram @AllexMaster.',
      },
    },
    bgFallbackNotice:
      'Локальный файл ZION.CITY.jpg не найден. Прикрепите или поместите изображение в /public/ZION.CITY.jpg.',
  },
  kk: {
    header: {
      toDemo: 'Демоға',
      fontScaleLabel: 'Қаріп өлшемі',
      fontSmaller: 'Қаріпті кішірейту',
      fontDefault: 'Қалыпты қаріп',
      fontLarger: 'Қаріпті үлкейту',
    },
    hero: {
      title: 'ZION.CITY',
      subtitle: 'өмір, қарым-қатынас және бизнес үшін бірыңғай терезе',
      description:
        'Ондаған бөлек қосымшаны алмастырады: отбасылық чат, жаңалықтар, жеке құжаттар мұрағаты, дүкендер, қызметтерге жазылу және компанияңызға арналған CRM — кіріктірілген ЖИ-көмекшісі бар бір қорғалған кеңістікте.',
      ctaScroll: 'Демо нұсқасын ашу',
    },
    demoBlock: {
      betaTag: 'БЕТА',
      betaText: 'Қазір веб-нұсқаның ашық тесті қолжетімді. Тіркелу қажет емес — демо-кабинет дайын тұр.',
      openDemoLink: 'Демо нұсқасын ашу',
      loginLabel: 'Логин',
      loginValue: 'demo',
      passwordLabel: 'Құпиясөз',
      passwordValue: 'demo',
      copyAction: 'Көшіру',
      copiedLabel: 'Көшірілді',
    },
    modules: {
      section1Title: 'Өмір және қарым-қатынас үшін',
      section2Title: 'Іс және сауда үшін',
      openPlatformButton: 'zioncity.app сайтына өту',
      closePreview: 'Жабу',
      previewBadge: 'Бөлімді алдын ала қарау',
      section1: [
        {
          id: 'family',
          title: 'Отбасы',
          description: 'Отбасылық шежіре, жабық чат және ортақ күнтізбе.',
          meta: '4 қатысушы · 2 оқиға',
          previewHeading: 'Отбасылық кеңістік',
          previewItems: [
            { label: 'Отбасылық чат', value: '3 жаңа хабарлама', note: 'Елена: «Сенбі 12:00-де ата-анамызға барамыз»' },
            { label: 'Отбасы құрамы', value: '4 қатысушы', note: 'Алексей, Елена, Дамир, Нина Викторовна' },
            { label: 'Алдағы оқиға', value: 'Сб, 12:00', note: 'Отбасылық түскі ас · Достық көш., 48' },
          ],
        },
        {
          id: 'news',
          title: 'Жаңалықтар',
          description: 'Артық шусыз лента, арналар және бейнелер.',
          meta: '3 жарияланым',
          previewHeading: 'Жеке жаңалықтар лентасы',
          previewItems: [
            { label: 'Қала хабаршысы', value: '25 мин бұрын', note: 'Демалыс күндеріне арналған веложолдар кестесі' },
            { label: 'Кәсіпкерлер клубы', value: '2 сағат бұрын', note: 'Шеберханалар үшін делдалсыз онлайн-жазылу' },
            { label: 'D.I.O.S. Бейнежурналы', value: 'Кеше', note: 'Mac, Windows және Linux клиентіне шолу (4 мин)' },
          ],
        },
        {
          id: 'journal',
          title: 'Журнал',
          description: 'Жеке блог және құжаттарға арналған сейф.',
          meta: 'Сейфте 4 құжат',
          previewHeading: 'Жеке жазбалар және шифрланған сейф',
          previewItems: [
            { label: 'Жеке құжаттар', value: '4 файл (E2E)', note: 'Жеке куәлік, пәтер шарты, медполис, кепілдік' },
            { label: 'Соңғы жазба', value: 'Бүгін, 08:40', note: 'Апта жоспары және компания істері' },
            { label: 'Мұрағатты қорғау', value: 'Толық шифрлау', note: 'Кілттер пайдаланушы құрылғысында сақталады' },
          ],
        },
        {
          id: 'goodwill',
          title: 'Ізгі Ниет',
          description: 'Жақын маңдағы оқиғалар, топтар және бастамалар.',
          meta: '3 белсенді бастама',
          previewHeading: 'Қоғамдастық бастамалары',
          previewItems: [
            { label: 'Көшет отырғызу', value: '34 қатысушы', note: 'Жексенбі, 10:00 · Орталық саябақ' },
            { label: 'Жылы киім жинау', value: '19 қатысушы', note: 'Күн сайын 10:00–19:00 · тікелей тапсыру' },
            { label: 'Цифрлық қауіпсіздік сабағы', value: '14 қатысушы', note: 'Сәрсенбі, 15:00 · аға буын үшін' },
          ],
        },
      ],
      section2: [
        {
          id: 'organizations',
          title: 'Ұйымдар',
          description: 'Компания профилі, команда, тапсырмалар және CRM.',
          meta: '4 мәміле · 3 тапсырма',
          previewHeading: '«ТехноДом Сервис» ЖШС · CRM',
          previewItems: [
            { label: '«Арман Логистик» ЖШС', value: '840 000 ₸', note: 'Кезең: шотты келісу' },
            { label: '«Зерно» кофехана желісі', value: '420 000 ₸', note: 'Кезең: жұмыс үстінде' },
            { label: 'Команда және тапсырмалар', value: '8 қызметкер', note: 'Осы аптада 3 ағымдағы тапсырма' },
          ],
        },
        {
          id: 'things',
          title: 'Заттар',
          description: 'Өз дүкеніңіз, сатып алу, сату және мүлік есебі.',
          meta: 'Каталогта 5 тауар',
          previewHeading: 'Сөре және жеке мүлік есебі',
          previewItems: [
            { label: 'Delonghi кофемашинасы', value: '165 000 ₸', note: 'Сөре · Орталық, өзі әкету' },
            { label: 'Балалар велосипеді 20"', value: '45 000 ₸', note: 'Сөре · Бостандық ауд.' },
            { label: 'MacBook Pro 14"', value: 'Есепте тұр', note: 'Сериялық нөмірі сейфте сақталған' },
          ],
        },
        {
          id: 'services',
          title: 'Қызметтер',
          description: 'Жақын маңнан қызмет іздеу және онлайн-жазылу.',
          meta: 'Жақында 3 шебер',
          previewHeading: 'Жақын маңдағы қызметтерге жазылу',
          previewItems: [
            { label: '«Колесо Сервис» шеберханасы', value: '8 000 ₸ бастап', note: '1,2 км · бос уақыт: бүгін 16:00, ертең 11:00' },
            { label: '«Солтүстік» барбершопы', value: '6 500 ₸', note: '600 м · бүгін 18:30' },
            { label: '«Құқық және Іс» заң бюросы', value: '15 000 ₸', note: 'Онлайн немесе орталықтағы кеңсе' },
          ],
        },
        {
          id: 'finance',
          title: 'Қаржы',
          description: 'Платформа ішіндегі әмиян және тікелей есеп айырысу.',
          meta: 'Баланс 245 000 ₸',
          previewHeading: 'Әмиян және операциялар тарихы',
          previewItems: [
            { label: 'Қолжетімді баланс', value: '245 000 ₸', note: 'Жасырын комиссиясыз тікелей аударымдар' },
            { label: '«ТехноДом Сервис» ЖШС', value: '+185 000 ₸', note: 'Жоба үшін төлем · кеше' },
            { label: '«МедЛайн» емханасы', value: '-12 000 ₸', note: 'Қабылдауға алдын ала төлем · бүгін' },
          ],
        },
      ],
    },
    bottom: {
      ericTitle: 'ERIC көмекшісі',
      ericDesc: 'Сұрақтарға жауап береді және бөлімдерді қарапайым мәтінмен басқаруға көмектеседі.',
      ericAction: 'Команда үлгілерін ашу',
      platformsTitle: 'Қайда жұмыс істейді',
      platformsDesc: 'Браузерде, iPhone-да (App Store) және Mac, Windows, Linux үшін D.I.O.S. бағдарламасында.',
      techTitle: 'Технология туралы',
      techDesc: 'Web 4.0 архитектурасы, толық шифрлау және Reticulum орталықтандырылмаған желісі.',
      techPortalAction: 'Технологиялар порталын ашу',
    },
    footer: {
      privacy: 'Құпиялылық саясаты',
      terms: 'Пайдалану шарттары',
      support: 'Қолдау қызметі',
      domain: 'zioncity.app',
      attribution: 'Intelligent Business Systems® 2026',
    },
    ericDrawer: {
      title: 'ERIC көмекшісі',
      subtitle: 'Қарапайым тілмен жазыңыз — ERIC қажетті деректерді табады немесе бөлімді көрсетеді.',
      examplesTitle: 'Қарапайым мәтінмен сұраныс үлгілері',
      examples: [
        {
          query: 'Осы аптада отбасылық күнтізбеде не жоспарланған?',
          reply: 'Осы аптада екі оқиға бар: сенбі 12:00-де ата-анамызда отбасылық түскі ас, жексенбі 10:30-да Дамирдің тіс дәрігеріне жазылуы.',
          targetModule: 'family',
          targetLabel: '«Отбасы» алдын ала қарау',
        },
        {
          query: 'Сейфімдегі құжаттарды көрсет',
          reply: '«Журнал» бөлімінің сейфінде шифрланған күйде 4 файл сақталған: жеке куәлік, пәтер шарты, медициналық сақтандыру және кепілдік талоны.',
          targetModule: 'journal',
          targetLabel: '«Журнал» алдын ала қарау',
        },
        {
          query: 'Компаниямыздың CRM жүйесінде қандай белсенді мәмілелер бар?',
          reply: '«Ұйымдар» модулінде жалпы сомасы 1 870 000 ₸ болатын 4 белсенді мәміле бар. Ең жақыны — «Арман Логистик» ЖШС-не жабдық жеткізу.',
          targetModule: 'organizations',
          targetLabel: '«Ұйымдар» алдын ала қарау',
        },
        {
          query: 'Маңайдағы дөңгелек жөндеуге немесе тексеруге жаз',
          reply: '«Қызметтер» бөлімінде 1,2 км жердегі «Колесо Сервис» шеберханасында бүгін 16:00-ге және ертең 11:00-ге бос орын бар.',
          targetModule: 'services',
          targetLabel: '«Қызметтер» алдын ала қарау',
        },
      ],
      inputPlaceholder: 'ERIC көмекшісіне сұрақ жазыңыз...',
      sendButton: 'Сұрау',
      openModuleAction: 'Бөлімді ашу',
      close: 'Жабу',
      customReplyPrefix: 'Сұраныс демо-режимде өңделді:',
    },
    modals: {
      close: 'Жабу',
      privacy: {
        title: 'Құпиялылық саясаты',
        paragraphs: [
          'ZION.CITY деректерді барынша азайту қағидатына негізделген: «Отбасы» модуліндегі хаттар мен «Журналдағы» құжаттар жарнама үшін пайдаланылмайды.',
          'Бұл таныстыру бетінде таңдалған тіл мен қаріп өлшемі тек құрылғыңыздың localStorage жадында сақталады.',
        ],
      },
      terms: {
        title: 'Пайдалану шарттары',
        paragraphs: [
          'ZION.CITY платформасы ашық бета-тестілеу кезеңінде. zioncity.app сайтындағы сынақ нұсқасына кіру үшін demo / demo деректерін пайдаланыңыз.',
          'Платформаны Intelligent Business Systems® (2026) командасы әзірлейді және қолдайды.',
        ],
      },
      support: {
        title: 'Пайдаланушыларды қолдау',
        intro: 'Бета-нұсқа, компанияны қосу немесе D.I.O.S. бағдарламасы бойынша сұрақтарыңыз болса, командамен тікелей байланысыңыз.',
        channels: [
          { label: 'Веб-платформа', value: 'zioncity.app' },
          { label: 'Әзірлеуші', value: 'Intelligent Business Systems®' },
          { label: 'Байланыс Telegram', value: 'https://t.me/AllexMaster' },
        ],
        formTitle: 'Жылдам хабарлама',
        emailPlaceholder: 'Сіздің email немесе @telegram',
        messagePlaceholder: 'Сұрағыңызды қарапайым сөздермен жазыңыз',
        sendButton: 'Хабарлама жіберу',
        sentConfirm: 'Хабарлама демо-нысанда тіркелді. Жедел жауап алу үшін Telegram @AllexMaster арқылы жазыңыз.',
      },
    },
    bgFallbackNotice:
      'Жергілікті ZION.CITY.jpg файлы табылмады. Суретті /public/ZION.CITY.jpg жолына орналастырыңыз.',
  },
  en: {
    header: {
      toDemo: 'To demo',
      fontScaleLabel: 'Font size',
      fontSmaller: 'Decrease font size',
      fontDefault: 'Default font size',
      fontLarger: 'Increase font size',
    },
    hero: {
      title: 'ZION.CITY',
      subtitle: 'one window for life, communication, and business',
      description:
        'Replaces a dozen scattered apps: family chat, news, personal document vault, shops, service booking, and company CRM in one protected workspace with a built-in AI assistant.',
      ctaScroll: 'Open demo version',
    },
    demoBlock: {
      betaTag: 'BETA',
      betaText: 'Open web beta is live now. No registration required — the demo workspace is already filled.',
      openDemoLink: 'Open demo version',
      loginLabel: 'Login',
      loginValue: 'demo',
      passwordLabel: 'Password',
      passwordValue: 'demo',
      copyAction: 'Copy',
      copiedLabel: 'Copied',
    },
    modules: {
      section1Title: 'For life and communication',
      section2Title: 'For work and shopping',
      openPlatformButton: 'Go to zioncity.app',
      closePreview: 'Close',
      previewBadge: 'Module preview',
      section1: [
        {
          id: 'family',
          title: 'Family',
          description: 'Family tree, private chat, and shared calendar.',
          meta: '4 members · 2 events',
          previewHeading: 'Family Space',
          previewItems: [
            { label: 'Family Chat', value: '3 new messages', note: 'Elena: "Visiting parents this Saturday at 12:00"' },
            { label: 'Family Tree', value: '4 members', note: 'Alexey, Elena, Damir, Nina Viktorovna' },
            { label: 'Next Event', value: 'Sat, 12:00', note: 'Family lunch · 48 Dostyk St' },
          ],
        },
        {
          id: 'news',
          title: 'News',
          description: 'Your feed, channels, and videos without noise.',
          meta: '3 stories',
          previewHeading: 'Personal Feed',
          previewItems: [
            { label: 'City Herald', value: '25m ago', note: 'Updated weekend cycling routes and park schedule' },
            { label: 'Founders Club', value: '2h ago', note: 'Direct online booking for local workshops without fees' },
            { label: 'D.I.O.S. Video Journal', value: 'Yesterday', note: 'Desktop client walkthrough for Mac, Windows & Linux (4 min)' },
          ],
        },
        {
          id: 'journal',
          title: 'Journal',
          description: 'Personal blog and encrypted document vault.',
          meta: '4 files in vault',
          previewHeading: 'Personal Notes & Encrypted Vault',
          previewItems: [
            { label: 'Personal Documents', value: '4 files (E2E)', note: 'National ID, apartment deed, medical policy, warranty' },
            { label: 'Latest Note', value: 'Today, 08:40', note: 'Weekly checklist and company priorities' },
            { label: 'Archive Security', value: 'End-to-end encrypted', note: 'Access keys remain on the user device' },
          ],
        },
        {
          id: 'goodwill',
          title: 'Goodwill',
          description: 'Local events, groups, and community initiatives.',
          meta: '3 nearby initiatives',
          previewHeading: 'Community Initiatives',
          previewItems: [
            { label: 'Tree Planting', value: '34 participants', note: 'Sunday, 10:00 · Central Square' },
            { label: 'Warm Clothing Drive', value: '19 participants', note: 'Daily 10:00–19:00 · direct handover' },
            { label: 'Digital Safety Class', value: '14 participants', note: 'Wednesday, 15:00 · for seniors' },
          ],
        },
      ],
      section2: [
        {
          id: 'organizations',
          title: 'Organizations',
          description: 'Company profile, team, tasks, and CRM.',
          meta: '4 deals · 3 tasks',
          previewHeading: 'TechnoDom Service LLP · CRM',
          previewItems: [
            { label: 'Arman Logistic LLP', value: '840,000 ₸', note: 'Stage: invoice review' },
            { label: 'Zerno Coffee Chain', value: '420,000 ₸', note: 'Stage: in progress' },
            { label: 'Team & Tasks', value: '8 members', note: '3 active tasks this week' },
          ],
        },
        {
          id: 'things',
          title: 'Things',
          description: 'Your storefront, buying, selling, and asset ledger.',
          meta: '5 items listed',
          previewHeading: 'Storefront & Personal Inventory',
          previewItems: [
            { label: 'Delonghi Coffee Machine', value: '165,000 ₸', note: 'Storefront · Downtown pickup' },
            { label: 'Kids Bicycle 20"', value: '45,000 ₸', note: 'Storefront · Bostandyk District' },
            { label: 'MacBook Pro 14"', value: 'In ledger', note: 'Serial number & warranty stored in vault' },
          ],
        },
        {
          id: 'services',
          title: 'Services',
          description: 'Nearby service discovery and online booking.',
          meta: '3 nearby providers',
          previewHeading: 'Nearby Service Booking',
          previewItems: [
            { label: 'Koleso Service Workshop', value: 'from 8,000 ₸', note: '1.2 km · slots: today 16:00, tomorrow 11:00' },
            { label: 'Severny Barbershop', value: '6,500 ₸', note: '600 m · slot today at 18:30' },
            { label: 'Pravo & Delo Legal Bureau', value: '15,000 ₸', note: 'Online or Downtown office' },
          ],
        },
        {
          id: 'finance',
          title: 'Finance',
          description: 'Wallet and direct settlements inside the platform.',
          meta: 'Balance 245,000 ₸',
          previewHeading: 'Wallet & Transaction History',
          previewItems: [
            { label: 'Available Balance', value: '245,000 ₸', note: 'Direct settlements without hidden fees' },
            { label: 'TechnoDom Service LLP', value: '+185,000 ₸', note: 'Project payout · yesterday' },
            { label: 'MedLine Clinic', value: '-12,000 ₸', note: 'Appointment prepayment · today' },
          ],
        },
      ],
    },
    bottom: {
      ericTitle: 'ERIC Assistant',
      ericDesc: 'Answers questions and helps manage sections using plain text.',
      ericAction: 'View command examples',
      platformsTitle: 'Where it runs',
      platformsDesc: 'In your browser, on iPhone (App Store), and via the D.I.O.S. desktop app for Mac, Windows, and Linux.',
      techTitle: 'About tech',
      techDesc: 'Web 4.0 architecture, end-to-end encryption, and the decentralized Reticulum network.',
      techPortalAction: 'Open technology portal',
    },
    footer: {
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      support: 'Support',
      domain: 'zioncity.app',
      attribution: 'Intelligent Business Systems® 2026',
    },
    ericDrawer: {
      title: 'ERIC Assistant',
      subtitle: 'Write in plain language — ERIC finds records or highlights the right module.',
      examplesTitle: 'Plain-text query examples',
      examples: [
        {
          query: 'What is on the family calendar this week?',
          reply: 'Two events are scheduled: Saturday at 12:00 family lunch at parents’ home, and Sunday at 10:30 dentist appointment for Damir.',
          targetModule: 'family',
          targetLabel: 'Preview "Family"',
        },
        {
          query: 'Show documents stored in my vault',
          reply: 'Your Journal vault contains 4 encrypted files: national ID scan, apartment purchase deed, family medical policy, and laptop warranty.',
          targetModule: 'journal',
          targetLabel: 'Preview "Journal"',
        },
        {
          query: 'Which active deals are in our company CRM right now?',
          reply: 'There are 4 active deals totaling 1,870,000 ₸ in Organizations. Nearest to closing: equipment delivery for Arman Logistic LLP.',
          targetModule: 'organizations',
          targetLabel: 'Preview "Organizations"',
        },
        {
          query: 'Book a nearby tire or car inspection slot',
          reply: 'In Services, Koleso Service (1.2 km away) has open slots today at 16:00 and tomorrow at 11:00.',
          targetModule: 'services',
          targetLabel: 'Preview "Services"',
        },
      ],
      inputPlaceholder: 'Ask ERIC a question in plain text...',
      sendButton: 'Ask',
      openModuleAction: 'Preview module',
      close: 'Close',
      customReplyPrefix: 'Processed in demo mode:',
    },
    modals: {
      close: 'Close',
      privacy: {
        title: 'Privacy Policy',
        paragraphs: [
          'ZION.CITY follows strict data minimization: chats in Family and files in Journal are never scanned for targeted advertising or sold to third parties.',
          'On this welcome page, selected language and font scale preferences are stored solely in your device localStorage.',
        ],
      },
      terms: {
        title: 'Terms of Use',
        paragraphs: [
          'ZION.CITY is currently in open web beta. Use demo / demo credentials at zioncity.app for instant exploration.',
          'Developed and maintained by Intelligent Business Systems® (2026).',
        ],
      },
      support: {
        title: 'User Support',
        intro: 'Have questions about the web beta, onboarding a company, or the D.I.O.S. desktop client? Reach out directly.',
        channels: [
          { label: 'Web platform', value: 'zioncity.app' },
          { label: 'Developer', value: 'Intelligent Business Systems®' },
          { label: 'Telegram', value: 'https://t.me/AllexMaster' },
        ],
        formTitle: 'Quick inquiry',
        emailPlaceholder: 'Your email or @telegram',
        messagePlaceholder: 'Describe your question in plain words',
        sendButton: 'Send message',
        sentConfirm: 'Inquiry recorded in demo form. For immediate assistance, message @AllexMaster on Telegram.',
      },
    },
    bgFallbackNotice:
      'Local file ZION.CITY.jpg not found. Please attach or place the image at /public/ZION.CITY.jpg.',
  },
};
