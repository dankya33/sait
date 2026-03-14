import React, { useMemo, useState } from "react";

export default function ProfOrientationSPB() {

  const theme = {
    bg: '#f6faf7',
    card: '#ffffff',
    dark: '#143d2b',
    mid: '#24543f',
    soft: '#dfeee5',
    accent: '#2f6b4f',
    text: '#183126',
    muted: '#5f7a6d',
  };

  const questions = [
    {
      text: 'Что тебе интереснее делать чаще всего?',
      options: [
        { text: 'Решать задачи, писать код, разбираться в технологиях', category: 'it' },
        { text: 'Помогать людям и изучать здоровье человека', category: 'medicine' },
        { text: 'Считать, анализировать деньги и рынок', category: 'economics' },
        { text: 'Собирать, проектировать, понимать, как всё устроено', category: 'engineering' },
        { text: 'Придумывать визуалы, стили, интерфейсы', category: 'design' },
        { text: 'Объяснять, общаться, работать с людьми и текстами', category: 'humanities' },
      ],
    },
    {
      text: 'Какой школьный предмет тебе ближе?',
      options: [
        { text: 'Информатика', category: 'it' },
        { text: 'Биология', category: 'medicine' },
        { text: 'Обществознание / математика', category: 'economics' },
        { text: 'Физика', category: 'engineering' },
        { text: 'ИЗО / черчение / проекты', category: 'design' },
        { text: 'История / литература / языки', category: 'humanities' },
      ],
    },
    {
      text: 'Что тебе ближе в будущем?',
      options: [
        { text: 'Создавать цифровые продукты', category: 'it' },
        { text: 'Лечить, консультировать, заботиться', category: 'medicine' },
        { text: 'Управлять финансами и бизнес-процессами', category: 'economics' },
        { text: 'Создавать технику, системы, инфраструктуру', category: 'engineering' },
        { text: 'Делать красоту и удобство для людей', category: 'design' },
        { text: 'Учить, поддерживать, развивать людей', category: 'humanities' },
      ],
    },
    {
      text: 'Какая задача кажется самой интересной?',
      options: [
        { text: 'Найти ошибку в программе и исправить её', category: 'it' },
        { text: 'Понять симптомы и предложить помощь', category: 'medicine' },
        { text: 'Просчитать выгоду проекта', category: 'economics' },
        { text: 'Собрать работающую модель или механизм', category: 'engineering' },
        { text: 'Оформить проект так, чтобы он запоминался', category: 'design' },
        { text: 'Подготовить объяснение сложной темы для других', category: 'humanities' },
      ],
    },
    {
      text: 'Какой формат работы тебе больше подходит?',
      options: [
        { text: 'Компьютер, логика, проектная команда', category: 'it' },
        { text: 'Люди, практика, ответственность', category: 'medicine' },
        { text: 'Таблицы, аналитика, решения', category: 'economics' },
        { text: 'Лаборатория, производство, чертежи', category: 'engineering' },
        { text: 'Студия, макеты, креатив', category: 'design' },
        { text: 'Класс, аудитория, коммуникация', category: 'humanities' },
      ],
    },
    {
      text: 'Что тебе важнее в профессии?',
      options: [
        { text: 'Перспективность и технологии', category: 'it' },
        { text: 'Польза для людей', category: 'medicine' },
        { text: 'Карьерный рост и управление', category: 'economics' },
        { text: 'Практический результат и надёжность', category: 'engineering' },
        { text: 'Творческая самореализация', category: 'design' },
        { text: 'Смысл, развитие общества и людей', category: 'humanities' },
      ],
    },
    {
      text: 'Какая внеурочная активность тебе ближе?',
      options: [
        { text: 'Хакатон, олимпиада по информатике', category: 'it' },
        { text: 'Волонтёрство в медико-социальных проектах', category: 'medicine' },
        { text: 'Бизнес-кейс, школьный стартап', category: 'economics' },
        { text: 'Робототехника, инженерный конкурс', category: 'engineering' },
        { text: 'Дизайн-проект, конкурс плакатов', category: 'design' },
        { text: 'Дебаты, школьная газета, наставничество', category: 'humanities' },
      ],
    },
    {
      text: 'Как ты обычно принимаешь решение?',
      options: [
        { text: 'Проверяю данные и логику', category: 'it' },
        { text: 'Смотрю, кому и как это поможет', category: 'medicine' },
        { text: 'Сравниваю риски и выгоду', category: 'economics' },
        { text: 'Оцениваю, как это будет работать на практике', category: 'engineering' },
        { text: 'Ищу лучший образ и подачу', category: 'design' },
        { text: 'Думаю о людях и смысле', category: 'humanities' },
      ],
    },
    {
      text: 'Что тебе легче даётся?',
      options: [
        { text: 'Осваивать новые программы и сервисы', category: 'it' },
        { text: 'Запоминать биологические процессы и факты', category: 'medicine' },
        { text: 'Систематизировать информацию и считать', category: 'economics' },
        { text: 'Понимать схемы, конструкции, физику процессов', category: 'engineering' },
        { text: 'Работать с композицией и стилем', category: 'design' },
        { text: 'Писать, говорить, убеждать', category: 'humanities' },
      ],
    },
    {
      text: 'Какой результат тебе приносит больше удовольствия?',
      options: [
        { text: 'Запущенный сайт, бот или приложение', category: 'it' },
        { text: 'Человек получил помощь и поддержку', category: 'medicine' },
        { text: 'Проект стал прибыльнее и понятнее', category: 'economics' },
        { text: 'Механизм, устройство или система заработали', category: 'engineering' },
        { text: 'Получился стильный и удобный проект', category: 'design' },
        { text: 'Кто-то понял тему благодаря тебе', category: 'humanities' },
      ],
    },
    {
      text: 'Что для тебя звучит интереснее?',
      options: [
        { text: 'Искусственный интеллект и программная инженерия', category: 'it' },
        { text: 'Лечебное дело и клиническая психология', category: 'medicine' },
        { text: 'Экономика, менеджмент, бизнес-информатика', category: 'economics' },
        { text: 'Строительство, автоматизация, приборостроение', category: 'engineering' },
        { text: 'Графический дизайн и дизайн среды', category: 'design' },
        { text: 'Педагогика, психология, социология', category: 'humanities' },
      ],
    },
    {
      text: 'Какой формат будущей учёбы тебе ближе?',
      options: [
        { text: 'Много практики на компьютере и проектной работы', category: 'it' },
        { text: 'Практика, анатомия, клинические дисциплины', category: 'medicine' },
        { text: 'Кейсы, исследования рынка, управление', category: 'economics' },
        { text: 'Лаборатории, чертежи, расчёты', category: 'engineering' },
        { text: 'Портфолио, макеты, визуальные концепции', category: 'design' },
        { text: 'Коммуникация, практика с людьми, тексты', category: 'humanities' },
      ],
    },
  ];

  const professions = {
    it: {
      title: 'IT и цифровые технологии',
      description: 'Подходит тем, кто любит логику, технологии, компьютеры и создание цифровых продуктов.',
      specialties: [
        {
          name: 'Программная инженерия',
          exams: 'ЕГЭ: профильная математика, русский язык, информатика или физика',
          universities: ['Университет ИТМО', 'СПбПУ Петра Великого', 'СПбГЭТУ «ЛЭТИ»'],
        },
        {
          name: 'Информатика и вычислительная техника',
          exams: 'ЕГЭ: профильная математика, русский язык, информатика или физика',
          universities: ['Университет ИТМО', 'СПбГЭТУ «ЛЭТИ»', 'СПбПУ Петра Великого'],
        },
        {
          name: 'Информационные системы и технологии',
          exams: 'ЕГЭ: профильная математика, русский язык, информатика или физика',
          universities: ['СПбГАСУ', 'Университет ИТМО', 'СПбПУ Петра Великого'],
        },
      ],
    },
    medicine: {
      title: 'Медицина и здоровье',
      description: 'Для тех, кто хочет помогать людям, интересуется биологией, психологией и медицинской практикой.',
      specialties: [
        {
          name: 'Лечебное дело',
          exams: 'ЕГЭ: химия, русский язык, биология',
          universities: ['ПСПбГМУ им. акад. И. П. Павлова', 'СПбГУ'],
        },
        {
          name: 'Клиническая психология',
          exams: 'ЕГЭ: биология, русский язык, обществознание',
          universities: ['ПСПбГМУ им. акад. И. П. Павлова', 'РГПУ им. А. И. Герцена'],
        },
        {
          name: 'Высшее сестринское образование',
          exams: 'ЕГЭ: биология, русский язык, химия или обществознание',
          universities: ['ПСПбГМУ им. акад. И. П. Павлова'],
        },
      ],
    },
    economics: {
      title: 'Экономика, бизнес и управление',
      description: 'Подходит тем, кому нравятся аналитика, финансы, управление, предпринимательство и работа с данными.',
      specialties: [
        {
          name: 'Экономика',
          exams: 'ЕГЭ: профильная математика, русский язык, обществознание или история/иностранный язык',
          universities: ['СПбГЭУ', 'СПбГУ', 'Университет ИТМО'],
        },
        {
          name: 'Менеджмент',
          exams: 'ЕГЭ: профильная математика, русский язык, обществознание',
          universities: ['СПбГЭУ', 'СПбГУ'],
        },
        {
          name: 'Бизнес-информатика',
          exams: 'ЕГЭ: профильная математика, русский язык, обществознание или информатика',
          universities: ['Университет ИТМО', 'СПбГЭУ'],
        },
      ],
    },
    engineering: {
      title: 'Инженерия и технические направления',
      description: 'Для тех, кто любит физику, конструкции, проектирование, технику и реальные прикладные задачи.',
      specialties: [
        {
          name: 'Мехатроника и робототехника',
          exams: 'ЕГЭ: профильная математика, русский язык, физика или информатика',
          universities: ['Университет ИТМО', 'СПбПУ Петра Великого'],
        },
        {
          name: 'Строительство',
          exams: 'ЕГЭ: профильная математика, русский язык, физика или информатика',
          universities: ['СПбГАСУ', 'СПбПУ Петра Великого'],
        },
        {
          name: 'Автоматизация технологических процессов и производств',
          exams: 'ЕГЭ: профильная математика, русский язык, физика или информатика',
          universities: ['Университет ИТМО', 'СПбПУ Петра Великого'],
        },
      ],
    },
    design: {
      title: 'Дизайн и креативные индустрии',
      description: 'Подходит тем, кто мыслит визуально, любит эстетику, интерфейсы, брендинг и творческие проекты.',
      specialties: [
        {
          name: 'Дизайн',
          exams: 'ЕГЭ: русский язык, литература или обществознание + творческие испытания в вузе',
          universities: ['Университет ИТМО', 'СПбГУ', 'СПбГАСУ'],
        },
        {
          name: 'Графический дизайн',
          exams: 'ЕГЭ: русский язык, литература + творческое испытание',
          universities: ['СПбГУ', 'Университет ИТМО'],
        },
        {
          name: 'Дизайн архитектурной среды',
          exams: 'ЕГЭ: русский язык, профильная математика или литература + творческие испытания',
          universities: ['СПбГАСУ'],
        },
      ],
    },
    humanities: {
      title: 'Гуманитарные и педагогические направления',
      description: 'Для тех, кто любит общение, тексты, обучение, психологию, помощь людям и социальные проекты.',
      specialties: [
        {
          name: 'Психолого-педагогическое образование',
          exams: 'ЕГЭ: русский язык, обществознание, биология или математика',
          universities: ['РГПУ им. А. И. Герцена'],
        },
        {
          name: 'Педагогическое образование',
          exams: 'ЕГЭ зависят от профиля: обычно русский язык + обществознание/история/математика/иностранный язык',
          universities: ['РГПУ им. А. И. Герцена'],
        },
        {
          name: 'Социология',
          exams: 'ЕГЭ: русский язык, обществознание, математика или история',
          universities: ['РГПУ им. А. И. Герцена', 'СПбГУ'],
        },
      ],
    },
  };

  const universities = [
    {
      name: 'Университет ИТМО',
      website: 'https://itmo.ru/',
      image: 'https://news.itmo.ru/images/news/big/p13129.jpg',
      directions: ['Программная инженерия', 'Информатика и вычислительная техника', 'Мехатроника и робототехника', 'Экономика', 'Дизайн'],
    },
    {
      name: 'СПбПУ Петра Великого',
      website: 'https://www.spbstu.ru/',
      image: 'https://english.spbstu.ru/upload/iblock/c3b/abiturientam.jpg',
      directions: ['Информатика и вычислительная техника', 'Программная инженерия', 'Строительство', 'Автоматизация технологических процессов и производств', 'Машиностроение'],
    },
    {
      name: 'СПбГУ',
      website: 'https://spbu.ru/',
      image: 'https://www.goodfreephotos.com/albums/russia/saint-petersburg/saint-petersburg-state-university-russia.jpg',
      directions: ['Лечебное дело', 'Экономика', 'Менеджмент', 'Графический дизайн', 'Социология'],
    },
    {
      name: 'ПСПбГМУ им. акад. И. П. Павлова',
      website: 'https://www.1spbgmu.ru/',
      image: 'https://en.1spbgmu.ru/assets/cache_image/media/310/e9zdm1_230x0_9d8.jpg',
      directions: ['Лечебное дело', 'Клиническая психология', 'Высшее сестринское образование'],
    },
    {
      name: 'СПбГЭТУ «ЛЭТИ»',
      website: 'https://etu.ru/',
      image: 'https://smapse.com/storage/2021/11/converted/825_585_2-26.jpg',
      directions: ['Информатика и вычислительная техника', 'Информационная безопасность', 'Радиотехника', 'Инфокоммуникационные технологии'],
    },
    {
      name: 'СПбГЭУ',
      website: 'https://unecon.ru/',
      image: 'https://en.unecon.ru/wp-content/uploads/2023/06/%D0%9E%D1%81%D0%BD%D0%BE%D0%B2%D0%BD%D0%B0%D1%8F-%D0%BA%D0%B0%D1%80%D1%82%D0%B8%D0%BD%D0%BA%D0%B0.png',
      directions: ['Экономика', 'Менеджмент', 'Финансы и кредит', 'Бизнес-информатика'],
    },
    {
      name: 'СПбГАСУ',
      website: 'https://www.spbgasu.ru/',
      image: 'https://www.spbgasu.ru/upload/iblock/0f7/1j48b1drmo3xyttbhebno1ev5gchk2iy/1%20%D0%BA%D0%BB%D0%B8%D1%88%D0%B8%D1%81.jpg',
      directions: ['Строительство', 'Архитектура', 'Дизайн архитектурной среды', 'Информационные системы и технологии'],
    },
    {
      name: 'РГПУ им. А. И. Герцена',
      website: 'https://www.herzen.spb.ru/',
      image: 'https://en.hspu.org/upload/iblock/675/6757e961de662063c1b18a1cc627eca6.jpg',
      directions: ['Педагогическое образование', 'Психолого-педагогическое образование', 'Клиническая психология', 'Социология'],
    },
  ];

  const categoryNames = {
    it: 'IT',
    medicine: 'Медицина',
    economics: 'Экономика',
    engineering: 'Инженерия',
    design: 'Дизайн',
    humanities: 'Гуманитарное направление',
  };

  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const setAnswer = (questionIndex, category) => {
    const next = [...answers];
    next[questionIndex] = category;
    setAnswers(next);
  };

  const completedCount = answers.filter(Boolean).length;

  const result = useMemo(() => {
    const scores = {
      it: 0,
      medicine: 0,
      economics: 0,
      engineering: 0,
      design: 0,
      humanities: 0,
    };

    answers.forEach((answer) => {
      if (answer) scores[answer] += 1;
    });

    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const top = sorted[0]?.[0] || 'it';
    const second = sorted[1]?.[0] || 'economics';

    return {
      scores,
      top,
      second,
      topData: professions[top],
      secondData: professions[second],
    };
  }, [answers]);

  const handleSubmit = () => {
    if (completedCount === questions.length) {
      setSubmitted(true);
      const el = document.getElementById('result-block');
      setTimeout(() => el?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  };

  const visibleProfessionEntries = activeFilter === 'all'
    ? Object.entries(professions)
    : Object.entries(professions).filter(([key]) => key === activeFilter);

  const SectionTitle = ({ eyebrow, title, subtitle }) => (
    <div className="mb-8">
      <div className="uppercase tracking-[0.25em] text-xs font-semibold" style={{ color: theme.accent }}>{eyebrow}</div>
      <h2 className="text-3xl md:text-4xl font-bold mt-2" style={{ color: theme.dark }}>{title}</h2>
      {subtitle && <p className="mt-3 max-w-3xl leading-7" style={{ color: theme.muted }}>{subtitle}</p>}
    </div>
  );

  const Card = ({ children, className = '' }) => (
    <div
      className={`rounded-3xl shadow-sm border ${className}`}
      style={{ background: theme.card, borderColor: theme.soft }}
    >
      {children}
    </div>
  );

  return (
    <div style={{ background: theme.bg, color: theme.text, minHeight: '100vh' }}>
      <header className="sticky top-0 z-20 backdrop-blur border-b" style={{ background: 'rgba(246,250,247,0.9)', borderColor: theme.soft }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-wrap gap-3 items-center justify-between">
          <div>
            <div className="text-xl font-bold" style={{ color: theme.dark }}>ПрофНавигатор СПб</div>
            <div className="text-sm" style={{ color: theme.muted }}>Для учеников 11 классов Санкт-Петербурга</div>
          </div>
          <nav className="flex flex-wrap gap-2 text-sm">
            {[
              ['Главная', 'hero'],
              ['Тест', 'test'],
              ['Профессии', 'professions'],
              ['Вузы', 'universities'],
              ['ЕГЭ', 'ege'],
            ].map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="px-4 py-2 rounded-full border transition"
                style={{ borderColor: theme.soft, color: theme.dark }}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="hero" className="max-w-7xl mx-auto px-4 md:px-6 pt-10 md:pt-16 pb-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm border" style={{ borderColor: theme.soft, color: theme.accent, background: '#ffffff' }}>
              11 класс • Санкт-Петербург • ЕГЭ • Поступление
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight mt-5" style={{ color: theme.dark }}>
              Выбери профессию и специальность, а не просто «направление»
            </h1>
            <p className="mt-5 text-lg leading-8 max-w-2xl" style={{ color: theme.muted }}>
              Этот сайт помогает школьникам Санкт-Петербурга понять свои интересы, пройти профориентационный тест,
              увидеть конкретные специальности, узнать подходящие вузы города и лучше подготовиться к ЕГЭ и поступлению.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#test" className="px-6 py-3 rounded-2xl font-semibold" style={{ background: theme.dark, color: '#fff' }}>
                Пройти тест
              </a>
              <a href="#universities" className="px-6 py-3 rounded-2xl font-semibold border" style={{ borderColor: theme.soft, color: theme.dark, background: '#fff' }}>
                Посмотреть вузы СПб
              </a>
            </div>
          </div>

          <Card className="p-6 md:p-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                ['Зачем нужна профориентация?', 'Чтобы выбрать специальность осознанно и не ошибиться с подачей документов.'],
                ['Что учитывает сайт?', 'Интересы, склонности, ЕГЭ, вузы Петербурга и возможные траектории обучения.'],
                ['Что будет после теста?', 'Подбор конкретных специальностей, а также примеры вузов и нужных экзаменов.'],
                ['Для кого это?', 'Для учеников 11 классов 16–18 лет, которые выбирают будущее после школы.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl p-4" style={{ background: theme.bg }}>
                  <div className="font-semibold" style={{ color: theme.dark }}>{title}</div>
                  <div className="text-sm mt-2 leading-6" style={{ color: theme.muted }}>{text}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-8">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            ['12 вопросов', 'Короткий тест без лишней теории'],
            ['6 профилей', 'IT, медицина, экономика, инженерия, дизайн, гуманитарные направления'],
            ['Конкретный результат', 'Специальности, вузы Петербурга и ориентир по ЕГЭ'],
          ].map(([title, text]) => (
            <Card key={title} className="p-5">
              <div className="text-2xl font-bold" style={{ color: theme.dark }}>{title}</div>
              <div className="mt-2 leading-6" style={{ color: theme.muted }}>{text}</div>
            </Card>
          ))}
        </div>
      </section>

      <section id="test" className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <SectionTitle
          eyebrow="Онлайн-тест"
          title="Определи свои склонности и интересы"
          subtitle="Ответь на 12 вопросов. После прохождения ты получишь не только общее направление, но и конкретные специальности с примерами вузов Санкт-Петербурга."
        />

        <Card className="p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <div className="font-semibold text-lg" style={{ color: theme.dark }}>Прогресс теста</div>
              <div className="text-sm" style={{ color: theme.muted }}>{completedCount} из {questions.length} вопросов</div>
            </div>
            <div className="w-full md:w-72 h-3 rounded-full overflow-hidden" style={{ background: theme.soft }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${(completedCount / questions.length) * 100}%`, background: theme.accent }}
              />
            </div>
          </div>

          <div className="space-y-6">
            {questions.map((question, index) => (
              <div key={index} className="rounded-2xl p-5 border" style={{ borderColor: theme.soft, background: '#fff' }}>
                <div className="font-semibold text-lg" style={{ color: theme.dark }}>{index + 1}. {question.text}</div>
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3 mt-4">
                  {question.options.map((option, optionIndex) => {
                    const isActive = answers[index] === option.category;
                    return (
                      <button
                        key={optionIndex}
                        onClick={() => setAnswer(index, option.category)}
                        className="text-left rounded-2xl p-4 border transition-all"
                        style={{
                          borderColor: isActive ? theme.accent : theme.soft,
                          background: isActive ? '#edf6f0' : theme.card,
                          color: theme.text,
                          boxShadow: isActive ? '0 8px 24px rgba(20,61,43,0.08)' : 'none',
                        }}
                      >
                        {option.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 items-center">
            <button
              onClick={handleSubmit}
              disabled={completedCount !== questions.length}
              className="px-6 py-3 rounded-2xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: theme.dark, color: '#fff' }}
            >
              Показать результат
            </button>
            {completedCount !== questions.length && (
              <div className="text-sm" style={{ color: theme.muted }}>
                Чтобы увидеть результат, ответь на все 12 вопросов.
              </div>
            )}
          </div>
        </Card>
      </section>

      {submitted && (
        <section id="result-block" className="max-w-7xl mx-auto px-4 md:px-6 py-12">
          <SectionTitle
            eyebrow="Результат"
            title={`Тебе особенно подходит: ${result.topData.title}`}
            subtitle={`Второй близкий вариант: ${result.secondData.title}. Результат показывает склонность, а не окончательный выбор — используй его как ориентир для изучения специальностей и вузов.`}
          />

          <div className="grid xl:grid-cols-3 gap-6">
            <Card className="p-6 xl:col-span-2">
              <div className="text-2xl font-bold" style={{ color: theme.dark }}>Рекомендуемые специальности</div>
              <div className="mt-2 leading-7" style={{ color: theme.muted }}>{result.topData.description}</div>

              <div className="mt-6 grid md:grid-cols-2 gap-4">
                {result.topData.specialties.map((specialty) => (
                  <div key={specialty.name} className="rounded-2xl p-5" style={{ background: theme.bg }}>
                    <div className="font-semibold text-lg" style={{ color: theme.dark }}>{specialty.name}</div>
                    <div className="text-sm mt-2 leading-6" style={{ color: theme.muted }}>{specialty.exams}</div>
                    <div className="mt-4 text-sm font-semibold" style={{ color: theme.accent }}>Где смотреть в Санкт-Петербурге:</div>
                    <ul className="mt-2 space-y-2 text-sm" style={{ color: theme.text }}>
                      {specialty.universities.map((uni) => (
                        <li key={uni}>• {uni}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <div className="text-xl font-bold" style={{ color: theme.dark }}>Твои баллы по профилям</div>
              <div className="mt-5 space-y-4">
                {Object.entries(result.scores)
                  .sort((a, b) => b[1] - a[1])
                  .map(([key, value]) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span style={{ color: theme.text }}>{categoryNames[key]}</span>
                        <span style={{ color: theme.muted }}>{value}</span>
                      </div>
                      <div className="h-3 rounded-full overflow-hidden" style={{ background: theme.soft }}>
                        <div className="h-full rounded-full" style={{ width: `${(value / questions.length) * 100}%`, background: theme.accent }} />
                      </div>
                    </div>
                  ))}
              </div>

              <div className="mt-6 rounded-2xl p-4" style={{ background: theme.bg }}>
                <div className="font-semibold" style={{ color: theme.dark }}>Ещё можно рассмотреть</div>
                <div className="mt-2 text-sm" style={{ color: theme.text }}>{result.secondData.title}</div>
                <ul className="mt-3 space-y-2 text-sm" style={{ color: theme.muted }}>
                  {result.secondData.specialties.map((s) => (
                    <li key={s.name}>• {s.name}</li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        </section>
      )}

      <section id="professions" className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <SectionTitle
          eyebrow="Профессии и специальности"
          title="Изучи основные направления"
          subtitle="Ниже — популярные сферы, подходящие специальности и примеры того, куда можно двигаться после 11 класса в Санкт-Петербурге."
        />

        <div className="flex flex-wrap gap-2 mb-6">
          {[['all', 'Все'], ...Object.entries(categoryNames)].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className="px-4 py-2 rounded-full border text-sm font-medium"
              style={{
                background: activeFilter === key ? theme.dark : '#fff',
                color: activeFilter === key ? '#fff' : theme.dark,
                borderColor: theme.soft,
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {visibleProfessionEntries.map(([key, item]) => (
            <Card key={key} className="p-6">
              <div className="text-2xl font-bold" style={{ color: theme.dark }}>{item.title}</div>
              <p className="mt-3 leading-7" style={{ color: theme.muted }}>{item.description}</p>
              <div className="mt-5 space-y-4">
                {item.specialties.map((specialty) => (
                  <div key={specialty.name} className="rounded-2xl p-4" style={{ background: theme.bg }}>
                    <div className="font-semibold" style={{ color: theme.dark }}>{specialty.name}</div>
                    <div className="text-sm mt-2 leading-6" style={{ color: theme.muted }}>{specialty.exams}</div>
                    <div className="text-sm mt-3" style={{ color: theme.text }}>
                      <span className="font-semibold">Вузы:</span> {specialty.universities.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="universities" className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <SectionTitle
          eyebrow="Вузы Санкт-Петербурга"
          title="Где можно учиться после 11 класса"
          subtitle="Подборка вузов города и примеры направлений, на которые стоит обратить внимание при выборе образовательной траектории."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          {universities.map((university) => (
            <Card key={university.name} className="overflow-hidden">
              <img
                src={university.image}
                alt={university.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <div className="font-bold text-lg" style={{ color: theme.dark }}>{university.name}</div>
                <a
                  href={university.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex mt-3 px-4 py-2 rounded-xl text-sm font-semibold"
                  style={{ background: theme.dark, color: '#fff' }}
                >
                  Официальный сайт
                </a>
                <ul className="mt-4 space-y-2 text-sm leading-6" style={{ color: theme.muted }}>
                  {university.directions.map((direction) => (
                    <li key={direction}>• {direction}</li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="ege" className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <SectionTitle
          eyebrow="ЕГЭ и поступление"
          title="Как подготовиться без лишнего стресса"
          subtitle="План действий для 11-классника, который хочет выбрать специальность, сдать ЕГЭ и подать документы в вузы Петербурга осознанно."
        />

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="text-2xl font-bold" style={{ color: theme.dark }}>Советы по подготовке к ЕГЭ</div>
            <ul className="mt-5 space-y-4 leading-7" style={{ color: theme.text }}>
              <li>• Сначала выбери 2–3 возможные специальности, а уже потом сверяй нужные ЕГЭ.</li>
              <li>• Делай упор на профильные предметы: для IT и инженерии чаще важны математика, информатика, физика; для медицины — химия и биология; для экономики — математика и обществознание.</li>
              <li>• Решай варианты регулярно и отслеживай слабые темы, а не только общий балл.</li>
              <li>• Используй пробники, таймер и реалистичный режим подготовки, чтобы привыкнуть к формату экзамена.</li>
              <li>• Проверяй минимальные баллы и перечень вступительных испытаний на сайтах вузов заранее.</li>
            </ul>
          </Card>

          <Card className="p-6">
            <div className="text-2xl font-bold" style={{ color: theme.dark }}>План поступления</div>
            <ol className="mt-5 space-y-4 leading-7" style={{ color: theme.text }}>
              <li>1. Определи свои сильные стороны и интересы — для этого можно начать с теста выше.</li>
              <li>2. Выбери конкретные специальности, а не только широкую сферу.</li>
              <li>3. Составь список вузов Санкт-Петербурга: амбициозные, реалистичные и запасные варианты.</li>
              <li>4. Сверь предметы ЕГЭ, индивидуальные достижения и наличие творческих испытаний.</li>
              <li>5. Следи за датами приёмной кампании и заранее подготовь документы.</li>
            </ol>
          </Card>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-16">
        <Card className="p-6 md:p-8">
          <div className="grid lg:grid-cols-2 gap-6 items-center">
            <div>
              <div className="text-3xl font-bold" style={{ color: theme.dark }}>Главная идея</div>
              <p className="mt-3 leading-8" style={{ color: theme.muted }}>
                Профориентация — это не выбор «раз и навсегда», а способ лучше понять себя. Чем раньше школьник увидит свои сильные стороны,
                реальные специальности и требования вузов, тем легче будет выбрать путь после 11 класса.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {['Сначала интересы', 'Потом специальность', 'Затем ЕГЭ', 'И только после — список вузов'].map((item) => (
                <div key={item} className="rounded-2xl p-4 text-center font-semibold" style={{ background: theme.bg, color: theme.dark }}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
