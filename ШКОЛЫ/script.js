/* ЛОГИКА ВСПОЛЫВАЮЩЕГО ОКНА (Сделай скриншот этого блока для 2.5) */

// 1. Находим элементы в DOM
const modal = document.getElementById('welcome-modal');
const closeButton = document.querySelector('.close-button');
const modalCta = document.getElementById('modal-cta');

// 2. Функция для открытия окна
function openModal() {
  modal.style.display = 'block';
}

// 3. Функция для закрытия окна
function closeModal() {
  modal.style.display = 'none';
}

// 4. События
// Открываем окно через 3 секунды после загрузки страницы
window.addEventListener('load', () => {
  setTimeout(openModal, 3000); 
});

// Закрываем при клике на крестик
closeButton.addEventListener('click', closeModal);

// Закрываем при клике на кнопку "Получить скидку"
modalCta.addEventListener('click', closeModal);

// Закрываем при клике вне окна
window.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});