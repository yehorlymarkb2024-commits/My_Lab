const systemInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language
};

localStorage.setItem('mySystemData', JSON.stringify(systemInfo));

const storedData = localStorage.getItem('mySystemData');
const parsedData = JSON.parse(storedData);

let footer = document.querySelector('footer');

if (!footer) {
    footer = document.createElement('footer');
    document.body.appendChild(footer);
}

footer.innerHTML = `
    <div style="margin-top: 50px; padding-top: 20px; border-top: 2px dotted #999;">
        <h2 style="margin-top: 0;">Інформація з localStorage:</h2>
        <ul style="list-style-type: none; padding-left: 0;">
            <li><strong>Браузер/ОС (User Agent):</strong> ${parsedData.userAgent}</li>
            <li><strong>Платформа:</strong> ${parsedData.platform}</li>
            <li><strong>Мова:</strong> ${parsedData.language}</li>
        </ul>
    </div>
`;

//=======================================================================================//

const mainContent = document.querySelector('main');

const reviewsSection = document.createElement('section');
reviewsSection.innerHTML = `
    <h2>Відгуки попередніх роботодавців</h2>
    <div id="reviews-container">
        <p>Завантаження даних із сервера...</p>
    </div>
`;
mainContent.appendChild(reviewsSection);

fetch('https://jsonplaceholder.typicode.com/posts/14/comments')
    .then(response => {
        if (!response.ok) {
            throw new Error('Помилка при зверненні до сервера');
        }
        return response.json();
    })
    .then(comments => {

        const reviewsContainer = document.getElementById('reviews-container');

        reviewsContainer.innerHTML = '';

        comments.forEach(comment => {
            const reviewBlock = document.createElement('div');

            reviewBlock.style.border = '1px dotted #999';
            reviewBlock.style.padding = '15px';
            reviewBlock.style.marginBottom = '15px';
            //reviewBlock.style.backgroundColor = '#fafafa';//

            reviewBlock.innerHTML = `
                <h3 style="margin-top: 0; margin-bottom: 5px; font-size: 1.1rem; color: #f05a28;">
                    ${comment.name}
                </h3>
                <p style="font-size: 0.9rem; color: #666; margin-bottom: 10px;">
                    <strong>Контакт:</strong> ${comment.email}
                </p>
                <p style="font-style: italic;">
                    "${comment.body}"
                </p>
            `;

            reviewsContainer.appendChild(reviewBlock);
        });
    })
    .catch(error => {
        const reviewsContainer = document.getElementById('reviews-container');
        reviewsContainer.innerHTML = `<p style="color: red;">Не вдалося завантажити відгуки. Деталі: ${error.message}</p>`;
    });

// ==========================================

const modal = document.getElementById('feedback-modal');
const closeBtn = document.querySelector('.close-btn');

function showModal() {
    modal.style.display = 'block';
}

setTimeout(showModal, 3000);

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// ==========================================

const themeToggleBtn = document.getElementById('theme-toggle');
const bodyElement = document.body;

function setTheme(isDark) {
    if (isDark) {
        bodyElement.classList.add('dark-theme');
        themeToggleBtn.innerHTML = '☀️ Світла тема';
    } else {
        bodyElement.classList.remove('dark-theme');
        themeToggleBtn.innerHTML = '🌙 Темна тема';
    }
}

function applyAutoTheme() {
    const currentHour = new Date().getHours();

    const isNightTime = currentHour < 7 || currentHour >= 21;

    setTheme(isNightTime);
}

applyAutoTheme();

themeToggleBtn.addEventListener('click', () => {
    const isCurrentlyDark = bodyElement.classList.contains('dark-theme');

    setTheme(!isCurrentlyDark);
});