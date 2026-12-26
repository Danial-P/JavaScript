const todoList = JSON.parse(localStorage.getItem('list')) || [];
renderTodoList()

function renderTodoList() {
  let todoListHTML = '';

  for (let i = 0; i < todoList.length; i++) {
    // const name = todoList[i].name
    // const todoDate = todoList[i].todoDate
    const {name, todoDate} = todoList[i]
    localStorage.setItem('list', JSON.stringify(todoList))
    const html = `
    <div>${name}</div>
    <div>${todoDate}</div>
    <button onclick="
      deleteTodo()
      " class="delete-todo-butten">Delete</button>
    `;
    todoListHTML += html
  }
  console.log(todoListHTML);
  document.querySelector('.js-todo-text')
    .innerHTML = todoListHTML;
  
}

function deleteTodo(index) {
  todoList.splice(index, 1)
  localStorage.removeItem('list')
  renderTodoList()
}
function addTodo() {
  const inputElement = document.querySelector
    ('.js-todo-input') 
  const name = inputElement.value

  const todoDateElement = document.querySelector
    ('.js-todo-due-date')
  const todoDate = todoDateElement.value  

  todoList.push({
    // name : name,
    // todoDate: todoDate
    name,
    todoDate})
    
  renderTodoList()
  inputElement.value = ''
  todoDateElement.value = ''
}

document.body.addEventListener('keydown', function handleKeyDown(event) {
  if (event.key === 'Enter') {
    addTodo()
  }
})

