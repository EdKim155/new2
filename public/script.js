document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('voteForm');
    const submitButton = document.getElementById('submitButton');
    const votingForm = document.getElementById('votingForm');
    const thankYouScreen = document.getElementById('thankYouScreen');
    const formMessage = document.getElementById('formMessage');

    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', formatPhoneNumber);

    form.addEventListener('submit', handleSubmit);

    const checkboxInput = document.getElementById('consentPD');
    checkboxInput.addEventListener('change', validateConsent);
});

function formatPhoneNumber(e) {
    let input = e.target;
    let value = input.value.replace(/\D/g, '');
    
    if (value.startsWith('8') && value.length === 11) {
        value = '7' + value.substring(1);
    }
    
    if (value.startsWith('7') && value.length === 11) {
        input.value = `+7 ${value.substring(1, 4)} ${value.substring(4, 7)}-${value.substring(7, 9)}-${value.substring(9, 11)}`;
    } else if (value.length > 0) {
        input.value = value;
    }
}

function validateConsent() {
    const consentCheckbox = document.getElementById('consentPD');
    const consentError = document.getElementById('consentError');
    
    if (!consentCheckbox.checked) {
        consentError.textContent = '';
        return false;
    } else {
        consentError.textContent = '';
        return true;
    }
}

function validateForm() {
    let isValid = true;
    
    const lastName = document.getElementById('lastName');
    const lastNameError = document.getElementById('lastNameError');
    if (!lastName.value.trim()) {
        lastNameError.textContent = 'Фамилия обязательна для заполнения';
        lastName.classList.add('error');
        isValid = false;
    } else {
        lastNameError.textContent = '';
        lastName.classList.remove('error');
    }
    
    const firstName = document.getElementById('firstName');
    const firstNameError = document.getElementById('firstNameError');
    if (!firstName.value.trim()) {
        firstNameError.textContent = 'Имя обязательно для заполнения';
        firstName.classList.add('error');
        isValid = false;
    } else {
        firstNameError.textContent = '';
        firstName.classList.remove('error');
    }
    
    const phone = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    const phoneDigits = phone.value.replace(/\D/g, '');
    if (!phone.value.trim()) {
        phoneError.textContent = 'Телефон обязателен для заполнения';
        phone.classList.add('error');
        isValid = false;
    } else if (phoneDigits.length < 10 || phoneDigits.length > 12) {
        phoneError.textContent = 'Некорректный формат телефона (должно быть 10-12 цифр)';
        phone.classList.add('error');
        isValid = false;
    } else {
        phoneError.textContent = '';
        phone.classList.remove('error');
    }
    
    const q1Checked = document.querySelector('input[name="q1"]:checked');
    const q1Error = document.getElementById('q1Error');
    if (!q1Checked) {
        q1Error.textContent = 'Необходимо выбрать ответ на вопрос №1';
        isValid = false;
    } else {
        q1Error.textContent = '';
    }
    
    const q2Checked = document.querySelector('input[name="q2"]:checked');
    const q2Error = document.getElementById('q2Error');
    if (!q2Checked) {
        q2Error.textContent = 'Необходимо выбрать ответ на вопрос №2';
        isValid = false;
    } else {
        q2Error.textContent = '';
    }
    
    const q3Checked = document.querySelector('input[name="q3"]:checked');
    const q3Error = document.getElementById('q3Error');
    if (!q3Checked) {
        q3Error.textContent = 'Необходимо выбрать ответ на вопрос №3';
        isValid = false;
    } else {
        q3Error.textContent = '';
    }
    
    const consentCheckbox = document.getElementById('consentPD');
    const consentError = document.getElementById('consentError');
    if (!consentCheckbox.checked) {
        consentError.textContent = 'Необходимо дать согласие на обработку персональных данных';
        isValid = false;
    } else {
        consentError.textContent = '';
    }
    
    return isValid;
}

async function handleSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        showMessage('Пожалуйста, заполните все обязательные поля', 'error');
        return;
    }
    
    const formData = {
        lastName: document.getElementById('lastName').value.trim(),
        firstName: document.getElementById('firstName').value.trim(),
        middleName: document.getElementById('middleName').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        q1: document.querySelector('input[name="q1"]:checked').value,
        q2: document.querySelector('input[name="q2"]:checked').value,
        q3: document.querySelector('input[name="q3"]:checked').value,
        consentPD: document.getElementById('consentPD').checked
    };
    
    setLoading(true);
    hideMessage();
    
    try {
        const response = await fetch('/api/vote', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showThankYouScreen();
        } else {
            showMessage(result.error || 'Ошибка при отправке формы. Попробуйте еще раз или обратитесь к организаторам.', 'error');
            setLoading(false);
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        showMessage('Ошибка при отправке формы. Попробуйте еще раз или обратитесь к организаторам.', 'error');
        setLoading(false);
    }
}

function setLoading(loading) {
    const submitButton = document.getElementById('submitButton');
    
    if (loading) {
        submitButton.disabled = true;
        submitButton.classList.add('loading');
    } else {
        submitButton.disabled = false;
        submitButton.classList.remove('loading');
    }
}

function showMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = 'form-message ' + type;
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideMessage() {
    const formMessage = document.getElementById('formMessage');
    formMessage.className = 'form-message';
    formMessage.textContent = '';
}

function showThankYouScreen() {
    const votingForm = document.getElementById('votingForm');
    const thankYouScreen = document.getElementById('thankYouScreen');
    
    votingForm.style.display = 'none';
    thankYouScreen.classList.add('visible');
    
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
