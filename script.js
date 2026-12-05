const toggle = document.querySelector('.menu-toggle');

if (toggle) {
  toggle.addEventListener('click', () => {
    const nav = document.querySelector('.main-nav');
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.main-nav a').forEach(link =>
    link.addEventListener('click', () =>
      document.querySelector('.main-nav').classList.remove('open')
    )
  );
}
const projects = [
  {
    title: 'Всероссийская историко-литературная премия «Александр Невский»',
    short: 'Александр Невский',
    carousel: 'assets/projects/01_alexander_nevsky/carousel/06.jpeg',
    photos: [
      'assets/projects/01_alexander_nevsky/card/01.jpeg',
      'assets/projects/01_alexander_nevsky/card/02.jpeg',
      'assets/projects/01_alexander_nevsky/card/03.jpeg'
    ],
    description: [
      'Учреждённая в 2005 году ОАО «Талион» и Союзом писателей России, Всероссийская историко-литературная премия «Александр Невский» стала первой в отечественной литературе исторической премией, не имевшей аналогов даже в дореволюционной России. Среди её лауреатов — В. Карпов, А. Проханов, Л. Данилкин, З. Прилепин и другие известные авторы.',
      'В 2008 году премия расширилась: к конкурсу исторических литературных произведений добавился конкурс музейных и мемориальных проектов. За 15 лет премия превратилась в масштабную общественную институцию, объединившую писателей, историков, музейных работников и общественных деятелей.'
    ],
    role: 'Организация и PR-обеспечение проекта.'
  },
  {
    title: '«Русская неделя на Корфу»',
    short: 'Русская неделя на Корфу',
    carousel: 'assets/projects/02_russian_week_corfu/carousel/01.jpeg',
    photos: [
      'assets/projects/02_russian_week_corfu/card/02.jpeg',
      'assets/projects/02_russian_week_corfu/card/01.jpeg',
      'assets/projects/02_russian_week_corfu/card/03.jpeg'
    ],
    description: [
      '«Русская неделя на Корфу» — ежегодный общественный форум российско-греческой дружбы на Ионических островах, проводившийся с 2002 года. Традиционно в рамках форума проходили визиты боевых кораблей Черноморского флота, торжественные шествия и церемонии чествования адмирала Фёдора Ушакова — освободителя острова и святого праведного воина, покровителя военных моряков, гала-концерты, музыкальные салоны и круглые столы.',
      'За эти годы в рамках «Русских недель» на Корфу состоялись научная православная конференция, кинофестиваль, презентация «Русской доктрины», международный теннисный турнир с участием российских космонавтов и другие мероприятия.',
      'В одной из телепрограмм, посвящённых патриотическому воспитанию и сохранению памяти о воинской славе России, Олег Газманов, участник одного из мероприятий форума, сказал: «Не надо слов и призывов — достаточно показать по телевизору то, что происходило в те дни на Корфу…»'
    ],
    role: 'Организация и PR-обеспечение проекта.'
  },
  {
    title: 'Принесение святыни — десницы святителя Спиридона Тримифунтского',
    short: 'Принесение святыни',
    carousel: 'assets/projects/03_spyridon/carousel/02_spiridon.jpg',
    photos: [
      'assets/projects/03_spyridon/card/01_spiridon.jpg',
      'assets/projects/03_spyridon/card/02_spiridon.jpg',
      'assets/projects/03_spyridon/card/03_spiridon.jpg'
    ],
    description: [
      'В апреле 2007 года по благословению Святейшего Патриарха Московского и всея Руси Алексия II в Россию впервые была принесена десница святителя Спиридона Тримифунтского, греческого чудотворца и целителя. До этого святыня на протяжении многих столетий не покидала острова Корфу.',
      'В течение месяца святыня побывала в Москве и восьми регионах России. Более 1,3 миллиона верующих получили возможность поклониться деснице святителя Спиридона.'
    ],
    role: 'Организация и PR-обеспечение проекта.'
  },
  {
    title: 'Поэтические места России',
    short: 'Поэтические места России',
   carousel: 'assets/projects/projects/poetic_travelogue/02.png',
photos: [
  'assets/projects/projects/poetic_travelogue/01.png',
  'assets/projects/projects/poetic_travelogue/02.png',
  'assets/projects/projects/poetic_travelogue/03.png'
],
    description: [
      '«Поэтические места России» — комплексный сетевой проект, объединяющий поэзию, историю и географию России. Одна из его составляющих — интернет-ресурс «Поэтические места России»: цифровая карта, на которой собраны произведения, биографии поэтов и места, связанные с их жизнью и стихами. Автор идеи и инициатор создания сайта — Сергей Дмитриев, главный редактор издательства «Вече», поэт и фотохудожник.',
      'Продолжением стали мультимедийные проекты «Россия: поэтический тревелог» и «Зарифмованные маршруты: Россия поэтическая». В социальных сетях опубликованы сотни материалов — лонгриды, аудиогиды и видео, посвящённые классической, андеграундной и современной молодой поэзии.',
      'Проекты получили поддержку гранта Президента РФ в области культуры и грантов ИРИ. Публикации собрали миллионы просмотров.'
    ],
    role: 'Комплексная цифровая реализация проектов: разработка интернет-решений, создание мультимедийного контента, продвижение и обеспечение охвата.'
  },
  {
    title: 'Союз театральных деятелей РФ',
    short: 'Союз театральных деятелей РФ',
    carousel: 'assets/projects/04_theatre_union/carousel/01.jpeg',
    photos: [
      'assets/projects/04_theatre_union/card/02.jpeg',
      'assets/projects/04_theatre_union/card/01.jpeg',
      'assets/projects/04_theatre_union/card/03.jpeg'
    ],
    description: [
      'Союз театральных деятелей РФ — одна из крупнейших профессиональных общественных организаций страны, объединяющая около 25 тысяч человек и имеющая 75 региональных отделений в республиках, краях и областях России.',
      'С 2005 года EVENTS осуществлял ежегодное абонементное PR-обеспечение проектов Союза: Летней международной театральной школы А. Калягина, театральной премии «Гвоздь сезона», форумов, фестивалей, выставок и творческих лабораторий.'
    ],
    role: 'Ежегодное информационное сопровождение творческих проектов Союза театральных деятелей РФ.'
  },
  {
    title: 'Киноакадемия Никиты Михалкова',
    short: 'Киноакадемия Никиты Михалкова',
    carousel: 'assets/projects/05_mikhalkov_academy/carousel/01.jpeg',
    photos: [
      'assets/projects/05_mikhalkov_academy/card/01.jpeg',
      'assets/projects/05_mikhalkov_academy/card/02.jpeg',
      'assets/projects/05_mikhalkov_academy/card/03.jpeg'
    ],
    description: [
      'Киноакадемия Никиты Михалкова — масштабный образовательный проект, направленный на профессиональное развитие молодых кинематографистов, создание творческих связей между представителями разных стран и обмен опытом в области отечественного и мирового кино.'
    ],
    role: 'PR-сопровождение проекта.'
  },
  {
    title: 'Возвращение реликвии',
    short: 'Возвращение реликвии',
    carousel: 'assets/projects/06_return_of_relic/carousel/05.jpeg',
    photos: [
      'assets/projects/06_return_of_relic/card/04.jpeg',
      'assets/projects/06_return_of_relic/card/05.jpeg',
      'assets/projects/06_return_of_relic/card/06.jpeg'
    ],
    description: [
      'Малая корона дома Романовых более ста лет находилась за пределами России. Она была подарена великим князем Михаилом Михайловичем Романовым своей супруге Софье Николаевне Меренберг — внучке Александра Пушкина. Так в истории одной семьи и одной ювелирной реликвии соединились две знаменитые российские фамилии.'
    ],
    role: 'Организация и PR-сопровождение акции по возвращению короны на родину.'
  }
];

const track = document.getElementById('projectTrack');
const dots = document.getElementById('carouselDots');
let index = 0;

function cardMarkup(project, projectIndex) {
const visual = project.carousel
  ? `<div class="project-image"><img src="${project.carousel}" alt="${project.short}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain"></div>`
    : `<div class="project-image image-placeholder"><span>ФОТО ПРОЕКТА · ПОЗЖЕ</span></div>`;

  return `<button class="project-card" type="button" data-project="${projectIndex}" aria-label="Открыть проект: ${project.short}">${visual}<h3>${project.short}</h3></button>`;
}

const sequence = [...projects.slice(-1), ...projects, ...projects.slice(0, 3)];
track.innerHTML = sequence.map((project, i) =>
  cardMarkup(project, (i - 1 + projects.length) % projects.length)
).join('');

function stepSize() {
  const card = track.querySelector('.project-card');
  return card.getBoundingClientRect().width +
    parseFloat(getComputedStyle(track).gap || 16);
}

function setPosition(animate = true) {
  const viewport = document.querySelector('.carousel-viewport');
  const partial = window.innerWidth > 680 ? viewport.clientWidth * 0.095 : 0;

  track.style.transition = animate ? 'transform .55s cubic-bezier(.2,.7,.2,1)' : 'none';
  track.style.transform = `translateX(${-stepSize() * (index + 1) + partial}px)`;

  [...dots.children].forEach((dot, i) =>
    dot.classList.toggle('active', i === index)
  );
}

function move(direction) {
  index = (index + direction + projects.length) % projects.length;
  setPosition();
}
let touchStartX = 0;
let touchStartY = 0;

const carouselViewport = document.querySelector('.carousel-viewport');

carouselViewport.addEventListener('touchstart', event => {
  const touch = event.touches[0];
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
}, { passive: true });

carouselViewport.addEventListener('touchend', event => {
  const touch = event.changedTouches[0];
  const deltaX = touch.clientX - touchStartX;
  const deltaY = touch.clientY - touchStartY;

  if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
    move(deltaX < 0 ? 1 : -1);
  }
}, { passive: true });
projects.forEach((project, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', `Показать проект ${i + 1}`);
  dot.addEventListener('click', () => {
    index = i;
    setPosition();
  });
  dots.appendChild(dot);
});

document.querySelector('.carousel-arrow.prev').addEventListener('click', () => move(-1));
document.querySelector('.carousel-arrow.next').addEventListener('click', () => move(1));

track.addEventListener('click', event => {
  const card = event.target.closest('[data-project]');
  if (card) openModal(Number(card.dataset.project));
});

window.addEventListener('resize', () => setPosition(false));
requestAnimationFrame(() => setPosition(false));

const modal = document.getElementById('projectModal');

function openModal(projectIndex) {
  const project = projects[projectIndex];

  document.getElementById('modalTitle').textContent = project.title;

  document.getElementById('modalDescription').innerHTML =
    project.description.map(paragraph => `<p>${paragraph}</p>`).join('') +
    `<p class="role">${project.role}</p>`;

  document.getElementById('modalGallery').innerHTML = project.photos.length
    ? project.photos.map((src, i) =>
        `<div class="modal-photo"><img src="${src}" alt="${project.short} — фотография ${i + 1}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain"></div>`
      ).join('')
    : '<div class="modal-photo image-placeholder">ФОТО БУДЕТ ДОБАВЛЕНО</div><div class="modal-photo image-placeholder">ФОТО БУДЕТ ДОБАВЛЕНО</div><div class="modal-photo image-placeholder">ФОТО БУДЕТ ДОБАВЛЕНО</div>';

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

modal.querySelectorAll('[data-close]').forEach(element =>
  element.addEventListener('click', closeModal)
);

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
});
window.addEventListener('load', () => {
  const hash = window.location.hash;

  if (hash === '#about' || hash === '#experience') {
    const target = document.querySelector(hash);

    if (target) {
      setTimeout(() => {
        const header = document.querySelector('.site-header');
        const offset = header.offsetHeight + (hash === '#experience' ? 60 : 0);

        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset,
          behavior: 'auto'
        });
      }, 100);
    }
  }
});
