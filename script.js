
const toggleBtn = document.getElementById('theme-toggle');
if (localStorage.getItem('darkMode') === 'true') document.body.classList.add('dark-mode');

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
});


function changeImage(imgName) {
    document.getElementById('main-image').src = 'images/' + imgName;
}


const form = document.getElementById('contact-form');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const msg = document.getElementById('message').value;

    if (!email.includes('@')) {
        feedback.innerText = 'Invalid Email!';
        feedback.className = 'error';
    } else if (msg.length < 10) {
        feedback.innerText = 'Message too short!';
        feedback.className = 'error';
    } else {
        feedback.innerText = 'Message sent successfully!';
        feedback.className = 'success';
    }
});