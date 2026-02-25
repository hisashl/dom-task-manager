const bt = document.getElementById('buttonAdd');
const input = document.getElementById('inputTask');
bt.addEventListener('click', function () {
    const task = document.createElement('li');
    task.innerHTML = `
    <span>${input.value}</span>
    <button class="delete-btn">❌</button>
  `;
    taskList.appendChild(task);
    input.value = "";
    const del = task.querySelector('.delete-btn');

    del.addEventListener('click', function () {
        task.style.textDecoration = 'line-through';
        del.remove();
    });

});


 