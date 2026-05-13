document.getElementById('fetchBtn').addEventListener('click', () => {
    const output = document.getElementById('output');
    output.textContent = 'Загрузка...';

    axios.get('https://json.geoiplookup.io/')
        .then(response => {
            output.textContent = 'Ответ получен (статус ' + response.status + '):\n' +
                JSON.stringify(response.data, null, 2);
        })
        .catch(error => {
            output.textContent = 'Ошибка:\n' + error.message;
            console.error('Подробности:', error);
        });
});