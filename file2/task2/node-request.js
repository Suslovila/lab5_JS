const axios = require('axios');

axios.get('https://vk.com')
    .then(response => {
        console.log('Запрос успешен!');
        console.log('Статус:', response.status);
        console.log('Первые 500 символов ответа:');
        console.log(response.data.substring(0, 500));
    })
    .catch(error => {
        console.error('Ошибка:', error.message);
    });