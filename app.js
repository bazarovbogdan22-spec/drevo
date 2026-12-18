// ===== Направления. Цифра после профессии: номер смежного направления (0–8) =====
const DIRECTIONS = [
  { name: 'IT и данные',
    p9: 'IT-колледж или техникум, свои проекты, затем при желании вуз.',
    p11: 'Вуз: программная инженерия, анализ данных или кибербезопасность.',
    list: 'Frontend-разработчик 4,Backend-разработчик 1,Мобильный разработчик 4,Разработчик игр 4,Тестировщик ПО 6,Аналитик данных 5,Дата-сайентист 5,Инженер машинного обучения 1,Специалист по кибербезопасности 6,Системный администратор 1,DevOps-инженер 1,Администратор баз данных 6,Системный аналитик 5,IT-менеджер 5,Архитектор программных систем 1,Биоинформатик 2,ГИС-специалист 7,Преподаватель программирования 3' },
  { name: 'Инженерия и производство',
    p9: 'Технический колледж: электроника, автоматика, мехатроника или стройка.',
    p11: 'Инженерный факультет; сделай упор на математику и физику.',
    list: 'Инженер-конструктор 4,Инженер-робототехник 0,Инженер-электронщик 0,Энергетик 7,Электрик 8,Инженер-строитель 5,Архитектор 4,Автомеханик 8,Авиационный инженер 0,Пилот 8,Машинист поезда 6,Инженер-технолог 5,Мехатроник 0,Сварщик 8,Оператор станков с ЧПУ 0,Нефтегазовый инженер 7,Горный инженер 7,Инженер связи 0,Инженер по охране труда 6,Геодезист 7,Инженер солнечной энергетики 7' },
  { name: 'Медицина и здоровье',
    p9: 'Медицинский колледж или лицей с углублённой биологией и химией.',
    p11: 'Медицинский или биологический вуз; готовь биологию и химию.',
    list: 'Терапевт 3,Хирург 1,Педиатр 3,Стоматолог 4,Медсестра или медбрат 3,Фельдшер 6,Фармацевт 5,Врач-лаборант 0,Генетик 0,Биотехнолог 1,Офтальмолог 1,Кардиолог 0,Психиатр 3,Реабилитолог 8,Эпидемиолог 7,Диетолог 8,Рентгенолог 1,Микробиолог 7' },
  { name: 'Психология и образование',
    p9: 'Педагогический колледж или гуманитарный лицей, затем вуз.',
    p11: 'Факультет психологии, педагогики или языков; попробуй волонтёрство.',
    list: 'Психолог 2,Учитель-предметник 4,Воспитатель 4,Учитель начальных классов 4,Логопед 2,Дефектолог 2,Социальный работник 6,Репетитор 5,HR-специалист 5,Карьерный консультант 5,Методист курсов 0,Бизнес-тренер 5,Переводчик 4,Лингвист 0,Социолог 5' },
  { name: 'Дизайн и медиа',
    p9: 'Колледж дизайна или искусств и сбор портфолио.',
    p11: 'Вуз по дизайну, журналистике или медиа; портфолио начни уже сейчас.',
    list: 'UX/UI-дизайнер 0,Графический дизайнер 5,Дизайнер интерьера 1,Дизайнер одежды 8,Промышленный дизайнер 1,Иллюстратор 3,Аниматор 0,3D-художник 0,Фотограф 8,Видеомонтажёр 0,Режиссёр 3,Видеооператор 1,Журналист 6,Копирайтер 5,Редактор 3,SMM-специалист 5,Продюсер контента 5,Звукорежиссёр 1,Музыкант 3,Актёр 3,Ландшафтный дизайнер 7' },
  { name: 'Экономика и бизнес',
    p9: 'Колледж экономики или торговли, первые учебные бизнес-проекты.',
    p11: 'Вуз по экономике, менеджменту или маркетингу; подтяни математику.',
    list: 'Экономист 0,Бухгалтер 6,Финансовый аналитик 0,Аудитор 6,Банковский специалист 3,Маркетолог 4,Менеджер по продажам 8,Предприниматель 4,Менеджер проектов 3,Продакт-менеджер 0,Логист 1,Специалист по ВЭД 6,Бизнес-аналитик 0,Финансовый консультант 3,Специалист по закупкам 6,PR-менеджер 4,Страховой специалист 6,Риелтор 8' },
  { name: 'Право и безопасность',
    p9: 'Юридический колледж или лицей с правом и историей.',
    p11: 'Юридический вуз или академия; подтяни историю и языки.',
    list: 'Юрист 5,Адвокат 3,Прокурор 3,Судья 3,Нотариус 5,Следователь 0,Криминалист 2,Таможенный инспектор 5,Налоговый инспектор 5,Дипломат 4,Спасатель 2,Пожарный 1,Офицер 8' },
  { name: 'Природа и экология',
    p9: 'Аграрный или лесной колледж с практикой в хозяйстве.',
    p11: 'Аграрный, ветеринарный, геологический или экологический вуз.',
    list: 'Эколог 6,Агроном 1,Ветеринар 2,Зоотехник 5,Биолог-исследователь 2,Лесовод 6,Геолог 1,Гидролог 1,Метеоролог 0,Садовод-флорист 4,Технолог пищевого производства 1,Кинолог 6' },
  { name: 'Сервис, туризм и спорт',
    p9: 'Колледж сервиса, туризма, кулинарии или спорта.',
    p11: 'Вуз по туризму, гостиничному делу или физической культуре.',
    list: 'Повар 4,Кондитер 4,Менеджер отеля 5,Менеджер по туризму 5,Гид-экскурсовод 3,Бортпроводник 2,Ресторатор 5,Бариста 4,Парикмахер-стилист 4,Визажист 4,Косметолог 2,Фитнес-тренер 2,Спортивный тренер 3,Организатор мероприятий 5' }
];
const PROFESSIONS = DIRECTIONS.flatMap((d, main) => d.list.split(',').map(s =>
  ({ name: s.slice(0, -2), main, extra: Number(s.slice(-1)) })));

// ===== Вопросы: в каждом блоке по одному на направление, в том же порядке =====
const BLOCKS = [
  ['Характер и интересы', ['Мне нравится разбираться в программах и гаджетах', 'Мне интересно, как устроены машины и механизмы', 'Мне интересно, как работает тело человека и как лечат болезни', 'Друзья часто приходят ко мне за советом', 'Я люблю придумывать образы, истории или дизайн', 'Мне интересно, как бизнес зарабатывает деньги', 'Мне важно отстаивать справедливость', 'Мне хорошо рядом с животными и растениями', 'Мне нравится принимать гостей, путешествовать или заниматься спортом']],
  ['Склад ума и темп работы', ['Я могу долго искать ошибку, пока всё не заработает', 'Я люблю собирать и чинить вещи руками', 'Я сохраняю спокойствие, когда кому-то срочно нужна помощь', 'Я умею терпеливо объяснять сложное простыми словами', 'Я замечаю детали: цвет, звук, композицию', 'Мне нравится планировать, считать выгоду и организовывать людей', 'Мне комфортно работать по чётким правилам и проверять факты', 'Я хочу работать на свежем воздухе, а не только в офисе', 'Мне нравится подвижный ритм и новые люди каждый день']],
  ['Школьные предметы', ['Мне нравятся информатика и логические задачи', 'Мне интересны физика и черчение', 'Мне интересны биология и химия', 'Мне нравятся уроки, где обсуждают людей и их поступки', 'Мне нравятся рисование, музыка или создание видео', 'Мне нравится применять математику к деньгам и экономике', 'Мне нравятся история и право', 'Мне интересны география и экология', 'Мне нравятся физкультура или иностранные языки']]
];
const SCALE = ['Совсем не про меня', 'Скорее нет', 'Скорее да', 'Точно про меня'];
const QUESTIONS = BLOCKS.flatMap(([topic, list]) => list.map((title, dir) =>
  ({ topic, title, options: SCALE.map((text, value) => ({ text, points: { [dir]: value }, reason: title })) })));

const goal = (text, ids) => ({ text, reason: text, points: Object.fromEntries(ids.map(i => [i, 1])) });
QUESTIONS.push({ topic: 'Цель и ступень', title: 'Где ты сейчас и чего хочешь?', needsGrade: true, options: [
  goal('Быстрее начать зарабатывать', [1, 8]),
  goal('Стать сильным узким специалистом', [0, 2]),
  goal('Помогать людям и защищать их', [3, 6]),
  goal('Создавать что-то своё', [4, 5]),
  goal('Беречь природу и животных', [7])
] });

// ===== Состояние =====
const MARGIN = 1;   // соперник должен обойти лидера больше чем на 1 балл
const DELAY = 220;  // выход вопроса, мс
const MAX = 10;     // 3 утверждения по 3 балла + 1 за цель

let step, scores, answers, grade, leader, order;
let locked = false;

function reset() {
  step = 0;
  scores = DIRECTIONS.map(() => 0);
  answers = [];
  grade = null;
  leader = null;
  order = DIRECTIONS.map((_, i) => i);
}

const quizSection = document.querySelector('#quiz');
const stepEl = document.querySelector('.quiz-step');
const progressFill = document.querySelector('.progress-fill');
const ratingList = document.querySelector('.rating-list');
const ratingNote = document.querySelector('.rating-note');

// ===== Тест =====
function renderQuestion() {
  const q = QUESTIONS[step];
  const grades = q.needsGrade ? `<div class="grades">${[9, 11].map(g =>
    `<button type="button" class="quiz-option-btn" data-grade="${g}" aria-pressed="false">После ${g} класса</button>`).join('')}</div>
    <p class="hint">Сначала выбери класс, затем цель.</p>` : '';

  stepEl.innerHTML = `
    <p class="counter">Вопрос ${step + 1} из ${QUESTIONS.length}. ${q.topic}</p>
    <h2 tabindex="-1">${q.title}</h2>
    ${grades}
    <div class="options">${q.options.map((o, i) =>
      `<button type="button" class="quiz-option-btn" data-option="${i}" ${q.needsGrade ? 'disabled' : ''}>${o.text}</button>`).join('')}</div>
    ${step ? '<button type="button" class="btn btn-ghost back" data-back>Назад</button>' : ''}`;
}

function topProfessions() {
  const fit = p => scores[p.main] * 2 + scores[p.extra];
  const sorted = [...PROFESSIONS].sort((a, b) => fit(b) - fit(a) || order.indexOf(a.main) - order.indexOf(b.main));
  const picked = [sorted.find(p => p.main === leader)]; // первое место из направления-лидера
  for (const p of sorted) {
    if (picked.length === 5) break;
    // не больше трёх профессий из одного направления
    if (!picked.includes(p) && picked.filter(x => x.main === p.main).length < 3) picked.push(p);
  }
  return picked;
}

function renderResult() {
  const dir = DIRECTIONS[leader];
  const sorted = [...scores].sort((a, b) => b - a);
  const reasons = answers.filter(a => a.points[leader] >= 2).map(a => `«${a.reason}»`);

  stepEl.innerHTML = `
    <div class="result">
      <p>Твоё направление после ${grade} класса</p>
      <h2 tabindex="-1">${dir.name}</h2>
      ${sorted[0] - sorted[3] <= 1 ? '<p><b>Интересы пока почти равные</b>, поэтому считай результат предварительным.</p>' : ''}
      <h3>Топ-5 профессий для тебя</h3>
      <ol class="top5">${topProfessions().map(p =>
        `<li><b>${p.name}</b><span>${DIRECTIONS[p.main].name}</span></li>`).join('')}</ol>
      <p><b>Траектория:</b> ${dir['p' + grade]}</p>
      ${reasons.length ? `<p><b>Почему:</b> ты отмечаешь, что это про тебя: ${reasons.join(', ')}.</p>` : ''}
      <p><b>Присмотрись:</b> «${DIRECTIONS[order[1]].name}» ${scores[order[1]] >= scores[leader] ? 'идёт вплотную' : 'на втором месте'}.</p>
      <p>Это подсказка, а не приговор. Обсуди результат с родителями и учителем.</p>
    </div>
    <button type="button" class="btn" data-restart>Пройти ещё раз</button>`;
}

function render() {
  step < QUESTIONS.length ? renderQuestion() : renderResult();
  progressFill.style.width = `${step / QUESTIONS.length * 100}%`;
}

// ===== Живой рейтинг и каталог =====
function createLists() {
  ratingList.innerHTML = DIRECTIONS.map((d, i) => `
    <li class="rating-item" data-id="${i}" style="--pos:${i}">
      <span class="rank">–</span>
      <span class="name">${d.name}</span>
      <span class="score">0 б.</span>
      <div class="rating-track"><div class="rating-fill"></div></div>
    </li>`).join('');

  document.querySelector('.catalog-list').innerHTML = DIRECTIONS.map((d, i) => {
    const names = PROFESSIONS.filter(p => p.main === i).map(p => p.name);
    return `<details><summary>${d.name} (${names.length})</summary><p>${names.join(', ')}</p></details>`;
  }).join('');
}

function updateRating() {
  const best = Math.max(...scores);
  const top = order.find(id => scores[id] === best);
  if (best === 0) leader = null;
  else if (leader === null || best - scores[leader] > MARGIN) leader = top;

  // Лидер первый, остальные по баллам; при равенстве порядок не меняется
  order.sort((a, b) => (b === leader) - (a === leader) || scores[b] - scores[a]);

  order.forEach((id, pos) => {
    const item = ratingList.querySelector(`[data-id="${id}"]`);
    item.style.setProperty('--pos', pos);
    item.classList.toggle('is-leader', id === leader);
    item.querySelector('.rank').textContent = leader === null ? '–' : pos + 1;
    item.querySelector('.score').textContent = `${scores[id]} б.`;
    item.querySelector('.rating-fill').style.width = `${scores[id] / MAX * 100}%`;
  });

  ratingNote.textContent = leader !== null && best > scores[leader]
    ? `«${DIRECTIONS[top].name}» впереди всего на 1 балл, поэтому «${DIRECTIONS[leader].name}» пока удерживает 1-е место.`
    : 'Отвечай на вопросы и смотри, как меняются баллы.';
}

// ===== Переходы и клики =====
function transition(change) {
  locked = true;
  stepEl.classList.add('is-leaving');
  setTimeout(() => {
    change();
    updateRating();
    render();
    stepEl.classList.replace('is-leaving', 'is-entering');
    void stepEl.offsetWidth; // запускаем анимацию входа
    stepEl.classList.remove('is-entering');
    stepEl.querySelector('h2').focus({ preventScroll: true });
    if (step === QUESTIONS.length && quizSection.getBoundingClientRect().top < 0) {
      quizSection.scrollIntoView({ behavior: 'smooth' });
    }
    locked = false;
  }, DELAY);
}

const addPoints = (answer, sign) =>
  Object.entries(answer.points).forEach(([id, p]) => scores[id] += sign * p);

stepEl.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || locked) return;

  if (button.dataset.grade) {
    grade = Number(button.dataset.grade);
    stepEl.querySelectorAll('[data-grade]').forEach(b => {
      b.classList.toggle('is-selected', b === button);
      b.setAttribute('aria-pressed', b === button);
    });
    stepEl.querySelectorAll('[data-option]').forEach(b => b.disabled = false);
  } else if (button.dataset.option) {
    const answer = QUESTIONS[step].options[button.dataset.option];
    button.classList.add('is-selected');
    transition(() => { answers.push(answer); addPoints(answer, 1); step++; });
  } else if ('back' in button.dataset) {
    transition(() => { addPoints(answers.pop(), -1); step--; });
  } else if ('restart' in button.dataset) {
    transition(reset);
  }
});

document.querySelectorAll('.js-start-quiz').forEach(button =>
  button.addEventListener('click', () => {
    if (step === QUESTIONS.length && !locked) transition(reset);
    quizSection.scrollIntoView({ behavior: 'smooth' });
  }));

reset();
createLists();
render();