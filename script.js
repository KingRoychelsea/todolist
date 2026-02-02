//  DOM元素
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 初始化任务列表
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// 渲染任务列表
function renderTodos() {
    todoList.innerHTML = '';
    
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${index})">
            <span class="task-content">${todo.text}</span>
            <div class="actions">
                <button class="edit-btn" onclick="editTodo(${index})">编辑</button>
                <button class="delete-btn" onclick="deleteTodo(${index})">删除</button>
            </div>
        `;
        todoList.appendChild(li);
    });
    
    // 保存到本地存储
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 添加新任务
function addTodo() {
    const text = todoInput.value.trim();
    if (text) {
        todos.push({ text, completed: false });
        todoInput.value = '';
        renderTodos();
    }
}

// 切换任务完成状态
function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

// 编辑任务
function editTodo(index) {
    const newText = prompt('请输入新的任务内容:', todos[index].text);
    if (newText !== null && newText.trim() !== '') {
        todos[index].text = newText.trim();
        renderTodos();
    }
}

// 删除任务
function deleteTodo(index) {
    if (confirm('确定要删除这个任务吗？')) {
        todos.splice(index, 1);
        renderTodos();
    }
}

// 事件监听
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// 初始化渲染
renderTodos();