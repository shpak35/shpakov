document.addEventListener('DOMContentLoaded', function () {
    // Находим форму и все поля
    const form = document.getElementById('houseForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const numberInput = document.getElementById('number');
    const dateInput = document.getElementById('date');
    const paymentSelect = document.getElementById('payment');

    // Находим блоки для сообщений об ошибках
    const nameMsg = document.querySelector('.nameMsg');
    const emailMsg = document.querySelector('.emailMsg');
    const phoneMsg = document.querySelector('.phoneMsg');
    const numberMsg = document.querySelector('.numberMsg');
    const dateMsg = document.querySelector('.dateMsg');
    const paymentMsg = document.querySelector('.paymentMsg');

    const phoneRegex = /^\+?\d{10,15}$/;

    // Функция очистки всех сообщений
    function clearMessages() {
        nameMsg.textContent = '';
        emailMsg.textContent = '';
        phoneMsg.textContent = '';
        numberMsg.textContent = '';
        dateMsg.textContent = '';
        paymentMsg.textContent = '';
    }

    // Функции валидации каждого поля
    function validateName() {
        const value = nameInput.value.trim();
        if (value === '') {
            nameMsg.textContent = 'Введите имя';
            nameMsg.className = "invalid";
            return false;
        }
        if (value.length < 2) {
            nameMsg.textContent = 'Имя должно содержать не менее 2 букв';
            nameMsg.className = "invalid";
            return false;
        }

        if (!/^[A-Za-zА-Яа-яёЁ\s\-']+$/.test(value)) {
            nameMsg.textContent = 'Имя может содержать только буквы, пробелы и дефис';
            nameMsg.className = "invalid";
            return false;
        }
        nameMsg.textContent = 'Корректный ввод';
        nameMsg.className = "valid";
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        if (value === '') {
            emailMsg.textContent = 'Введите email';
            emailMsg.className = "invalid";
            return false;
        }

        const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
        if (!emailRegex.test(value)) {
            emailMsg.textContent = 'Введите корректный email (например, name@domain.ru)';
            emailMsg.className = "invalid";
            return false;
        }
        emailMsg.textContent = 'Корректный ввод';
        emailMsg.className = "valid";
        return true;
    }

    function validatePhone() {
        const value = phoneInput.value.trim();
        if (value === '') {
            phoneMsg.textContent = 'Введите номер телефона';
            phoneMsg.className = "invalid";
            return false;
        }
        if (!phoneRegex.test(value)) {
            phoneMsg.textContent = 'Телефон должен содержать 10–15 цифр, может начинаться с +';
            phoneMsg.className = "invalid";
            return false;
        }
        phoneMsg.textContent = 'Корректный ввод';
        phoneMsg.className = "valid";
        return true;
    }

    function validateNumber() {
        const value = numberInput.value.trim();
        if (value === '') {
            numberMsg.textContent = 'Укажите количество человек';
            numberMsg.className = "invalid";
            return false;
        }
        const num = Number(value);
        if (isNaN(num) || !Number.isInteger(num) || num < 1 || num > 20) {
            numberMsg.textContent = 'Введите целое число от 1 до 20';
            numberMsg.className = "invalid";
            return false;
        }
        numberMsg.textContent = 'Корректный ввод';
        numberMsg.className = "valid";
        return true;
    }

    function validateDate() {
        const value = dateInput.value;
        if (value === '') {
            dateMsg.textContent = 'Выберите дату и время заезда';
            dateMsg.className = "invalid";
            return false;
        }
        // Проверяем, что дата не в прошлом (можно пропустить, если не нужно)
        const selectedDate = new Date(value);
        const now = new Date();
        if (selectedDate < now) {
            dateMsg.textContent = 'Дата заезда не может быть в прошлом';
            dateMsg.className = "invalid";
            return false;
        }
        dateMsg.textContent = 'Корректный ввод';
        dateMsg.className = "valid";
        return true;
    }

    function validatePayment() {
        const value = paymentSelect.value;
        if (value === '') {
            paymentMsg.textContent = 'Выберите способ оплаты';
            paymentMsg.className = "invalid";
            return false;
        }
        paymentMsg.textContent = 'Корректный ввод';
        paymentMsg.className = "valid";
        return true;
    }

    // Общая проверка всех полей перед отправкой
    function validateForm() {
        clearMessages(); // убираем старые сообщения
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isNumberValid = validateNumber();
        const isDateValid = validateDate();
        const isPaymentValid = validatePayment();

        return isNameValid && isEmailValid && isPhoneValid &&
            isNumberValid && isDateValid && isPaymentValid;
    }

    // Обработчик отправки формы
    form.addEventListener('submit', function (event) {
        event.preventDefault(); // всегда отменяем реальную отправку, чтобы страница не перезагружалась

        if (!validateForm()) {
            alert("Пожалуйста, исправьте ошибки перед отправкой");
            return;
        }

        // Собираем данные из полей
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const persons = numberInput.value.trim();
        const dateTime = dateInput.value;
        const payment = paymentSelect.value;

        // Форматируем дату для читаемого вида (из 'YYYY-MM-DDThh:mm' в 'DD.MM.YYYY HH:MM')
        let formattedDate = dateTime;
        if (dateTime) {
            const [datePart, timePart] = dateTime.split('T');
            const [year, month, day] = datePart.split('-');
            formattedDate = `${day}.${month}.${year} ${timePart}`;
        }

        // Составляем сообщение для alert
        const message = `✅ Заявка принята!\n\nИмя: ${name}\nE-mail: ${email}\nТелефон: ${phone}\nКоличество гостей: ${persons}\nДата и время заезда: ${formattedDate}\nСпособ оплаты: ${payment}`;

        alert(message);

    });
    
    //Пояснение к пункту 5 ЛР
    //Меняет цвет фона элемента с классом block с белого на пшеничный
    const block = document.querySelector(".block");
    block.style.backgroundColor = "wheat";

    //Делает элемент с id f4 невидимым
    const box = document.querySelector("#f4");
    box.style.opacity = 0;
    

}); 



