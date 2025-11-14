import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "#services", label: "Услуги" },
  { href: "#journey", label: "Цифровой путь" },
  { href: "#membership", label: "Клуб" },
  { href: "#team", label: "Эксперты" },
  { href: "#contact", label: "Контакты" },
];

const stats = [
  { value: "98%", label: "Пациентов остаются на сопровождении" },
  { value: "24/7", label: "Персональный цифровой консьерж" },
  { value: "12+", label: "Эстетических программ под ключ" },
  { value: "45 мин", label: "Среднее время от записи до визита" },
];

const services = [
  {
    title: "Signature Smile Design",
    subtitle: "Дизайн улыбки",
    description:
      "3D-моделирование, виртуальный примерочный зал и индивидуальная анатомия улыбки с учетом эстетики лица.",
    features: ["DSD протоколы", "Фотограмметрия", "Визуализация до/после"],
  },
  {
    title: "Precision Dentistry",
    subtitle: "Микроскопическая стоматология",
    description:
      "Высокоточные процедуры с использованием роботизированных ассистентов и микроскопов Carl Zeiss.",
    features: ["Анестезия нового поколения", "Без кровоточивости", "Тактильный контроль AI"],
  },
  {
    title: "Beyond Whitening",
    subtitle: "Эстетическая терапия",
    description:
      "Авторские протоколы отбеливания и реминерализации с цифровым контролем результата и стойкостью до 18 месяцев.",
    features: ["Гиперчувствительность исключена", "Премиальные материалы", "Эко-компоненты"],
  },
  {
    title: "Total Wellness",
    subtitle: "Стоматология & веллнес",
    description:
      "Комплексная забота с нутрициологом, физиотерапией и эстетической медициной в едином кабинете.",
    features: ["Нутри-коррекция", "Релакс-процедуры", "Персональные протоколы"],
  },
];

const journey = [
  {
    title: "1. AI-консьерж",
    description:
      "Омниканальная запись, персональные рекомендации и подбор аудитории. Интеграция с Apple Wallet, Telegram и WeChat.",
  },
  {
    title: "2. Цифровая диагностика",
    description:
      "3D-скан лица и полости рта, анализ окклюзии, симметрии и фотопротоколы высокого разрешения.",
  },
  {
    title: "3. Персонифицированный план",
    description:
      "Цели, сроки, бюджет и система мотивации в интерактивной карте лечения с ежедневными чек-турами.",
  },
  {
    title: "4. Премиальный визит",
    description:
      "Синхронная работа команды, бесконтактная регистрация, спа-поддержка и стерео-аудиогид.",
  },
  {
    title: "5. Пост-уход",
    description:
      "Домашний набор с рекомендациями, чат с врачом, телемедицина и ежемесячная аналитика состояния.",
  },
];

const memberships = [
  {
    name: "Club Privé",
    price: "€2 400 / год",
    benefits: [
      "Персональный куратор 24/7",
      "Безлимитная гигиена и диагностика",
      "Приоритетные слоты и закрытые события",
      "VIP-комната и трансфер Maybach",
    ],
  },
  {
    name: "Heritage Family",
    price: "€4 900 / год",
    benefits: [
      "Семейный профилактический план",
      "Авторские программы для детей",
      "Семейный стоматолог 3 поколения",
      "Генетическая панель и нутри-сопровождение",
    ],
  },
  {
    name: "Global Nomad",
    price: "€3 600 / год",
    benefits: [
      "Международный телемост с врачом",
      "Партнерские клиники в 12 странах",
      "Экстренный доступ без ожидания",
      "Консьерж для путешествий и страховок",
    ],
  },
];

const testimonials = [
  {
    name: "Александра В.",
    role: "Медиаменеджер & ТВ-ведущая",
    quote:
      "Каждое посещение начинается с тихого лаунжа и заканчивается подарками для улыбки. План лечения приходит в виде digital fashion-гайда — эстетика абсолютная.",
    image:
      "https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Иван Д.",
    role: "Фаундер IT-холдинга",
    quote:
      "Потрясает сервис: цифра, персональный ассистент, никаких очередей. Визит ощущается как пребывание в бутике класса haute couture.",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Наталья С.",
    role: "Учредитель благотворительного фонда",
    quote:
      "На следующий день меня встречает куратор с утренним кофе и обновлённым планом. Такое сочетание заботы и технологий — редкость даже в Европе.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
  },
];

const team = [
  {
    name: "д-р Эмилия Романова",
    role: "Эстетический архитектор улыбки",
    expertise: "DSD, композитная реставрация, керамические виниры Vision Pro",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "д-р Густаво Серра",
    role: "Челюстно-лицевой хирург, MD, PhD",
    expertise: "Нейро-мышечная стоматология, имплантация, регенеративная хирургия",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Полина Граф",
    role: "Директор по пациентскому опыту",
    expertise: "Luxury hospitality, Ritz-Carlton Leadership, wellness-архитектура",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
  },
];

const technologies = [
  {
    title: "LuxeSmile ID",
    description:
      "Единый цифровой профиль пациента, медкарта, эстетические референсы и динамическое 3D-досье улыбки.",
  },
  {
    title: "Predictive Comfort",
    description:
      "AI-модели прогнозируют чувствительность и корректируют протокол анестезии для абсолютно безболезненных процедур.",
  },
  {
    title: "Immersive Relax Pods",
    description:
      "Зоны релаксации с VR-путешествиями, дыхательными практиками и биотрекингом состояния во время визита.",
  },
  {
    title: "Sustainability Loop",
    description:
      "Цифровая прослеживаемость материалов, эко-стерилизация и персональные рекомендации по эко-гигиене.",
  },
];

export default function Home() {
  return (
    <div className="relative">
      <GradientOrbs />
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-slate-950/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="#" className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-400/90 via-sky-500/80 to-indigo-500/70 text-lg font-semibold text-slate-900 shadow-lg shadow-sky-500/25">
              LA
            </span>
            <div>
              <p className="font-semibold tracking-wide text-slate-100">
                LuxeSmile Atelier
              </p>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                Boutique Dentistry
              </p>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium uppercase tracking-[0.18em] text-slate-200 lg:flex">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="transition hover:text-sky-200">
                {link.label}
              </a>
            ))}
          </nav>
          <Link
            href="#contact"
            className="hidden rounded-full bg-gradient-to-r from-sky-400 via-cyan-400 to-indigo-500 px-6 py-3 text-sm font-semibold text-slate-900 shadow-md shadow-sky-500/40 transition hover:shadow-xl hover:shadow-indigo-500/30 lg:inline-flex"
          >
            Записаться
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-28 px-6 pb-32 pt-16 md:pt-20">
        <section className="relative grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-3xl lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-10">
            <div className="inline-flex max-w-fit rounded-full border border-white/20 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-200">
              Premium PWA Experience
            </div>
            <h1 className="text-balance font-display text-4xl font-semibold leading-tight text-slate-100 md:text-5xl lg:text-6xl">
              Стоматология премиум-класса, где технология и эстетика работают на вашу улыбку.
            </h1>
            <p className="max-w-xl text-pretty text-lg text-slate-300 md:text-xl">
              План лечения, эстетические программы и сервис-опыт доступны в PWA-приложении, созданном
              по стандартам лучших мировых luxury-брендов.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#membership"
                className="gradient-border relative inline-flex items-center gap-3 rounded-full bg-slate-950/80 px-7 py-3 text-sm font-semibold uppercase tracking-[0.32em] text-sky-100 backdrop-blur transition hover:bg-slate-900"
              >
                Открыть клуб
              </Link>
              <Link
                href="#journey"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
              >
                Узнать о цифровом пути
                <span className="text-xl">→</span>
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {stats.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-2xl border border-white/10 bg-slate-900/70 px-6 py-5 backdrop-blur-xl"
                >
                  <p className="text-3xl font-semibold text-sky-200">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[480px] overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80"
              alt="Премиальный кабинет стоматологии"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/30 via-slate-900/10 to-slate-900/60" />
            <div className="absolute bottom-6 left-6 flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-6 text-slate-50 backdrop-blur">
              <span className="text-xs uppercase tracking-[0.4em] text-slate-200">
                Concierge Touch
              </span>
              <p className="text-lg text-slate-50">
                Арт-консьерж встречает вас за 15 минут до приема, предлагает wellness-карту и
                персональное медиа-оформление кабинета.
              </p>
            </div>
          </div>
        </section>

        <section id="services" className="flex flex-col gap-8">
          <header className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.35em] text-slate-300">
              Signature Services
            </span>
            <h2 className="text-4xl font-semibold text-slate-100 md:text-5xl">Коллекция услуг</h2>
            <p className="max-w-3xl text-lg text-slate-300">
              Каждое направление — авторский протокол, разработанный совместно с ведущими клиниками
              Швейцарии, Сингапура и ОАЭ. Все программы адаптируются под вашу эстетику и ритм.
            </p>
          </header>
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.title}
                className="gradient-border relative flex flex-col gap-5 rounded-3xl border border-white/5 bg-slate-900/60 p-8 backdrop-blur"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-slate-300">
                  <span>{service.subtitle}</span>
                  <span className="text-sky-200">Luxe Protocol</span>
                </div>
                <h3 className="text-2xl font-semibold text-slate-100 md:text-3xl">{service.title}</h3>
                <p className="text-sm text-slate-300">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-200"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="journey"
          className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-950 to-slate-950/90 p-10 backdrop-blur"
        >
          <header className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.35em] text-slate-300">
              Digital Journey
            </span>
            <h2 className="text-4xl font-semibold text-slate-100 md:text-5xl">
              Цифровой путь пациента
            </h2>
            <p className="max-w-3xl text-lg text-slate-300">
              PWA-приложение деликатно ведет вас от момента записи до пост-ухода. Все данные
              синхронизируются между устройствами, работают офлайн и защищены биометрией.
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-2">
            {journey.map((step, index) => (
              <div
                key={step.title}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200"
              >
                <span className="text-xs uppercase tracking-[0.4em] text-sky-200">
                  Этап {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-semibold text-slate-100">{step.title}</h3>
                <p className="text-slate-300">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="membership" className="grid gap-10">
          <header className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.35em] text-slate-300">Membership</span>
            <h2 className="text-4xl font-semibold text-slate-100 md:text-5xl">
              Клубные статусы LuxeSmile
            </h2>
            <p className="max-w-3xl text-lg text-slate-300">
              Программы для тех, кто ценит безлимитный сервис, эстетику и персональный подход.
              Приложение расширяется под ваш статус и открывает приватные возможности.
            </p>
          </header>
          <div className="grid gap-6 lg:grid-cols-3">
            {memberships.map((tier) => (
              <article
                key={tier.name}
                className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-slate-100">{tier.name}</h3>
                  <span className="text-sm uppercase tracking-[0.3em] text-sky-200">Exclusive</span>
                </div>
                <p className="text-sm text-slate-300">{tier.price}</p>
                <ul className="flex flex-col gap-3 text-sm text-slate-200">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-400/20 text-sky-200">
                        ●
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Link
                  href="#contact"
                  className="mt-auto inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs uppercase tracking-[0.3em] text-sky-100 transition hover:bg-white/10"
                >
                  Стать резидентом
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
          <header className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.35em] text-slate-300">Technologies</span>
            <h2 className="text-4xl font-semibold text-slate-100 md:text-5xl">
              Технологии, которые делают сервис безупречным
            </h2>
            <p className="max-w-3xl text-lg text-slate-300">
              Умные алгоритмы и иммерсивные решения создают атмосферу, сравнимую с лучшими отелями
              мира. Приложение работает офлайн, а контент адаптируется под ваше настроение.
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-2">
            {technologies.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
                <h3 className="text-xl font-semibold text-slate-100">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-8 rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur">
            <header className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.35em] text-slate-300">
                Testimonials
              </span>
              <h2 className="text-3xl font-semibold text-slate-100 md:text-4xl">
                Истории пациентов
              </h2>
              <p className="text-lg text-slate-300">
                Люди, для которых эстетика и сервис — образ жизни.
              </p>
            </header>
            <div className="grid gap-6">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.name}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <blockquote className="text-sm text-slate-200">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="flex items-center gap-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/20">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-100">{testimonial.name}</p>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                        {testimonial.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <article className="relative flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-950 to-slate-950/90 p-8 backdrop-blur">
              <span className="text-xs uppercase tracking-[0.35em] text-slate-300">PWA режим</span>
              <h3 className="text-2xl font-semibold text-slate-100">
                Добавьте на главный экран и пользуйтесь офлайн
              </h3>
              <p className="text-sm text-slate-300">
                Уведомления о записи, напоминания, гигиенические чек-листы и рекомендации доступны
                даже без сети. Синхронизация возобновляется мгновенно при появлении интернета.
              </p>
              <ul className="flex flex-col gap-3 text-sm text-slate-200">
                <li>• Web Push с эксклюзивными предложениями</li>
                <li>• Биометрическая защита данных</li>
                <li>• Темный/светлый режимы в зависимости от времени суток</li>
              </ul>
            </article>
            <article className="gradient-border flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <span className="text-xs uppercase tracking-[0.35em] text-slate-300">Wellness Hub</span>
              <h3 className="text-2xl font-semibold text-slate-100">Пространство перед приемом</h3>
              <p className="text-sm text-slate-300">
                Ароматерапия, авторские напитки, нордический саунд-дизайн и иммерсивные digital-галереи
                — чтобы визит ассоциировался с отдыхом.
              </p>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-sky-200 transition hover:text-white"
              >
                Забронировать визит <span className="text-xl">→</span>
              </Link>
            </article>
          </div>
        </section>

        <section id="team" className="grid gap-10">
          <header className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.35em] text-slate-300">Dream Team</span>
            <h2 className="text-4xl font-semibold text-slate-100 md:text-5xl">Команда Atelier</h2>
            <p className="max-w-3xl text-lg text-slate-300">
              Международные эксперты в эстетике, хирургии и сервисе, каждый с собственной signature
              методикой и многолетним опытом.
            </p>
          </header>
          <div className="grid gap-6 lg:grid-cols-3">
            {team.map((member) => (
              <article
                key={member.name}
                className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur"
              >
                <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-semibold text-slate-100">{member.name}</h3>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{member.role}</p>
                  <p className="text-sm text-slate-300">{member.expertise}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="grid gap-10 rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900/85 via-slate-950 to-slate-950/95 p-10 backdrop-blur lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="flex flex-col gap-6">
            <span className="text-xs uppercase tracking-[0.35em] text-slate-300">Connect</span>
            <h2 className="text-4xl font-semibold text-slate-100 md:text-5xl">
              Создадим вашу signature-улыбку?
            </h2>
            <p className="text-lg text-slate-300">
              Оставьте контакт — персональный куратор свяжется в течение 15 минут, сформирует
              welcome-кейс и предложит удобное время визита.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Телефон</p>
                <p className="mt-2 text-lg text-slate-100">+7 (495) 880-11-77</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-300">VIP WhatsApp</p>
                <p className="mt-2 text-lg text-slate-100">+7 (901) 770-09-09</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Адрес Atelier</p>
                <p className="mt-2 text-lg text-slate-100">
                  Москва, Гранатный пер., 3 · Private Residence
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Часы</p>
                <p className="mt-2 text-lg text-slate-100">Ежедневно · 08:00 — 22:00</p>
              </div>
            </div>
          </div>
          <form className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur">
            <span className="text-xs uppercase tracking-[0.3em] text-slate-300">
              Запросить консультацию
            </span>
            <label className="flex flex-col gap-2 text-sm text-slate-200">
              Имя
              <input
                type="text"
                placeholder="Как к вам обращаться?"
                className="rounded-2xl border border-white/20 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-slate-200">
              Контакт
              <input
                type="tel"
                placeholder="Номер телефона или Telegram"
                className="rounded-2xl border border-white/20 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-slate-200">
              Выберите приоритет
              <select className="rounded-2xl border border-white/20 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400">
                <option>Дизайн улыбки</option>
                <option>Имплантация</option>
                <option>Восстановление & wellness</option>
                <option>Семейное сопровождение</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm text-slate-200">
              Пожелания
              <textarea
                rows={4}
                placeholder="Расскажите, какой опыт вы ожидаете"
                className="rounded-2xl border border-white/20 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </label>
            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 via-cyan-400 to-indigo-500 px-8 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-slate-950 transition hover:opacity-90"
            >
              Виртуальный визит
            </button>
            <p className="text-xs leading-relaxed text-slate-400">
              Отправляя запрос, вы соглашаетесь с эксклюзивной политикой конфиденциальности LuxeSmile
              Atelier. Мы свяжемся с вами через защищенный канал.
            </p>
          </form>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} LuxeSmile Atelier. Все права защищены.</p>
          <div className="flex flex-wrap items-center gap-6 uppercase tracking-[0.3em]">
            <Link href="#">Политика</Link>
            <Link href="#">Консьерж</Link>
            <Link href="mailto:concierge@luxesmile.art">concierge@luxesmile.art</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function GradientOrbs() {
  return (
    <div aria-hidden className="pointer-events-none">
      <div className="absolute -top-24 -left-32 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="absolute top-40 -right-28 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute bottom-10 right-1/3 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
    </div>
  );
}
