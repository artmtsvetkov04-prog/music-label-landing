// ==================== ДАННЫЕ ДЛЯ САЙТА ====================
// 1. Массив релизов (легко редактировать и добавлять)
const releasesData = [
    {
        id: 1,
        artist: "Astrid",
        title: "Ethereal Dawn",
        date: "2024-05-15",
        type: "ep",
        cover: "assets/img/release-1.jpg", // ЗАМЕНИТЕ НА СВОЕ ИЗОБРАЖЕНИЕ
        spotify: "https://open.spotify.com/",
        apple: "https://music.apple.com/",
        soundcloud: "https://soundcloud.com/"
    },
    {
        id: 2,
        artist: "Kairo",
        title: "Deep Pulse",
        date: "2024-04-22",
        type: "single",
        cover: "assets/img/release-2.jpg", // ЗАМЕНИТЕ НА СВОЕ ИЗОБРАЖЕНИЕ
        spotify: "https://open.spotify.com/",
        apple: "https://music.apple.com/",
        soundcloud: "https://soundcloud.com/"
    },
    {
        id: 3,
        artist: "Lyra",
        title: "Midnight Reflections",
        date: "2024-03-10",
        type: "single",
        cover: "assets/img/release-3.jpg", // ЗАМЕНИТЕ НА СВОЕ ИЗОБРАЖЕНИЕ
        spotify: "https://open.spotify.com/",
        apple: "https://music.apple.com/",
        soundcloud: "https://soundcloud.com/"
    },
    {
        id: 4,
        artist: "Astrid & Kairo",
        title: "Horizon (Lyra Remix)",
        date: "2024-02-28",
        type: "remix",
        cover: "assets/img/release-4.jpg", // ЗАМЕНИТЕ НА СВОЕ ИЗОБРАЖЕНИЕ
        spotify: "https://open.spotify.com/",
        apple: "https://music.apple.com/",
        soundcloud: "https://soundcloud.com/"
    },
    {
        id: 5,
        artist: "Various Artists",
        title: "NEXUS Vol. 1",
        date: "2024-01-12",
        type: "ep",
        cover: "assets/img/release-5.jpg", // ЗАМЕНИТЕ НА СВОЕ ИЗОБРАЖЕНИЕ
        spotify: "https://open.spotify.com/",
        apple: "https://music.apple.com/",
        soundcloud: "https://soundcloud.com/"
    }
];

// 2. Стоимость различных типов сессий (для калькулятора)
const sessionPrices = {
    recording: 5000,
    mixing: 4000,
    mastering: 3000,
    full: 12000
};

// ==================== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ====================
let currentFilter = 'all';

// ==================== ОСНОВНЫЕ ФУНКЦИИ ====================

// 1. ИНИЦИАЛИЗАЦИЯ САЙТА ПРИ ЗАГРУЗКЕ
document.addEventListener('DOMContentLoaded', function() {
    // Запускаем все основные модули
    initAudioPlayer();
    initReleasesFilter();
    renderReleases();
    initVideoPlayer();
    initBookingForm();
    initModal();
    
    // Добавляем текущий год в футер (опционально)
    document.querySelector('.footer-bottom p:first-child').innerHTML = `&copy; ${new Date().getFullYear()} NEXUS Label. Все права защищены.`;
});

// 2. АУДИОПЛЕЕР НА ГЛАВНОЙ
function initAudioPlayer() {
    const audio = document.getElementById('hero-audio');
    const playBtn = document.getElementById('hero-play-btn');
    const progressSlider = document.getElementById('hero-progress');
    const currentTimeEl = document.getElementById('hero-current-time');
    const trackName = document.getElementById('hero-track-name');
    
    // Обновление слайдера и времени
    audio.addEventListener('timeupdate', function() {
        if (audio.duration) {
            const percent = (audio.currentTime / audio.duration) * 100;
            progressSlider.value = percent;
            
            // Форматирование времени (мм:сс)
            const formatTime = (time) => {
                const mins = Math.floor(time / 60);
                const secs = Math.floor(time % 60);
                return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
            };
            
            currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    });
    
    // Перемотка при изменении слайдера
    progressSlider.addEventListener('input', function() {
        if (audio.duration) {
            audio.currentTime = (this.value / 100) * audio.duration;
        }
    });
    
    // Управление воспроизведением
    playBtn.addEventListener('click', function() {
        if (audio.paused) {
            audio.play();
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            audio.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });
    
    // Когда трек закончился
    audio.addEventListener('ended', function() {
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        progressSlider.value = 0;
        currentTimeEl.textContent = '0:00';
    });
    
    // Можно добавить функцию смены трека
    console.log('Аудиоплеер инициализирован. Трек:', trackName.textContent);
}

// 3. ФИЛЬТРАЦИЯ И ОТОБРАЖЕНИЕ РЕЛИЗОВ
function initReleasesFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Удаляем активный класс у всех кнопок
            filterBtns.forEach(b => b.classList.remove('active'));
            // Добавляем активный класс нажатой кнопке
            this.classList.add('active');
            // Получаем тип фильтра из data-атрибута
            currentFilter = this.getAttribute('data-filter');
            // Перерисовываем сетку с учетом фильтра
            renderReleases();
        });
    });
}

function renderReleases() {
    const grid = document.getElementById('releases-grid');
    // Очищаем сетку
    grid.innerHTML = '';
    
    // Фильтруем релизы
    const filteredReleases = currentFilter === 'all' 
        ? releasesData 
        : releasesData.filter(release => release.type === currentFilter);
    
    // Если нет релизов после фильтрации
    if (filteredReleases.length === 0) {
        grid.innerHTML = '<p class="no-releases">Релизов данной категории пока нет.</p>';
        return;
    }
    
    // Создаем карточки для каждого отфильтрованного релиза
    filteredReleases.forEach(release => {
        const card = document.createElement('div');
        card.className = 'release-card';
        card.setAttribute('data-type', release.type);
        
        // Форматируем дату (например, 15 мая 2024)
        const dateObj = new Date(release.date);
        const formattedDate = dateObj.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        
        card.innerHTML = `
            <img src="${release.cover}" alt="${release.artist} - ${release.title}" class="release-img">
            <div class="release-info">
                <div class="release-artist">${release.artist}</div>
                <h3 class="release-title">${release.title}</h3>
                <span class="release-date">${formattedDate}</span>
                <div class="release-links">
                    <a href="${release.spotify}" target="_blank" title="Spotify"><i class="fab fa-spotify"></i></a>
                    <a href="${release.apple}" target="_blank" title="Apple Music"><i class="fab fa-apple"></i></a>
                    <a href="${release.soundcloud}" target="_blank" title="SoundCloud"><i class="fab fa-soundcloud"></i></a>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
    
    console.log(`Отображено релизов: ${filteredReleases.length} (фильтр: ${currentFilter})`);
}

// 4. ВИДЕОПЛЕЕР СТУДИИ
function initVideoPlayer() {
    const video = document.getElementById('studio-video');
    const overlay = document.getElementById('video-overlay');
    const playBtn = document.getElementById('play-video-btn');
    
    if (!video || !overlay || !playBtn) return;
    
    // Клик по кнопке "воспроизвести"
    playBtn.addEventListener('click', function() {
        video.play();
        overlay.classList.add('hidden');
    });
    
    // Когда видео начинается, скрываем оверлей
    video.addEventListener('play', function() {
        overlay.classList.add('hidden');
    });
    
    // Когда видео на паузе (пользователь нажал паузу), показываем оверлей
    video.addEventListener('pause', function() {
        if (!video.ended) {
            overlay.classList.remove('hidden');
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });
    
    // Когда видео закончилось, показываем оверлей с иконкой "повтор"
    video.addEventListener('ended', function() {
        overlay.classList.remove('hidden');
        playBtn.innerHTML = '<i class="fas fa-redo"></i>';
    });
    
    // При повторном клике на оверлей после окончания видео
    overlay.addEventListener('click', function() {
        if (video.ended) {
            video.currentTime = 0;
            video.play();
        }
    });
}

// 5. ФОРМА БРОНИРОВАНИЯ С КАЛЬКУЛЯТОРОМ
function initBookingForm() {
    const form = document.getElementById('booking-form');
    const dateInput = document.getElementById('date');
    const sessionSelect = document.getElementById('session-type');
    const priceOutput = document.getElementById('price-output');
    
    // Устанавливаем минимальную дату (сегодня)
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    // Слушаем изменения в типе сессии для пересчета цены
    sessionSelect.addEventListener('change', updatePrice);
    
    // Функция обновления цены
    function updatePrice() {
        const selectedType = sessionSelect.value;
        if (selectedType && sessionPrices[selectedType]) {
            priceOutput.textContent = sessionPrices[selectedType].toLocaleString('ru-RU');
        } else {
            priceOutput.textContent = '0';
        }
    }
    
    // Инициализируем цену
    updatePrice();
    
    // Обработка отправки формы
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Отменяем стандартную отправку
        
        // В реальном проекте здесь был бы fetch-запрос на сервер
        console.log('Данные формы:', {
            name: form.name.value,
            email: form.email.value,
            date: form.date.value,
            sessionType: form['session-type'].value,
            details: form['project-details'].value
        });
        
        // Показываем модальное окно об успехе
        showSuccessModal();
        
        // Очищаем форму
        form.reset();
        updatePrice(); // Сбрасываем цену
    });
    
    console.log('Форма бронирования инициализирована');
}

// 6. МОДАЛЬНОЕ ОКНО УСПЕХА
function initModal() {
    const modal = document.getElementById('success-modal');
    const closeBtn = document.querySelector('.close-modal');
    const okBtn = document.getElementById('modal-ok-btn');
    
    if (!modal || !closeBtn || !okBtn) return;
    
    // Закрытие модалки по кнопкам
    closeBtn.addEventListener('click', hideModal);
    okBtn.addEventListener('click', hideModal);
    
    // Закрытие по клику вне контента модалки
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            hideModal();
        }
    });
}

function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Блокируем скролл страницы
}

function hideModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Возвращаем скролл
}

// 7. ПЛАВНЫЙ СКРОЛЛ ДЛЯ ВСЕХ ВНУТРЕННИХ ССЫЛОК
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// 8. ОБРАБОТКА КНОПОК "СЛУШАТЬ" У АРТИСТОВ
document.querySelectorAll('.btn-stream').forEach(btn => {
    btn.addEventListener('click', function() {
        const artist = this.getAttribute('data-artist');
        // В реальном проекте здесь может быть перенаправление на страницу артиста
        alert(`Страница артиста "${artist}" в разработке. В реальном проекте здесь будет ссылка на его музыку.`);
    });
});