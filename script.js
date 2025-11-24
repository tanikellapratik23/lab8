'use strict';

const icedBtn = document.querySelectorAll('button')[0];
const hotBtn = document.querySelectorAll('button')[1];
const container = document.querySelector('.container');

icedBtn.addEventListener('click', () => {
    fetch('data/iced.json')
        .then(res => {
            if (!res.ok) throw new Error('iced.json error');
            return res.json();
        })
        .then(data => {
            console.log(data);
            addDrinks(data);
        })
        .catch(err => console.error(err));
});

hotBtn.addEventListener('click', () => {
    fetch('data/hot.json')
        .then(res => {
            if (!res.ok) throw new Error('hot.json error');
            return res.json();
        })
        .then(data => {
            console.log(data);
            addDrinks(data);
        })
        .catch(err => console.error(err));
});

function addDrinks(drinks) {
    container.innerHTML = "";

    drinks.forEach(drink => {
        const article = document.createElement('article');
        article.classList.add('card');
        container.appendChild(article);

        const img = document.createElement('img');
        img.src = drink.image;
        img.alt = drink.title;
        article.appendChild(img);

        const contentDiv = document.createElement('div');
        contentDiv.classList.add('content');
        article.appendChild(contentDiv);

        const title = document.createElement('h3');
        title.textContent = drink.title;
        contentDiv.appendChild(title);

        const desc = document.createElement('p');
        desc.textContent = drink.description + ' Ingredients include:';
        contentDiv.appendChild(desc);

        const ingDiv = document.createElement('div');
        ingDiv.classList.add('ingredients');
        contentDiv.appendChild(ingDiv);

        drink.ingredients.forEach(ing => {
            const ingItem = document.createElement('div');
            ingItem.textContent = ing;
            ingItem.classList.add('ingredient');
            ingDiv.appendChild(ingItem);
        });
    });
}
