// ========== 1. Кнопка "Показать ещё" ==========
        const showMoreBtn = document.getElementById('showMoreBtn');
        const hiddenCards = document.querySelectorAll('.product-card.hidden');
        let visibleCount = 0; // сколько уже показано

        showMoreBtn.addEventListener('click', () => {
            // Показываем по 2 скрытые карточки за клик
            let shown = 0;
            for (let card of hiddenCards) {
                if (card.style.display !== 'block' && shown < 2) {
                    card.style.display = 'block';
                    shown++;
                    visibleCount++;
                }
            }
            // Если все скрытые показаны, блокируем кнопку
            if (visibleCount >= hiddenCards.length) {
                showMoreBtn.disabled = true;
                showMoreBtn.textContent = 'Всё меню показано';
                showMoreBtn.style.opacity = '0.6';
            }
        });

        // ========== 2. Переключение темы (сохранение в localStorage) ==========
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;

        function setTheme(theme) {
            if (theme === 'dark') {
                body.classList.add('dark-theme');
                themeToggle.textContent = '☀️ Светлая';
            } else {
                body.classList.remove('dark-theme');
                themeToggle.textContent = '🌙 Тёмная';
            }
            localStorage.setItem('theme', theme);
        }

        const savedTheme = localStorage.getItem('theme') || 'light';
        setTheme(savedTheme);

        themeToggle.addEventListener('click', () => {
            const newTheme = body.classList.contains('dark-theme') ? 'light' : 'dark';
            setTheme(newTheme);
        });

        // ========== 3. Форма обратной связи ==========
        const form = document.getElementById('feedbackForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        function validateField(input) {
            const group = input.closest('.form-group');
            if (!input.value.trim()) {
                group.classList.add('error');
                return false;
            }
            if (input.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value.trim())) {
                    group.classList.add('error');
                    return false;
                }
            }
            group.classList.remove('error');
            return true;
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const isNameValid = validateField(nameInput);
            const isEmailValid = validateField(emailInput);
            const isMessageValid = validateField(messageInput);

            if (isNameValid && isEmailValid && isMessageValid) {
                const formData = {
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    message: messageInput.value.trim()
                };
                console.log('📝 Данные формы:', formData);
                alert('Спасибо! Ваше сообщение отправлено (данные выведены в консоль).');
                form.reset();
                document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
            } else {
                alert('Пожалуйста, заполните все поля корректно.');
            }
        });

        // Живая валидация
        [nameInput, emailInput, messageInput].forEach(input => {
            input.addEventListener('input', () => {
                const group = input.closest('.form-group');
                if (input.value.trim()) {
                    if (input.type === 'email') {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (emailRegex.test(input.value.trim())) {
                            group.classList.remove('error');
                        } else {
                            group.classList.add('error');
                        }
                    } else {
                        group.classList.remove('error');
                    }
                }
            });
        });