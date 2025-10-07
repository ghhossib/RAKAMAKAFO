document.addEventListener('DOMContentLoaded', function() {
    initializeCourseDropdown();
    initializeGroupForm();
    initializeUserDropdown();
    initializeUserForm();
});

// ... существующие функции для групп ...

// Функции для работы с пользователями
function initializeUserDropdown() {
    const dropdownItems = document.querySelectorAll('#roleDropdownMenu .dropdown-item');
    const selectedRole = document.getElementById('selectedRole');
    const dropdownButton = document.getElementById('roleDropdownButton');

    if (!dropdownButton || !selectedRole) return;

    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const roleValue = this.getAttribute('data-value');
            const roleText = this.textContent;

            selectedRole.value = roleValue;
            dropdownButton.textContent = roleText;

            // Закрываем dropdown после выбора
            const dropdown = bootstrap.Dropdown.getInstance(dropdownButton);
            if (dropdown) {
                dropdown.hide();
            }
        });
    });

    // Очистка выбора при закрытии модального окна
    const modal = document.getElementById('addUserModal');
    if (modal) {
        modal.addEventListener('hidden.bs.modal', function() {
            selectedRole.value = '';
            dropdownButton.textContent = 'Выберите роль';
            document.getElementById('userLoginInput').value = '';
            document.getElementById('userPasswordInput').value = '';
        });
    }
}

function initializeUserForm() {
    const form = document.getElementById('userForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            const roleValue = document.getElementById('selectedRole').value;
            const login = document.getElementById('userLoginInput').value;
            const password = document.getElementById('userPasswordInput').value;

            if (!roleValue) {
                e.preventDefault();
                alert('Пожалуйста, выберите роль');
                return false;
            }

            if (!login.trim()) {
                e.preventDefault();
                alert('Пожалуйста, введите логин');
                return false;
            }

            if (!password.trim()) {
                e.preventDefault();
                alert('Пожалуйста, введите пароль');
                return false;
            }

            return true;
        });
    }
}