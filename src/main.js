document.addEventListener('DOMContentLoaded', function() {
    // Получаем элементы
    const dialogElement = document.getElementById('my-dialog');
    const openButton = document.getElementById('open-dialog');
    const closeButton = document.getElementById('close-dialog');
    const successCloseButton = document.getElementById('success-close');
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');

    let lastFocusedElement;

    // Функция открытия модалки
    function openModal() {
        lastFocusedElement = document.activeElement;
        dialogElement.showModal();
        // Фокус на первое поле
        dialogElement.querySelector('input, select, textarea').focus();
    }

    // Функция закрытия модалки
    function closeModal() {
        dialogElement.close();
        // Сброс формы и скрытие сообщения об успехе
        contactForm.reset();
        successMessage.hidden = true;
        contactForm.hidden = false;
    }

    // Функция показа сообщения об успехе
    function showSuccessMessage() {
        contactForm.hidden = true;
        successMessage.hidden = false;
        successCloseButton.focus();
    }

    // Обработчики событий
    openButton.addEventListener('click', openModal);

    closeButton.addEventListener('click', closeModal);

    successCloseButton.addEventListener('click', closeModal);

    // Обработка отправки формы
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Сброс предыдущих ошибок
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.setCustomValidity('');
            input.removeAttribute('aria-invalid');
        });

        // Проверка валидности
        if (!contactForm.checkValidity()) {
            // Показать ошибки браузера
            contactForm.reportValidity();
        
            return;
        }

        // Если форма валидна - показать сообщение об успехе
        showSuccessMessage();
    });

    // Закрытие по клику на бэкдроп (вне окна)
    dialogElement.addEventListener('click', function(event) {
        if (event.target === dialogElement) {
            closeModal();
        }
    });

    // Возврат фокуса после закрытия
    dialogElement.addEventListener('close', function() {
        lastFocusedElement?.focus();
    });
});