const todoList = [];
renderTodoList()

function renderTodoList() {
  let todoListHTML = '';

  for (let i = 0; i < todoList.length; i++) {
    const element = todoList[i];
    const html = `<p>${element}</p>`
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