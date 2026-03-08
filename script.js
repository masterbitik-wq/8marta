document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Интерактивная открытка (переворот)
    const greetingCard = document.getElementById('greetingCard');
    greetingCard.addEventListener('click', function() {
        this.classList.toggle('flipped');
    });

    // 2. Слайдер с пожеланиями
    const slider = document.getElementById('wishesSlider');
    const prevBtn = document.getElementById('prevWish');
    const nextBtn = document.getElementById('nextWish');
    const dotsContainer = document.getElementById('sliderDots');
    const wishCards = document.querySelectorAll('.wish-card');
    let currentIndex = 0;

    // Создаем точки для слайдера
    wishCards.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');
    updateDots();

    function goToSlide(index) {
        currentIndex = index;
        const cardWidth = wishCards[0].offsetWidth + 16; // ширина + gap
        slider.scrollTo({
            left: cardWidth * index,
            behavior: 'smooth'
        });
        updateDots();
    }

    function updateDots() {
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            goToSlide(currentIndex - 1);
        } else {
            goToSlide(wishCards.length - 1);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < wishCards.length - 1) {
            goToSlide(currentIndex + 1);
        } else {
            goToSlide(0);
        }
    });

    // Обновляем индекс при скролле
    slider.addEventListener('scroll', () => {
        const cardWidth = wishCards[0].offsetWidth + 16;
        const newIndex = Math.round(slider.scrollLeft / cardWidth);
        if (newIndex !== currentIndex && newIndex >= 0 && newIndex < wishCards.length) {
            currentIndex = newIndex;
            updateDots();
        }
    });

    // 3. Персональное поздравление
    const nameInput = document.getElementById('nameInput');
    const wishButton = document.getElementById('wishButton');
    const personalMessage = document.getElementById('personalMessage');

    const wishes = [
        '🌸 Пусть каждый день дарит тебе море улыбок и цветов!',
        '💐 Оставайся такой же прекрасной и удивительной!',
        '✨ Желаю тебе весеннего настроения и исполнения желаний!',
        '🌺 Пусть в твоей жизни будет много поводов для радости!',
        '💝 Счастья, здоровья и любви тебе в этот прекрасный день!',
        '🌷 Пусть весна расцветает в твоем сердце каждый день!'
    ];

    wishButton.addEventListener('click', function() {
        const name = nameInput.value.trim();
        let message = '';

        if (name) {
            message = `Дорогая ${name}! ${wishes[Math.floor(Math.random() * wishes.length)]}`;
        } else {
            message = `Милая девушка! ${wishes[Math.floor(Math.random() * wishes.length)]}`;
        }

        personalMessage.textContent = message;
        personalMessage.classList.add('show');

        // Добавляем эффект конфетти для персонального поздравления
        createMiniConfetti();
    });

    // 4. Интерактивный букет
    const flowerItems = document.querySelectorAll('.flower-item');
    const bouquetDisplay = document.getElementById('bouquetDisplay');
    const resetBouquetBtn = document.getElementById('resetBouquet');
    let bouquet = [];

    flowerItems.forEach(flower => {
        flower.addEventListener('click', function() {
            if (!this.classList.contains('picked') && bouquet.length < 9) {
                const flowerEmoji = this.getAttribute('data-flower');
                bouquet.push(flowerEmoji);
                updateBouquet();
                this.classList.add('picked');
                
                // Анимация при добавлении цветка
                this.style.transform = 'scale(1.5)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            }
        });
    });

    function updateBouquet() {
        bouquetDisplay.textContent = bouquet.join(' ');
        if (bouquet.length === 9) {
            setTimeout(() => {
                alert('🎉 Какой красивый букет у вас получился! С праздником!');
            }, 100);
        }
    }

    resetBouquetBtn.addEventListener('click', function() {
        bouquet = [];
        bouquetDisplay.textContent = '';
        flowerItems.forEach(flower => {
            flower.classList.remove('picked');
        });
    });

    // 5. Музыкальная открытка
    const musicButton = document.getElementById('playMusic');
    const bgMusic = document.getElementById('bgMusic');
    let isPlaying = false;

    musicButton.addEventListener('click', function() {
        if (isPlaying) {
            bgMusic.pause();
            musicButton.classList.remove('playing');
            musicButton.innerHTML = '<span class="music-icon">🎵</span> Включить праздничную музыку';
        } else {
            bgMusic.play().catch(e => {
                console.log('Аудио не может быть воспроизведено автоматически');
            });
            musicButton.classList.add('playing');
            musicButton.innerHTML = '<span class="music-icon">🔊</span> Выключить музыку';
        }
        isPlaying = !isPlaying;
    });

    // 6. Конфетти
    const confettiButton = document.getElementById('startConfetti');
    const confettiContainer = document.getElementById('confettiContainer');

    function createConfetti() {
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                
                // Случайный символ для конфетти
                const symbols = ['🌸', '🌷', '🌹', '🌼', '✨', '💐', '🎉', '💝'];
                confetti.textContent = symbols[Math.floor(Math.random() * symbols.length)];
                
                // Случайная позиция
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                confetti.style.fontSize = (Math.random() * 20 + 20) + 'px';
                
                confettiContainer.appendChild(confetti);
                
                // Удаляем конфетти после анимации
                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }, i * 100);
        }
    }

    function createMiniConfetti() {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.textContent = '✨';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.animationDuration = '1.5s';
                confettiContainer.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 1500);
            }, i * 50);
        }
    }

    confettiButton.addEventListener('click', createConfetti);

    // 7. Создаем падающие цветы сакуры (дополнительные)
    function createCherryBlossoms() {
        const blossoms = document.querySelector('.cherry-blossoms');
        for (let i = 0; i < 20; i++) {
            const blossom = document.createElement('div');
            blossom.style.position = 'absolute';
            blossom.style.left = Math.random() * 100 + '%';
            blossom.style.top = -Math.random() * 100 + '%';
            blossom.style.fontSize = (Math.random() * 20 + 10) + 'px';
            blossom.style.opacity = '0.3';
            blossom.textContent = '🌸';
            blossom.style.animation = `fall ${Math.random() * 10 + 5}s linear infinite`;
            blossom.style.animationDelay = Math.random() * 5 + 's';
            blossoms.appendChild(blossom);
        }
    }

    createCherryBlossoms();

    // 8. Автоматическое поздравление при загрузке
    setTimeout(() => {
        alert('🌸 С 8 Марта! Пусть этот день будет наполнен радостью и цветами! 🌸');
    }, 1000);

    // 9. Добавляем интерактивность для карточек с пожеланиями
    wishCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            
            // Показываем сообщение
            const wish = this.querySelector('p').textContent;
            alert(`✨ ${wish}`);
        });
    });

    // 10. Счетчик цветов в букете (прогресс)
    const updateBouquetProgress = function() {
        const progress = (bouquet.length / 9) * 100;
        console.log(`Букет собран на ${progress}%`);
    };

    // Добавляем наблюдение за изменениями букета
    const observer = new MutationObserver(() => {
        updateBouquetProgress();
    });

    observer.observe(bouquetDisplay, { 
        childList: true, 
        characterData: true,
        subtree: true 
    });

    // 11. Поздравление с таймером
    let timeWishCount = 0;
    setInterval(() => {
        timeWishCount++;
        if (timeWishCount === 30) { // Каждые 30 секунд
            const messages = [
                '🌷 Помните, вы прекрасны!',
                '🌸 Улыбнитесь, ведь сегодня ваш день!',
                '💐 С праздником весны!',
                '✨ Пусть сбудутся все мечты!'
            ];
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            
            // Создаем всплывающее уведомление
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, var(--pink-dark), var(--purple-medium));
                color: white;
                padding: 1rem;
                border-radius: 10px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                z-index: 1000;
                animation: slideIn 0.5s ease;
            `;
            notification.textContent = randomMessage;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }
    }, 1000);
});

// Добавляем стиль для анимации уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);