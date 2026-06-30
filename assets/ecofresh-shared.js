(function () {
    var form = document.getElementById('leadForm');
    if (!form) return;

    var successBox = document.getElementById('successMsg');
    var hint = form.parentElement.querySelector('.form-hint');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = form.name.value.trim();
        var email = form.email.value.trim();
        var phone = form.phone.value.trim();
        var contactError = document.getElementById('contactError');

        if (contactError) contactError.classList.remove('visible');

        if (!email && !phone) {
            if (contactError) contactError.classList.add('visible');
            return;
        }

        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            if (contactError) {
                contactError.textContent = 'Проверьте корректность email-адреса';
                contactError.classList.add('visible');
            }
            return;
        }

        var data = {
            name: name,
            email: email,
            phone: phone,
            date: new Date().toISOString()
        };

        console.log('Заявка для ручной обработки менеджером:', data);

        form.style.display = 'none';
        if (hint) hint.style.display = 'none';

        if (successBox) {
            successBox.classList.add('visible');
            successBox.setAttribute('role', 'status');
            successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
})();
