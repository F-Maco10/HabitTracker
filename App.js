const habits = [
{ id: 'leggi', name: 'Leggi', type: 'daily' },
{ id: 'prega', name: 'Prega', type: 'daily' },
{ id: 'allenamento', name: 'Allenamento', type: 'weekly', target: 4 },
{ id: 'chiesa', name: 'Vai in chiesa', type: 'weekly', target: 1 },
{ id: 'no-zucchero', name: 'No zucchero', type: 'daily' },
{ id: 'no-instagram', name: 'No Instagram', type: 'daily' }
];

const today = new Date().toISOString().slice(0, 10);
document.getElementById('date').innerText =
new Date().toLocaleDateString('it-IT', { dateStyle: 'full' });

const data = JSON.parse(localStorage.getItem('habitData') || '{}');
data[today] = data[today] || {};

const list = document.getElementById('checklist');

habits.forEach(habit => {
const li = document.createElement('li');
li.innerText = habit.name;

if (data[today][habit.id]) li.classList.add('done');

li.onclick = () => {
data[today][habit.id] = !data[today][habit.id];
li.classList.toggle('done');
localStorage.setItem('habitData', JSON.stringify(data));
};

list.appendChild(li);
});