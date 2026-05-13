const axios = require('axios');

axios.get('https://json.geoiplookup.io/')
    .then(response => {
        console.log('Запрос успешен!');
        console.log('Статус:', response.status);
        console.log('Данные:');
        console.log(JSON.stringify(response.data, null, 2));
    })
    .catch(error => {
        console.error('Ошибка:', error.message);
    });