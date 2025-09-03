const bugForm = document.getElementById('bugForm');
const bugList = document.getElementById('bug-list');
let bugs= JSON.parse(localStorage.getItem('bugs')) || [];


function renderBugList() {
    const filter = document.getElementById('statusFilter').value;
    bugList.innerHTML = '';
    bugs.forEach((bug, index) => 
        {
            if (filter === 'All' || bug.status === filter) {
            addBugToList(bug, index)};
    });
    }
document.getElementById('statusFilter').addEventListener('change', function() {
    renderBugList(); 
});

function addBugToList(bug, index) {

        const li= document.createElement('li');
        li.className = 'bug-item';
        
        li.innerHTML = `<strong>${bug.title}</strong>
        <p>${bug.description}<br>
        <small>${bug.date}</small></p>
        <p><em>Status:</em> ${bug.status}</p>
        <button class="edit-btn">Bearbeiten</button>
        <button class="delete-btn">Löschen</button>

        `;

        li.querySelector('.delete-btn').addEventListener('click', function() {
            bugs.splice(index, 1);
            localStorage.setItem('bugs', JSON.stringify(bugs));
            renderBugList();
        });

        li.querySelector('.edit-btn').addEventListener('click', function() {
            const newTitle = prompt("Neuen Titel eingeben:", bug.title);
            const newDescription = prompt("Neue Beschreibung eingeben:", bug.description);

            if (newTitle && newDescription) {
                bug.title = newTitle;
                bug.description = newDescription;
                bug.date = new Date().toDateString();
                bugs[index] = bug;
                localStorage.setItem('bugs', JSON.stringify(bugs));
                renderBugList();
            }
        });

        bugList.appendChild(li);
    };

bugForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const date= new Date().toDateString();
    const status = document.getElementById('status').value;

    const newBug = {
        title: title,
        description: description,
        date: date,
        status: status,
    };

    bugs.push(newBug);
    localStorage.setItem('bugs', JSON.stringify(bugs));

    renderBugList();
    bugForm.reset();
   });

window.addEventListener("DOMContentLoaded", function() {
    renderBugList();
});