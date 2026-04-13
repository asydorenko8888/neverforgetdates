
(function(){
  const STORAGE_LANG = 'ar:lang';

  const I18N = {
    en: {
      'nav.how': 'How it works',
      'nav.pricing': 'Pricing',
      'nav.faq': 'FAQ',
      'hero.pill': 'Subscription gifting • 4 deliveries / year • Chicago',
      'hero.headline': 'Never forget an important date again',
      'hero.subheadline': 'We automatically deliver cake & flowers 4 times a year — so you always look like the thoughtful one.',
      'hero.micro': 'Takes less than 2 minutes',
      'hero.trust': 'No stress. No last-minute panic. No awkward apologies.',
      'hero.hook': 'You don’t need to “remember better.” You need a system.',
      'hero.shot1': 'when even bad weather does not worsen your mood',
      'hero.shot2': 'Your calendar: finally calm',
      'hero.shot3': 'You: taking the credit',
      'hero.shot4': 'Happy face, bouquet included',
      'hero.shot5': 'That “you nailed it” moment',
      'problem.title': 'It always starts the same way',
      'problem.l1': 'You forgot her birthday.',
      'problem.l2': 'You missed your anniversary.',
      'problem.l3': 'You bought something last-minute… and it showed.',
      'problem.m1': 'It’s not that you don’t care.',
      'problem.m2': 'You just have too much going on.',
      'problem.m3': 'And somehow… these moments still matter the most.',
      'strip.eyebrow': 'Chicago nights are busy. Your dates still count.',
      'strip.line': 'You don’t need more willpower. You need one setup — then you’re covered.',
      'solution.title': 'We handle it for you.',
      'solution.p1': 'You choose 4 important dates. Add delivery details. We take care of the rest.',
      'solution.p2': 'You never forget. You always show up right.',
      'solution.p3': '<strong>Relief</strong> feels like this: calm week, confident you, happy her.',
      'solution.cardTitle': 'Less mental load. More “wow.”',
      'solution.c1': 'Set it once',
      'solution.c2': 'We deliver 4 times a year',
      'solution.c3': 'You look thoughtful every time (even on the busy weeks)',
      'how.title': 'How it works',
      'how.s1': 'Pick your 4 dates',
      'how.s2': 'Enter delivery addresses',
      'how.s3': 'Relax — we deliver everything on time',
      'incl.title': 'Every delivery includes:',
      'incl.i1': 'Fresh flowers',
      'incl.i2': 'High-quality cake',
      'incl.i3': 'Personalized message',
      'incl.note': 'Delivered right when it matters.',
      'pricing.title': 'Pricing',
      'pricing.value': 'Less than $1.10/day to never forget what matters most.',
      'pricing.basic.tier': 'Basic',
      'pricing.basic.price': '$399/year',
      'pricing.basic.b1': '4 standard deliveries',
      'pricing.basic.b2': 'Cake + flowers',
      'pricing.basic.b3': 'Fixed schedule',
      'pricing.basic.cta': 'Get started',
      'pricing.popular': 'MOST POPULAR',
      'pricing.premium.tier': 'Premium',
      'pricing.premium.price': '$599/year',
      'pricing.premium.b1': 'Better cakes & bouquets',
      'pricing.premium.b2': 'Personalized message',
      'pricing.premium.b3': 'Delivery confirmation',
      'pricing.premium.cta': 'Lock my dates',
      'pricing.vip.tier': 'VIP',
      'pricing.vip.price': '$799/year',
      'pricing.vip.b1': 'Premium designs',
      'pricing.vip.b2': 'Last-minute changes',
      'pricing.vip.b3': 'Surprise upgrades',
      'pricing.vip.b4': 'Pay in 2 equal installments within 2 months',
      'pricing.vip.b5': 'Delivery within ±10 minutes of the agreed time',
      'pricing.vip.cta': 'Go VIP',
      'scenarios.title': 'Real life scenarios',
      'scenarios.c1': 'Anniversary? Covered.',
      'scenarios.c2': 'Birthday? Done.',
      'scenarios.c3': 'Valentine’s Day? Handled.',
      'scenarios.p': 'You just show up and take the credit. (We won’t tell.)',
      'proof.title': 'Social proof',
      'proof.q1': '“Saved my anniversary. Seriously.”',
      'proof.q2': '“She thought I planned everything.”',
      'proof.q3': '“Best money I’ve spent in a long time.”',
      'urgency.h': 'We only accept a limited number of clients per city.',
      'urgency.p': 'Once we’re full — we’re full.',
      'final.h1': 'Stop stressing about important dates',
      'final.h2': 'Start showing up like you actually planned everything',
      'final.cta': 'Lock my dates now',
      'final.micro': 'This is you buying back your peace of mind.',
      'form.for.label': 'Who is this for?',
      'form.for.ph': 'Her name (or someone important)',
      'form.date.label': 'Select important date',
      'form.addr.label': 'Delivery address',
      'form.addr.ph': 'Delivery address',
      'form.more': 'Add the other 3 dates (recommended)',
      'form.plan': 'Plan',
      'form.submit': 'Confirm my dates',
      'form.sec': 'Secure payment. No hidden fees.',
      'form.agree': 'By continuing, you agree to our <a href="privacy.html">Privacy Policy</a> and <a href="terms.html">Terms of Service</a>.',
      'success.t': 'You’re all set.',
      'success.p': 'No more forgotten dates.<br />No more last-minute stress.',
      'success.f': 'We’ll take it from here.',
      'faq.quick': 'Quick FAQ',
      'faq.title': 'FAQ',
      'faq.q1': 'Can I change my dates?',
      'faq.a1': 'Yes, depending on your plan.',
      'faq.q2': 'What if I move?',
      'faq.a2': 'You can update the delivery address anytime.',
      'faq.q3': 'What if I forget to set everything up?',
      'faq.a3': 'We’ll remind you before each delivery.',
      'side.relief': '<strong>Relief</strong> is the product.',
      'side.note': 'Cake + flowers are just how it shows up.',
      'sticky.h': 'Never forget an important date again',
      'sticky.p': 'No stress. No last-minute panic. Just “how did you plan this?”',
      'cta.lock4': 'Lock my 4 dates',
      'cta.lock': 'Lock my dates',
      'err.incomplete': 'Don’t leave this unfinished — future you will regret it.',
      'err.pay': 'Something went wrong. Try again — we’ve got your back.',
      'hero.b2blink': 'Buying for a team? → Business plans',
      'b2b.label': 'For Businesses',
      'b2b.headline': 'Never miss an important date with your team or clients',
      'b2b.sub': 'We automatically deliver thoughtful gifts — so you don’t have to manage it manually.',
      'b2b.trust1': 'Chicago-based',
      'b2b.trust2': 'Confidential lists',
      'b2b.trust3': 'Invoice-ready',
      'b2b.formTitle': 'Private business quote',
      'b2b.formSub': 'Same concierge quality as our personal plans.',
      'b2b.priceFoot': 'Invoicing available · dedicated onboarding',
      'b2b.privacy': 'Your list is used only to plan deliveries — never sold or shared.',
      'b2b.b1': 'Employee birthdays — handled',
      'b2b.b2': 'Client appreciation — done',
      'b2b.b3': 'Holidays — covered',
      'b2b.support': 'No spreadsheets. No reminders. No stress.',
      'b2b.howTitle': 'How it works',
      'b2b.w1': 'Send us your list (employees or clients)',
      'b2b.w2': 'We organize important dates',
      'b2b.w3': 'We deliver gifts automatically',
      'b2b.inclTitle': 'What’s included',
      'b2b.i1': 'Flowers',
      'b2b.i2': 'Cake or gift box',
      'b2b.i3': 'Personalized message',
      'b2b.pro': 'Always on time. Always professional.',
      'b2b.priceLead': 'Custom pricing based on team size',
      'b2b.ex1': '10 people → from $900',
      'b2b.ex2': '25 people → from $2,000',
      'b2b.ctaPrimary': 'Request a custom plan',
      'b2b.f.company': 'Company name',
      'b2b.f.name': 'Your name',
      'b2b.f.email': 'Email',
      'b2b.f.count': 'Number of people',
      'b2b.f.msg': 'Message',
      'b2b.ph.company': 'Company name',
      'b2b.ph.name': 'Your name',
      'b2b.ph.email': 'Email',
      'b2b.ph.count': 'Number of people',
      'b2b.ph.msg': 'Message (optional)',
      'b2b.submit': 'Get my custom plan',
      'b2b.micro': 'We’ll reply within 24 hours',
      'b2b.success': 'Thanks — we’ll be in touch soon.',
      'b2b.err': 'Please fill in all required fields.',
      'footer.b2b': 'For companies & teams → Request a custom plan',
      'footer.contact': 'Contact: <a href="mailto:nevfordat@gmail.com">nevfordat@gmail.com</a>',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',
      'footer.refund': 'Refund Policy',
    },
    ru: {
      'nav.how': 'Как это работает',
      'nav.pricing': 'Тарифы',
      'nav.faq': 'FAQ',
      'hero.pill': 'Подписка‑подарок • 4 доставки / год • Чикаго',
      'hero.headline': 'Больше никаких забытых важных дат',
      'hero.subheadline': 'Мы автоматически доставляем торт и цветы 4 раза в год — и вы всегда выглядите тем самым «внимательным».',
      'hero.micro': 'Займёт меньше 2 минут',
      'hero.trust': 'Без стресса. Без паники в последний момент. Без неловких извинений.',
      'hero.hook': 'Вам не нужно «лучше помнить». Вам нужна система.',
      'hero.shot1': 'когда даже плохая погода не портит вам настроение',
      'hero.shot2': 'Ваш календарь: наконец спокойно',
      'hero.shot3': 'Вы: принимаете заслуженный кредит',
      'hero.shot4': 'Счастливое лицо — и букет прилагается',
      'hero.shot5': 'Тот самый момент: «ты попал в точку»',
      'problem.title': 'Всегда начинается одинаково',
      'problem.l1': 'Вы забыли про день рождения.',
      'problem.l2': 'Пропустили годовщину.',
      'problem.l3': 'Купили что‑то на бегу… и это было видно.',
      'problem.m1': 'Дело не в том, что вам всё равно.',
      'problem.m2': 'Просто у вас слишком много всего.',
      'problem.m3': 'И почему‑то… именно эти моменты важнее всего.',
      'strip.eyebrow': 'Чикаго не замедляется. Важные даты — тоже.',
      'strip.line': 'Не нужно больше силы воли. Нужна одна настройка — и дальше вы “в порядке”.',
      'solution.title': 'Мы берём это на себя.',
      'solution.p1': 'Вы выбираете 4 важные даты. Добавляете данные доставки. Остальное — наша работа.',
      'solution.p2': 'Вы не забываете. Вы всегда «попадаете».',
      'solution.p3': '<strong>Облегчение</strong> выглядит так: спокойная неделя, уверенный вы, счастливая она.',
      'solution.cardTitle': 'Меньше нагрузки в голове. Больше «вау».',
      'solution.c1': 'Настроили один раз',
      'solution.c2': 'Мы доставляем 4 раза в год',
      'solution.c3': 'Вы выглядите внимательным каждый раз (даже в самые загруженные недели)',
      'how.title': 'Как это работает',
      'how.s1': 'Выберите 4 даты',
      'how.s2': 'Введите адреса доставки',
      'how.s3': 'Расслабьтесь — мы доставим вовремя',
      'incl.title': 'В каждой доставке:',
      'incl.i1': 'Свежие цветы',
      'incl.i2': 'Хороший торт',
      'incl.i3': 'Персональное сообщение',
      'incl.note': 'Ровно тогда, когда это важно.',
      'pricing.title': 'Тарифы',
      'pricing.value': 'Меньше $1.10 в день — чтобы не забывать то, что важнее всего.',
      'pricing.basic.tier': 'Basic',
      'pricing.basic.price': '$399/год',
      'pricing.basic.b1': '4 стандартные доставки',
      'pricing.basic.b2': 'Торт + цветы',
      'pricing.basic.b3': 'Фиксированный график',
      'pricing.basic.cta': 'Начать',
      'pricing.popular': 'САМЫЙ ПОПУЛЯРНЫЙ',
      'pricing.premium.tier': 'Premium',
      'pricing.premium.price': '$599/год',
      'pricing.premium.b1': 'Лучшие торты и букеты',
      'pricing.premium.b2': 'Персональное сообщение',
      'pricing.premium.b3': 'Подтверждение доставки',
      'pricing.premium.cta': 'Закрепить даты',
      'pricing.vip.tier': 'VIP',
      'pricing.vip.price': '$799/год',
      'pricing.vip.b1': 'Премиальные дизайны',
      'pricing.vip.b2': 'Изменения в последний момент',
      'pricing.vip.b3': 'Сюрприз‑апгрейды',
      'pricing.vip.b4': 'Оплата двумя равными частями в течение 2 месяцев',
      'pricing.vip.b5': 'Доставка в согласованное время ±10 минут',
      'pricing.vip.cta': 'Хочу VIP',
      'scenarios.title': 'Жизненные сценарии',
      'scenarios.c1': 'Годовщина? Закрыто.',
      'scenarios.c2': 'День рождения? Готово.',
      'scenarios.c3': '14 февраля? Сделано.',
      'scenarios.p': 'Вы просто приходите — и принимаете комплименты. (Мы не скажем.)',
      'proof.title': 'Отзывы',
      'proof.q1': '«Спас годовщину. Серьёзно.»',
      'proof.q2': '«Она думала, что я всё спланировал.»',
      'proof.q3': '«Лучшие деньги, которые я потратил за долгое время.»',
      'urgency.h': 'Мы берём ограниченное число клиентов в каждом городе.',
      'urgency.p': 'Когда места заканчиваются — всё.',
      'final.h1': 'Хватит нервничать из‑за важных дат',
      'final.h2': 'Начните появляться так, будто вы всё заранее спланировали',
      'final.cta': 'Закрепить даты',
      'final.micro': 'Это вы покупаете себе спокойствие.',
      'form.for.label': 'Для кого это?',
      'form.for.ph': 'Её имя (или кто‑то важный)',
      'form.date.label': 'Выберите важную дату',
      'form.addr.label': 'Адрес доставки',
      'form.addr.ph': 'Адрес доставки',
      'form.more': 'Добавить ещё 3 даты (рекомендуем)',
      'form.plan': 'Тариф',
      'form.submit': 'Подтвердить даты',
      'form.sec': 'Безопасная оплата. Никаких скрытых платежей.',
      'form.agree': 'Продолжая, вы соглашаетесь с <a href="privacy.html">Политикой конфиденциальности</a> и <a href="terms.html">Условиями сервиса</a>.',
      'success.t': 'Готово.',
      'success.p': 'Больше никаких забытых дат.<br />Больше никакого стресса в последний момент.',
      'success.f': 'Дальше — наша забота.',
      'faq.quick': 'Быстрый FAQ',
      'faq.title': 'FAQ',
      'faq.q1': 'Можно менять даты?',
      'faq.a1': 'Да, в зависимости от тарифа.',
      'faq.q2': 'А если я перееду?',
      'faq.a2': 'Адрес доставки можно обновить в любой момент.',
      'faq.q3': 'А если я забуду всё настроить?',
      'faq.a3': 'Мы напомним перед каждой доставкой.',
      'side.relief': '<strong>Облегчение</strong> — вот что вы покупаете.',
      'side.note': 'Торт и цветы — просто способ это показать.',
      'sticky.h': 'Больше никаких забытых важных дат',
      'sticky.p': 'Без паники. Без стресса. Просто: «как ты это спланировал?»',
      'cta.lock4': 'Закрепить 4 даты',
      'cta.lock': 'Закрепить даты',
      'err.incomplete': 'Не бросайте это — будущий вы потом пожалеете.',
      'err.pay': 'Что‑то пошло не так. Попробуйте ещё раз — мы рядом.',
      'hero.b2blink': 'Для команды? → Бизнес‑тарифы',
      'b2b.label': 'Для бизнеса',
      'b2b.headline': 'Не пропускайте важные даты с командой и клиентами',
      'b2b.sub': 'Мы автоматически доставляем продуманные подарки — без ручного управления.',
      'b2b.trust1': 'Чикаго',
      'b2b.trust2': 'Конфиденциальные списки',
      'b2b.trust3': 'Счета для юрлиц',
      'b2b.formTitle': 'Индивидуальный коммерческий расчёт',
      'b2b.formSub': 'То же качество сервиса, что и у личных подписок.',
      'b2b.priceFoot': 'Оплата по счёту · персональное подключение',
      'b2b.privacy': 'Список используем только для планирования доставок — не продаём и не передаём третьим лицам.',
      'b2b.b1': 'Дни рождения сотрудников — закрыто',
      'b2b.b2': 'Благодарность клиентам — готово',
      'b2b.b3': 'Праздники — под контролем',
      'b2b.support': 'Никаких таблиц. Никаких напоминаний. Никакого стресса.',
      'b2b.howTitle': 'Как это работает',
      'b2b.w1': 'Пришлите список (сотрудники или клиенты)',
      'b2b.w2': 'Мы систематизируем важные даты',
      'b2b.w3': 'Мы доставляем подарки автоматически',
      'b2b.inclTitle': 'Что входит',
      'b2b.i1': 'Цветы',
      'b2b.i2': 'Торт или подарочный набор',
      'b2b.i3': 'Персональное сообщение',
      'b2b.pro': 'Всегда вовремя. Всегда профессионально.',
      'b2b.priceLead': 'Индивидуальная цена в зависимости от размера команды',
      'b2b.ex1': '10 человек — от $900',
      'b2b.ex2': '25 человек — от $2,000',
      'b2b.ctaPrimary': 'Запросить индивидуальный план',
      'b2b.f.company': 'Название компании',
      'b2b.f.name': 'Ваше имя',
      'b2b.f.email': 'Email',
      'b2b.f.count': 'Количество человек',
      'b2b.f.msg': 'Сообщение',
      'b2b.ph.company': 'Название компании',
      'b2b.ph.name': 'Ваше имя',
      'b2b.ph.email': 'Email',
      'b2b.ph.count': 'Количество человек',
      'b2b.ph.msg': 'Сообщение (необязательно)',
      'b2b.submit': 'Получить мой план',
      'b2b.micro': 'Ответим в течение 24 часов',
      'b2b.success': 'Спасибо — скоро свяжемся.',
      'b2b.err': 'Заполните все обязательные поля.',
      'footer.b2b': 'Для компаний и команд → Индивидуальный план',
      'footer.contact': 'Контакт: <a href="mailto:nevfordat@gmail.com">nevfordat@gmail.com</a>',
      'footer.privacy': 'Политика конфиденциальности',
      'footer.terms': 'Условия сервиса',
      'footer.refund': 'Политика возвратов',
    },
    uk: {
      'nav.how': 'Як це працює',
      'nav.pricing': 'Ціни',
      'nav.faq': 'FAQ',
      'hero.pill': 'Підписка‑подарунок • 4 доставки / рік • Чикаго',
      'hero.headline': 'Більше ніяких забутих важливих дат',
      'hero.subheadline': 'Ми автоматично доставляємо торт і квіти 4 рази на рік — і ви завжди виглядаєте тим самим «уважним».',
      'hero.micro': 'Менше ніж за 2 хвилини',
      'hero.trust': 'Без стресу. Без паніки в останню хвилину. Без незручних вибачень.',
      'hero.hook': 'Вам не треба «краще пам’ятати». Вам потрібна система.',
      'hero.shot1': 'коли навіть погана погода не псує вам настрій',
      'hero.shot2': 'Ваш календар: нарешті спокій',
      'hero.shot3': 'Ви: приймаєте заслужений кредит',
      'hero.shot4': 'Щасливе обличчя — і букет у комплекті',
      'hero.shot5': 'Той самий момент: «ти влучив у точку»',
      'problem.title': 'Завжди починається однаково',
      'problem.l1': 'Ви забули про її день народження.',
      'problem.l2': 'Пропустили річницю.',
      'problem.l3': 'Купили щось в останню хвилину… і це було видно.',
      'problem.m1': 'Справа не в тому, що вам байдуже.',
      'problem.m2': 'Просто у вас занадто багато всього.',
      'problem.m3': 'І чомусь… саме ці моменти найважливіші.',
      'strip.eyebrow': 'Чикаго не сповільнюється. Важливі дати — теж.',
      'strip.line': 'Не потрібно більше сили волі. Потрібне одне налаштування — і далі ви “в порядку”.',
      'solution.title': 'Ми беремо це на себе.',
      'solution.p1': 'Ви обираєте 4 важливі дати. Додаєте дані доставки. Решту робимо ми.',
      'solution.p2': 'Ви не забуваєте. Ви завжди «влучаєте».',
      'solution.p3': '<strong>Полегшення</strong> виглядає так: спокійний тиждень, впевнений ви, щаслива вона.',
      'solution.cardTitle': 'Менше в голові. Більше «вау».',
      'solution.c1': 'Налаштували один раз',
      'solution.c2': 'Ми доставляємо 4 рази на рік',
      'solution.c3': 'Ви виглядаєте уважним щоразу (навіть у найбільш завантажені тижні)',
      'how.title': 'Як це працює',
      'how.s1': 'Оберіть 4 дати',
      'how.s2': 'Введіть адреси доставки',
      'how.s3': 'Розслабтесь — ми доставимо вчасно',
      'incl.title': 'Кожна доставка містить:',
      'incl.i1': 'Свіжі квіти',
      'incl.i2': 'Якісний торт',
      'incl.i3': 'Персональне повідомлення',
      'incl.note': 'Саме тоді, коли це важливо.',
      'pricing.title': 'Ціни',
      'pricing.value': 'Менше $1.10 на день — щоб не забувати те, що найважливіше.',
      'pricing.basic.tier': 'Basic',
      'pricing.basic.price': '$399/рік',
      'pricing.basic.b1': '4 стандартні доставки',
      'pricing.basic.b2': 'Торт + квіти',
      'pricing.basic.b3': 'Фіксований графік',
      'pricing.basic.cta': 'Почати',
      'pricing.popular': 'НАЙПОПУЛЯРНІШЕ',
      'pricing.premium.tier': 'Premium',
      'pricing.premium.price': '$599/рік',
      'pricing.premium.b1': 'Кращі торти та букети',
      'pricing.premium.b2': 'Персональне повідомлення',
      'pricing.premium.b3': 'Підтвердження доставки',
      'pricing.premium.cta': 'Закріпити дати',
      'pricing.vip.tier': 'VIP',
      'pricing.vip.price': '$799/рік',
      'pricing.vip.b1': 'Преміальні дизайни',
      'pricing.vip.b2': 'Зміни в останню хвилину',
      'pricing.vip.b3': 'Сюрприз‑апгрейди',
      'pricing.vip.b4': 'Оплата двома рівними частинами протягом 2 місяців',
      'pricing.vip.b5': 'Доставка протягом ±10 хвилин від узгодженого часу',
      'pricing.vip.cta': 'Хочу VIP',
      'scenarios.title': 'Життєві сценарії',
      'scenarios.c1': 'Річниця? Закрито.',
      'scenarios.c2': 'День народження? Готово.',
      'scenarios.c3': 'День Валентина? Зроблено.',
      'scenarios.p': 'Ви просто приходите — і приймаєте компліменти. (Ми мовчатимемо.)',
      'proof.title': 'Відгуки',
      'proof.q1': '«Врятувало річницю. Серйозно.»',
      'proof.q2': '«Вона думала, що я все спланував.»',
      'proof.q3': '«Найкращі гроші, які я витратив за довгий час.»',
      'urgency.h': 'Ми беремо обмежену кількість клієнтів у кожному місті.',
      'urgency.p': 'Коли місця закінчуються — все.',
      'final.h1': 'Досить нервувати через важливі дати',
      'final.h2': 'Почніть з’являтися так, ніби ви все спланували',
      'final.cta': 'Закріпити дати',
      'final.micro': 'Це ви купуєте собі спокій.',
      'form.for.label': 'Для кого це?',
      'form.for.ph': 'Її ім’я (або хтось важливий)',
      'form.date.label': 'Оберіть важливу дату',
      'form.addr.label': 'Адреса доставки',
      'form.addr.ph': 'Адреса доставки',
      'form.more': 'Додати ще 3 дати (рекомендуємо)',
      'form.plan': 'Тариф',
      'form.submit': 'Підтвердити дати',
      'form.sec': 'Безпечна оплата. Жодних прихованих платежів.',
      'form.agree': 'Продовжуючи, ви погоджуєтеся з <a href="privacy.html">Політикою конфіденційності</a> та <a href="terms.html">Умовами сервісу</a>.',
      'success.t': 'Готово.',
      'success.p': 'Більше ніяких забутих дат.<br />Більше ніякого стресу в останню хвилину.',
      'success.f': 'Далі — наша справа.',
      'faq.quick': 'Швидкий FAQ',
      'faq.title': 'FAQ',
      'faq.q1': 'Чи можу я змінювати дати?',
      'faq.a1': 'Так, залежно від вашого тарифу.',
      'faq.q2': 'А якщо я переїду?',
      'faq.a2': 'Адресу доставки можна оновити будь‑коли.',
      'faq.q3': 'А якщо я забуду все налаштувати?',
      'faq.a3': 'Ми нагадаємо перед кожною доставкою.',
      'side.relief': '<strong>Полегшення</strong> — це ваш продукт.',
      'side.note': 'Торт і квіти — лише спосіб показати це.',
      'sticky.h': 'Більше ніяких забутих важливих дат',
      'sticky.p': 'Без паніки. Без стресу. Просто: «як ти це спланував?»',
      'cta.lock4': 'Закріпити 4 дати',
      'cta.lock': 'Закріпити дати',
      'err.incomplete': 'Не залишайте це недоробленим — майбутній ви пошкодує.',
      'err.pay': 'Щось пішло не так. Спробуйте ще раз — ми поруч.',
      'hero.b2blink': 'Для команди? → Бізнес‑тарифи',
      'b2b.label': 'Для бізнесу',
      'b2b.headline': 'Не пропускайте важливі дати з командою та клієнтами',
      'b2b.sub': 'Ми автоматично доставляємо продумані подарунки — без ручного керування.',
      'b2b.trust1': 'Чикаго',
      'b2b.trust2': 'Конфіденційні списки',
      'b2b.trust3': 'Рахунки для бізнесу',
      'b2b.formTitle': 'Індивідуальний комерційний розрахунок',
      'b2b.formSub': 'Та сама якість сервісу, що й у особистих підписок.',
      'b2b.priceFoot': 'Оплата за рахунком · персональне підключення',
      'b2b.privacy': 'Список використовуємо лише для планування доставок — не продаємо і не передаємо третім особам.',
      'b2b.b1': 'Дні народження співробітників — закрито',
      'b2b.b2': 'Подяка клієнтам — готово',
      'b2b.b3': 'Свята — під контролем',
      'b2b.support': 'Жодних таблиць. Жодних нагадувань. Жодного стресу.',
      'b2b.howTitle': 'Як це працює',
      'b2b.w1': 'Надішліть список (співробітники або клієнти)',
      'b2b.w2': 'Ми систематизуємо важливі дати',
      'b2b.w3': 'Ми доставляємо подарунки автоматично',
      'b2b.inclTitle': 'Що входить',
      'b2b.i1': 'Квіти',
      'b2b.i2': 'Торт або подарунковий набір',
      'b2b.i3': 'Персональне повідомлення',
      'b2b.pro': 'Завжди вчасно. Завжди професійно.',
      'b2b.priceLead': 'Індивідуальна ціна залежно від розміру команди',
      'b2b.ex1': '10 осіб — від $900',
      'b2b.ex2': '25 осіб — від $2,000',
      'b2b.ctaPrimary': 'Запитати індивідуальний план',
      'b2b.f.company': 'Назва компанії',
      'b2b.f.name': 'Ваше ім’я',
      'b2b.f.email': 'Email',
      'b2b.f.count': 'Кількість осіб',
      'b2b.f.msg': 'Повідомлення',
      'b2b.ph.company': 'Назва компанії',
      'b2b.ph.name': 'Ваше ім’я',
      'b2b.ph.email': 'Email',
      'b2b.ph.count': 'Кількість осіб',
      'b2b.ph.msg': 'Повідомлення (необов’язково)',
      'b2b.submit': 'Отримати мій план',
      'b2b.micro': 'Відповімо протягом 24 годин',
      'b2b.success': 'Дякуємо — скоро зв’яжемося.',
      'b2b.err': 'Заповніть усі обов’язкові поля.',
      'footer.b2b': 'Для компаній і команд → Індивідуальний план',
      'footer.contact': 'Контакт: <a href="mailto:nevfordat@gmail.com">nevfordat@gmail.com</a>',
      'footer.privacy': 'Політика конфіденційності',
      'footer.terms': 'Умови сервісу',
      'footer.refund': 'Політика повернень',
    },
  };

  const form = document.getElementById('checkout-form');
  const err = document.getElementById('form-error');
  const ok = document.getElementById('form-success');

  // Hero carousel (photos / 3 seconds)
  const HERO_PHOTOS = [
    {
      src: 'https://images.unsplash.com/photo-1538867596473-4cfe7c15778e?auto=format&fit=crop&w=2000&q=85',
      alt: 'A couple walking in Chicago under an umbrella',
      captionKey: 'hero.shot1',
    },
    {
      src: 'https://images.unsplash.com/photo-1574391930446-e2ef6c8a16f7?auto=format&fit=crop&w=2000&q=85',
      alt: 'A couple silhouetted in front of the Chicago skyline at night',
      captionKey: 'hero.shot3',
    },
    {
      src: 'https://images.unsplash.com/photo-1709056842164-76b94fef9782?auto=format&fit=crop&w=2000&q=85',
      alt: 'A woman walking down a city street holding a bouquet of flowers',
      captionKey: 'hero.shot4',
    },
    {
      src: 'https://images.unsplash.com/photo-1758565177095-f3dbdbd00e4f?auto=format&fit=crop&w=2000&q=85',
      alt: 'A woman holding a large bouquet of flowers outdoors',
      captionKey: 'hero.shot5',
    },
  ];

  function getLang(){
    const q = new URLSearchParams(window.location.search).get('lang');
    if(q && (q === 'en' || q === 'ru' || q === 'uk')) return q;
    const stored = localStorage.getItem(STORAGE_LANG);
    if(stored === 'en' || stored === 'ru' || stored === 'uk') return stored;
    return 'en';
  }

  function setHeroCaptionForLang(lang){
    const cap = document.querySelector('[data-carousel-caption="hero"]');
    const img = document.querySelector('img[data-carousel="hero"]');
    if(!cap || !img) return;
    const idx = Number(img.getAttribute('data-hero-idx') || '0');
    const item = HERO_PHOTOS[idx] || HERO_PHOTOS[0];
    const val = I18N[lang][item.captionKey];
    if(typeof val === 'string') cap.textContent = val;
  }

  function setLang(lang){
    if(!(lang === 'en' || lang === 'ru' || lang === 'uk')) return;
    localStorage.setItem(STORAGE_LANG, lang);
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if(!key) return;
      const val = I18N[lang][key];
      if(typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if(!key) return;
      const val = I18N[lang][key];
      if(typeof val === 'string') el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const key = el.getAttribute('data-i18n-ph');
      if(!key) return;
      const val = I18N[lang][key];
      if(typeof val === 'string') el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('.lang__btn').forEach((btn) => {
      const L = btn.getAttribute('data-lang');
      btn.setAttribute('aria-pressed', L === lang ? 'true' : 'false');
    });

    // also update carousel caption to match current language
    setHeroCaptionForLang(lang);
  }

  function showError(message){
    ok.hidden = true;
    err.textContent = message;
    err.hidden = false;
  }

  function showSuccess(){
    err.hidden = true;
    ok.hidden = false;
    ok.scrollIntoView({behavior:'smooth', block:'nearest'});
  }

  function requiredFilled(el){
    return el && String(el.value || '').trim().length > 0;
  }

  // Language switcher
  document.querySelectorAll('.lang__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const L = btn.getAttribute('data-lang');
      if(L) setLang(L);
    });
  });
  setLang(getLang());

  // Start hero carousel
  (function initHeroCarousel(){
    const img = document.querySelector('img[data-carousel="hero"]');
    const cap = document.querySelector('[data-carousel-caption="hero"]');
    if(!img || !cap) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduceMotion) return;

    let idx = 0;
    img.setAttribute('data-hero-idx', String(idx));

    function apply(i){
      const lang = getLang();
      const item = HERO_PHOTOS[i];
      img.setAttribute('data-hero-idx', String(i));
      img.classList.add('is-fading');
      window.setTimeout(() => {
        img.src = item.src;
        img.alt = item.alt;
        const txt = I18N[lang][item.captionKey];
        if(typeof txt === 'string') cap.textContent = txt;
        img.classList.remove('is-fading');
      }, 220);
    }

    // preload others
    HERO_PHOTOS.slice(1).forEach((p) => { const im = new Image(); im.src = p.src; });

    window.setInterval(() => {
      idx = (idx + 1) % HERO_PHOTOS.length;
      apply(idx);
    }, 3000);
  })();

  const b2bForm = document.getElementById('b2b-form');
  const b2bErr = document.getElementById('b2b-form-error');
  const b2bOk = document.getElementById('b2b-form-success');

  if(b2bForm && b2bErr && b2bOk){
    b2bForm.addEventListener('submit', function(e){
      e.preventDefault();
      const company = document.getElementById('b2b-company');
      const name = document.getElementById('b2b-name');
      const email = document.getElementById('b2b-email');
      const count = document.getElementById('b2b-count');
      const L = getLang();

      if(!requiredFilled(company) || !requiredFilled(name) || !requiredFilled(email) || !requiredFilled(count)){
        b2bOk.hidden = true;
        b2bErr.textContent = I18N[L]['b2b.err'];
        b2bErr.hidden = false;
        return;
      }

      const em = String(email.value || '').trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){
        b2bOk.hidden = true;
        b2bErr.textContent = I18N[L]['b2b.err'];
        b2bErr.hidden = false;
        return;
      }

      b2bErr.hidden = true;
      b2bOk.hidden = false;
      b2bForm.reset();
      b2bOk.scrollIntoView({behavior:'smooth', block:'nearest'});
    });
  }

  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();

      const forWho = document.getElementById('forWho');
      const date1 = document.getElementById('date1');
      const addr1 = document.getElementById('addr1');

      if(!requiredFilled(forWho) || !requiredFilled(date1) || !requiredFilled(addr1)){
        showError(I18N[getLang()]['err.incomplete']);
        return;
      }

      // “Payment fails” demo trigger: if name contains FAIL
      if(String(forWho.value).toUpperCase().includes('FAIL')){
        showError(I18N[getLang()]['err.pay']);
        return;
      }

      showSuccess();
      form.reset();
    });
  }
})();
