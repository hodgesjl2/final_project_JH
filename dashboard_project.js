
const form = document.getElementById('user-form');
const displayName = document.getElementById('display-name');
const displayEmail = document.getElementById('display-email');
const displayColor = document.getElementById('display-color');
const message = document.getElementById('form-message');

// Store profile information using a closure
function createProfile() {
    let profile = {
        name: '',
        email: '',
        favoriteColor: ''
    };

    return function(name, email, favoriteColor) {
        profile.name = name;
        profile.email = email;
        profile.favoriteColor = favoriteColor;

        displayName.textContent = profile.name;
        displayEmail.textContent = profile.email;
        const colorNames = {
    '#ff0000': 'Red',
    '#008000': 'Green',
    '#0000ff': 'Blue',
    '#ffff00': 'Yellow',
    '#800080': 'Purple',
    '#ffa500': 'Orange',
    '#ffc0cb': 'Pink',
    '#000000': 'Black',
    '#ffffff': 'White',
    '#800000': 'Maroon'
};

displayColor.textContent = colorNames[profile.favoriteColor.toLowerCase()] || 'Custom Color';
      
    };
}

const updateProfile = createProfile();

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const favoriteColor = document.getElementById('favorite-color').value;
const backgroundColor = document.getElementById('background-color').value;
const headingColor = document.getElementById('heading-color').value;
    if (name === '' || email === '') {
        message.textContent = 'Please fill out all required fields.';
        message.style.color = 'red';
        return;
    }

if (!email.includes('@') || !email.includes('.')) {
    message.textContent = 'Please enter a valid email address.';
    message.style.color = 'red';
    return;
}

updateProfile(name, email, favoriteColor);

document.body.style.backgroundColor = backgroundColor;

document.querySelectorAll('h1, h2').forEach(function(heading) {
    heading.style.color = headingColor;
});

message.textContent = 'Profile updated successfully!';
message.style.color = 'green';
});



const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const taskMessage = document.getElementById('task-message');

let tasks = [];

function displayTasks(taskArray) {
    taskList.innerHTML = '';

    taskArray.map(function(task) {
        const li = document.createElement('li');
        const checkbox = document.createElement('input');

        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;

        checkbox.addEventListener('change', function() {
            task.completed = checkbox.checked;
            saveTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(document.createTextNode(' ' + task.name));
        taskList.appendChild(li);
    });
}

// Convert tasks to JSON and save them
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

    displayTasks(tasks);
}

document.getElementById('add-task').addEventListener('click', function() {
    const taskName = taskInput.value.trim();

    if (taskName === '') {
        taskMessage.textContent = 'Please enter a task.';
        taskMessage.style.color = 'red';
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    displayTasks(tasks);

    taskInput.value = '';
    taskMessage.textContent = 'Task added successfully!';
    taskMessage.style.color = 'green';
});

document.getElementById('show-all').addEventListener('click', function() {
    displayTasks(tasks);
});

document.getElementById('show-completed').addEventListener('click', function() {
    const completedTasks = tasks.filter(function(task) {
        return task.completed;
    });

    displayTasks(completedTasks);
});


document.getElementById('clear-tasks').addEventListener('click', function() {
    tasks = [];
    saveTasks();
    displayTasks(tasks);

    taskMessage.textContent = 'All tasks cleared!';
    taskMessage.style.color = 'green';
});


loadTasks();

// Fetch users from the API
const userList = document.getElementById('userList');
const userMessage = document.getElementById('userMessage');

async function loadUsers() {
    userMessage.textContent = 'Loading users...';
    userMessage.style.color = 'black';
    userList.innerHTML = '';

    try {
        const response = await fetch('/api/items');

        if (!response.ok) {
            throw new Error('Could not load users');
        }

        const users = await response.json();

        if (users.length === 0) {
            userMessage.textContent = 'No results found.';
            return;
        }

       
// Display users retrieved from the Express API
users.forEach(function(user) {
    const div = document.createElement('div');

    div.textContent = user.name + ' | ' + user.email + ' | ' + user.phone + ' | ' + user.city;

    userList.appendChild(div);
});

        userMessage.textContent = 'Users loaded successfully!';
        userMessage.style.color = 'green';

    } catch (error) {
        userMessage.textContent = 'Something went wrong. Please try again.';
        userMessage.style.color = 'red';
    }
}

document.getElementById('loadUsers').addEventListener('click', loadUsers);

document.getElementById('clearUsers').addEventListener('click', function() {
    userList.innerHTML = '';
    userMessage.textContent = 'User list cleared.';
    userMessage.style.color = 'black';
});


// Add a new user through the Express POST endpoint
const addUserForm = document.getElementById('add-user-form');
const addUserMessage = document.getElementById('add-user-message');

addUserForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const newUser = {
        name: document.getElementById('new-name').value.trim(),
        email: document.getElementById('new-email').value.trim(),
        phone: document.getElementById('new-phone').value.trim(),
        city: document.getElementById('new-city').value.trim()
    };

    addUserMessage.textContent = 'Adding user...';
    addUserMessage.style.color = 'black';

    try {
        const response = await fetch('/api/items', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUser)
        });

        if (!response.ok) {
            throw new Error('Could not add user');
        }

        addUserMessage.textContent = 'User added successfully!';
        addUserMessage.style.color = 'green';

        addUserForm.reset();
        await loadUsers();

    } catch (error) {
        addUserMessage.textContent = 'Unable to add user. Please try again.';
        addUserMessage.style.color = 'red';
    }
});

// Load the application name from the server
async function loadAppConfig() {
    try {
        const response = await fetch('/api/config');

        if (!response.ok) {
            throw new Error('Could not load configuration');
        }

        const config = await response.json();

        document.getElementById('app-title').textContent = config.appName;
        document.title = config.appName;

    } catch (error) {
        console.error('Unable to load application configuration.');
    }
}

loadAppConfig();

// Search the user directory and update the user count
const searchUsers = document.getElementById('search-users');
const userCount = document.getElementById('user-count');

function filterUsers() {
    const searchTerm = searchUsers.value.toLowerCase();
    const users = userList.querySelectorAll('div');
    let count = 0;

    users.forEach(function(user) {
        const matches = user.textContent.toLowerCase().includes(searchTerm);

        user.style.display = matches ? '' : 'none';

        if (matches) {
            count++;
        }
    });

    userCount.textContent = 'Users displayed: ' + count;
}

searchUsers.addEventListener('input', filterUsers);

// Update the count whenever the user list changes
const observer = new MutationObserver(filterUsers);

observer.observe(userList, {
    childList: true
});