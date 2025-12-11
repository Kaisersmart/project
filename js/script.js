
const getUsers = () => {
    const usersJSON = localStorage.getItem('users');
    return usersJSON ? JSON.parse(usersJSON) : [];
};

// Saves an array of users to localStorage as a string
const saveUsers = (usersArray) => {
    localStorage.setItem('users', JSON.stringify(usersArray));
};


const handleRegister = (event) => {
    event.preventDefault();
    const form = event.target;

    // create element messege
    let messageElement = form.querySelector('#message');
    if (!messageElement) {
        messageElement = document.createElement('p');
        messageElement.id = 'message';
        messageElement.style.color = 'red';
        form.insertBefore(messageElement, form.querySelector('.btn'));
    }
    messageElement.textContent = '';

    const username = form.querySelector('#reg-username').value.trim();
    const email = form.querySelector('#reg-email').value.trim();
    const password = form.querySelector('#reg-password').value.trim();

    if (!username || !email || !password) {
        messageElement.textContent = 'Please fill in all fields.';
        return;
    }

    const users = getUsers();

    // check users aready taken or not
    const userExists = users.some(user => user.username === username);
    if (userExists) {
        messageElement.textContent = 'Username is already taken.';
        return;
    }

    // create new users
    const newUser = { 
        username, 
        email, 
        password,
        pet: {
            name: "Fluffy",
            hunger: 50,
            happiness: 50,
            energy: 50,
            image: "default.png"
        }
    };

    users.push(newUser);
    saveUsers(users);

    alert(`Registration successful for ${username}!`);
    window.location.href = 'login.html';
};



const handleLogin = (event) => {
    event.preventDefault();
    const form = event.target;

    let messageElement = form.querySelector('#message');
    if (!messageElement) {
        messageElement = document.createElement('p');
        messageElement.id = 'message';
        messageElement.style.color = 'red';
        form.insertBefore(messageElement, form.querySelector('.btn'));
    }
    messageElement.textContent = '';

    const username = form.querySelector('#login-username').value.trim();
    const password = form.querySelector('#login-password').value.trim();

    if (!username || !password) {
        messageElement.textContent = 'Please fill in all fields.';
        return;
    }

    const users = getUsers();
    const foundUser = users.find(user => user.username === username && user.password === password);

    if (foundUser) {
        localStorage.setItem('currentUser', JSON.stringify(foundUser));

        alert(`Welcome, ${username}! Login successful.`);
        window.location.href = 'pet.html'; 
    } else {
        messageElement.textContent = 'Incorrect username or password.';
    }
};

// Conect form
const registerForm = document.querySelector('#register-form');
const loginForm = document.querySelector('#login-form');

if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
}

if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
}
