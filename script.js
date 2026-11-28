/* Лабораторна робота №6. Варіант n = 66.
   Таблиця 1 має 20 варіантів: (66 − 1) mod 20 + 1 = 6 → рядки таблиці 2: 1, 2, 4, 5, 6,
   тобто виводимо: picture, name, city, country, postcode. */
const API_URL = 'https://randomuser.me/api/?results=5';

const button = document.getElementById('download');
const statusEl = document.getElementById('status');
const usersEl = document.getElementById('users');

function setStatus(text, isError) {
    statusEl.textContent = text;
    statusEl.classList.toggle('error', Boolean(isError));
}

// створює один рядок інформації: «Назва: значення»
function infoLine(label, value) {
    const p = document.createElement('p');
    p.textContent = label + ': ' + value;
    return p;
}

// будує картку користувача з полів варіанта
function createCard(user) {
    const card = document.createElement('article');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = user.picture.large;                         // 1. picture
    img.alt = user.name.first + ' ' + user.name.last;
    card.appendChild(img);

    const info = document.createElement('div');
    info.className = 'info';
    info.appendChild(infoLine('Name',                      // 2. name
        user.name.title + ' ' + user.name.first + ' ' + user.name.last));
    info.appendChild(infoLine('City', user.location.city));         // 4. city
    info.appendChild(infoLine('Country', user.location.country));   // 5. country
    info.appendChild(infoLine('Postcode', user.location.postcode)); // 6. postcode
    card.appendChild(info);

    return card;
}

button.addEventListener('click', function () {
    button.disabled = true;
    setStatus('loading...');

    // fetch повертає promise, результат обробляємо через then / catch
    fetch(API_URL)
        .then(function (response) {
            if (!response.ok) {
                throw new Error('HTTP ' + response.status);
            }
            return response.json();          // розбір JSON (теж promise)
        })
        .then(function (data) {
            usersEl.innerHTML = '';
            data.results.forEach(function (user) {
                usersEl.appendChild(createCard(user));
            });
            setStatus('success!');
        })
        .catch(function (error) {
            setStatus('error: ' + error.message, true);
        })
        .finally(function () {
            button.disabled = false;
        });
});
