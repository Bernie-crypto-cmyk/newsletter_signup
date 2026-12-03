const input = document.querySelector('#email');
const form = document.querySelector('#form');
const button = document.querySelector('#dismiss-button');
const error = document.querySelector('#error');
const message = document.querySelector('#success-message');
const hero = document.querySelector('#hero');

const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

let userEmail = document.querySelector('#user-email');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    let isValid = pattern.test(input.value);
    if(!isValid){
        error.textContent = 'Enter a valid email';
        return;
    }
    else{
        userEmail.textContent = input.value.trim();
        message.classList.remove('hidden');
        message.classList.add('active');
        hero.classList.add('hidden');
        error.textContent = '';
        form.reset();
    }
})

button.addEventListener('click', () => {
    message.classList.add('hidden');
    message.classList.remove('active');
    hero.classList.remove('hidden');
})