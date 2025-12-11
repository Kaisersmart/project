// Get current user
let currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) {
    alert('Please login first!');
    window.location.href = 'login.html';
}
const pet = currentUser.pet;

// Elements
const petName = document.querySelector('#pet-name');
const petHunger = document.querySelector('#pet-hunger');
const petHappiness = document.querySelector('#pet-happiness');
const petEnergy = document.querySelector('#pet-energy');
const petImage = document.querySelector('#pet-image');
const welcomeMessage = document.querySelector('#welcome-message');

welcomeMessage.textContent = `Welcome, ${currentUser.username}!`;

// Update display
function updatePetDisplay(action = null) {
    petName.textContent = pet.name;
    petHunger.textContent = pet.hunger;
    petHappiness.textContent = pet.happiness;
    petEnergy.textContent = pet.energy;

    if (action === 'feed') {
        petImage.src = 'https://img-new.cgtrader.com/items/3545116/4c1907c763/large/german-shepherd-3d-model-4c1907c763.webp';
    } else if (action === 'play') {
        petImage.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSQxlmnGLkiq5Py48W7Mwhd4tO5o_H9JFhTg&s';
    } else if (action === 'rest') {
        petImage.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9eu-c85qSq1L-HF3MJGilblVl415zxYCC2Q&s';
    } else {
        petImage.src = "https://media.printables.com/media/prints/366003/images/3091194_4da7fa05-c062-4e84-92ab-c166760ae077/thumbs/inside/1280x960/png/screenshot-2023-01-11-000857.webp";
    }
}

// Actions
document.querySelector('#feed-btn').addEventListener('click', () => {
    pet.hunger = Math.max(0, pet.hunger - 10);
    pet.happiness = Math.min(100, pet.happiness + 5);
    updatePetDisplay('feed');
    saveCurrentUser();
    setTimeout(() => updatePetDisplay(), 1000);
});

document.querySelector('#play-btn').addEventListener('click', () => {
    if (pet.energy <= 0) {
        alert('Pet is too tired!');
        return;
    }
    pet.happiness = Math.min(100, pet.happiness + 10);
    pet.energy = Math.max(0, pet.energy - 5);
    pet.hunger = Math.min(100, pet.hunger + 5);
    updatePetDisplay('play');
    saveCurrentUser();
    setTimeout(() => updatePetDisplay(), 1000);
});

document.querySelector('#rest-btn').addEventListener('click', () => {
    pet.energy = Math.min(100, pet.energy + 15);
    pet.hunger = Math.min(100, pet.hunger + 5);
    updatePetDisplay('rest');
    saveCurrentUser();
    setTimeout(() => updatePetDisplay(), 1000);
});

// Next day button (time passing)
document.querySelector('#next-day-btn').addEventListener('click', () => {
    pet.hunger = Math.min(100, pet.hunger + 15);
    pet.happiness = Math.max(0, pet.happiness - 10);
    pet.energy = Math.max(0, pet.energy - 20);
    updatePetDisplay();
    saveCurrentUser();
});

// Save to localStorage
function saveCurrentUser() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const index = users.findIndex(u => u.username === currentUser.username);
    if (index !== -1) {
        users[index].pet = pet;
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(users[index]));
    }
}

// Initial display
updatePetDisplay();



