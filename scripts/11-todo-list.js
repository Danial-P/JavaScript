const todoList = [];
// renderTodoList()

function renderTodoList() {
  let todoListHTML = '';

  for (let i = 0; i < todoList.length; i++) {
    const element = todoList[i];
    const html = `
    <p>${element}
    <button onclick="
    todoList.splice(${i}, 1)
    renderTodoList()
    ">Delete</button>
    </p>
    `;
    todoListHTML += html
  }
  console.log(todoListHTML);
  document.querySelector('.js-todo-text')
    .innerHTML = todoListHTML;
  
}
function addTodo() {
  const inputElement = document.querySelector
    ('.js-todo-input') 
  const name = inputElement.value
  todoList.push(name)
  inputElement.value = ''
  renderTodoList()
}

document.body.addEventListener('keydown', function handleKeyDown(event) {
  if (event.key === 'Enter') {
    addTodo()
  }
})

