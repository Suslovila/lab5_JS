document.getElementById('fetchBtn').addEventListener('click', () => {
    const output = document.getElementById('output');
    output.textContent = 'Загрузка...';

    axios.get('https://vk.com')
        .then(response => {
            output.textContent = 'Первые 500 символов:\n\n' +
                response.data.substring(0, 500);
        })
        .catch(error => {
            output.textContent = 'Ошибка:\n' + error.message;
            console.error('Подробности:', error);
        });
});