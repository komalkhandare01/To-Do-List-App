const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');
    const filterButtons = document.querySelectorAll('.filter button');

    let tasks = [];
    let currentFilter = 'all';

    // Add task
    addBtn.addEventListener('click', () => {
      const text = taskInput.value.trim();
      if (text === '') return;
      tasks.push({ text, completed: false });
      taskInput.value = '';
      renderTasks();
    });

    // Press Enter to add
    taskInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') addBtn.click();
    });

    // Render tasks
    function renderTasks() {
      taskList.innerHTML = '';
      let filteredTasks = tasks;
      if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
      } else if (currentFilter === 'pending') {
        filteredTasks = tasks.filter(t => !t.completed);
      }

      filteredTasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => {
          task.completed = !task.completed;
          renderTasks();
        });

        const span = document.createElement('span');
        span.textContent = task.text;

        const actions = document.createElement('div');
        actions.classList.add('actions');

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.classList.add('edit');
        editBtn.addEventListener('click', () => {
          const newText = prompt('Edit task:', task.text);
          if (newText !== null && newText.trim() !== '') {
            task.text = newText.trim();
            renderTasks();
          }
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete');
        deleteBtn.addEventListener('click', () => {
          tasks.splice(tasks.indexOf(task), 1);
          renderTasks();
        });

        actions.append(editBtn, deleteBtn);
        li.append(checkbox, span, actions);
        taskList.appendChild(li);
      });
    }

    // Filter buttons
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
      });
    });