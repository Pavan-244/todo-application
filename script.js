let todoItemsContainer = document.getElementById("todoItemsContainer");
let addTodoButton = document.getElementById("addTodoButton");
let saveTodoButton = document.getElementById("saveTodoButton");
let activeFilterBtn = document.getElementById("activeFilter");
let completedFilterBtn = document.getElementById("completedFilter");
let allFilterBtn = document.getElementById("allFilter");
let activeCountSpan = document.getElementById("activeCount");
let completedCountSpan = document.getElementById("completedCount");
let allCountSpan = document.getElementById("allCount");

const FILTERS = {
  ACTIVE: "active",
  COMPLETED: "completed",
  ALL: "all",
};

function getFilterFromLocalStorage() {
  return localStorage.getItem("todoFilter") || FILTERS.ALL;
}

function setFilterToLocalStorage(filter) {
  localStorage.setItem("todoFilter", filter);
}

function getTodoListFromLocalStorage() {
  let stringifiedTodoList = localStorage.getItem("todoList");
  let parsedTodoList = JSON.parse(stringifiedTodoList);
  if (parsedTodoList === null) {
    return [];
  } else {
    return parsedTodoList;
  }
}

let todoList = getTodoListFromLocalStorage();
let currentFilter = getFilterFromLocalStorage();

saveTodoButton.onclick = function () {
  localStorage.setItem("todoList", JSON.stringify(todoList));
  localStorage.setItem("todoFilter", currentFilter);
};

function onAddTodo() {
  let todosCount = todoList.length;
  let todoListCount =
    todosCount > 0 ? todoList[todoList.length - 1].uniqueNo + 1 : 1;

  let userInputElement = document.getElementById("todoUserInput");
  let userInputValue = userInputElement.value.trim();

  if (userInputValue === "") {
    alert("Enter valid text");
    return;
  }

  let newTodo = {
    text: userInputValue,
    uniqueNo: todoListCount,
    isChecked: false,
  };

  todoList.push(newTodo);
  updateTodoListUI();
  userInputElement.value = "";
  localStorage.setItem("todoList", JSON.stringify(todoList));
}

addTodoButton.onclick = function () {
  onAddTodo();
};

function onTodoStatusChange(checkboxId, labelId, todoId) {
  let checkboxElement = document.getElementById(checkboxId);
  let labelElement = document.getElementById(labelId);
  labelElement.classList.toggle("checked");
  let todoObjectIndex = todoList.findIndex(function (eachTodo) {
    let eachTodoId = "todo" + eachTodo.uniqueNo;
    return eachTodoId === todoId;
  });
  let todoObject = todoList[todoObjectIndex];
  todoObject.isChecked = checkboxElement.checked;
  localStorage.setItem("todoList", JSON.stringify(todoList));
  updateTodoListUI();
}

function onDeleteTodoItem(todoId) {
  let todoElement = document.getElementById(todoId);
  if (todoElement) todoItemsContainer.removeChild(todoElement);
  let deleteIndex = todoList.findIndex(function (eachTodo) {
    let eachTodoId = "todo" + eachTodo.uniqueNo;
    return eachTodoId === todoId;
  });
  if (deleteIndex !== -1) {
    todoList.splice(deleteIndex, 1);
    localStorage.setItem("todoList", JSON.stringify(todoList));
    updateTodoListUI();
  }
}

function createAndAppendTodo(todo) {
  let todoId = "todo" + todo.uniqueNo;
  let checkboxId = "checkbox" + todo.uniqueNo;
  let labelId = "label" + todo.uniqueNo;

  let todoElement = document.createElement("li");
  todoElement.classList.add("todo-item-container", "d-flex", "flex-row");
  todoElement.id = todoId;
  todoItemsContainer.appendChild(todoElement);

  let inputElement = document.createElement("input");
  inputElement.type = "checkbox";
  inputElement.id = checkboxId;
  inputElement.checked = todo.isChecked;
  inputElement.classList.add("checkbox-input");
  inputElement.onclick = function () {
    onTodoStatusChange(checkboxId, labelId, todoId);
  };
  todoElement.appendChild(inputElement);

  let labelContainer = document.createElement("div");
  labelContainer.classList.add("label-container", "d-flex", "flex-row");
  todoElement.appendChild(labelContainer);

  let labelElement = document.createElement("label");
  labelElement.htmlFor = checkboxId;
  labelElement.classList.add("checkbox-label");
  labelElement.id = labelId;
  labelElement.textContent = todo.text;
  if (todo.isChecked === true) {
    labelElement.classList.add("checked");
  } else {
    labelElement.classList.remove("checked");
  }
  labelContainer.appendChild(labelElement);

  let deleteIconContainer = document.createElement("div");
  deleteIconContainer.classList.add("delete-icon-container");
  labelContainer.appendChild(deleteIconContainer);

  let deleteIconElement = document.createElement("i");
  deleteIconElement.classList.add("far", "fa-trash-alt", "delete-icon");
  deleteIconElement.onclick = function () {
    onDeleteTodoItem(todoId);
  };
  deleteIconContainer.appendChild(deleteIconElement);
}

function updateTodoListUI() {
  todoItemsContainer.innerHTML = "";
  let filteredTodos = [];
  if (currentFilter === FILTERS.ACTIVE) {
    filteredTodos = todoList.filter((todo) => !todo.isChecked);
  } else if (currentFilter === FILTERS.COMPLETED) {
    filteredTodos = todoList.filter((todo) => todo.isChecked);
  } else {
    filteredTodos = todoList;
  }
  for (let todo of filteredTodos) {
    createAndAppendTodo(todo);
  }
  updateFilterButtonStyles();
  updateTodoCounts();
}

function updateTodoCounts() {
  let activeCount = todoList.filter((todo) => !todo.isChecked).length;
  let completedCount = todoList.filter((todo) => todo.isChecked).length;
  let allCount = todoList.length;
  if (activeCountSpan) activeCountSpan.textContent = activeCount;
  if (completedCountSpan) completedCountSpan.textContent = completedCount;
  if (allCountSpan) allCountSpan.textContent = allCount;
}

function updateFilterButtonStyles() {
  activeFilterBtn.style.fontWeight =
    currentFilter === FILTERS.ACTIVE ? "bold" : "normal";
  completedFilterBtn.style.fontWeight =
    currentFilter === FILTERS.COMPLETED ? "bold" : "normal";
  allFilterBtn.style.fontWeight =
    currentFilter === FILTERS.ALL ? "bold" : "normal";
}

activeFilterBtn.onclick = function () {
  currentFilter = FILTERS.ACTIVE;
  setFilterToLocalStorage(currentFilter);
  updateTodoListUI();
};
completedFilterBtn.onclick = function () {
  currentFilter = FILTERS.COMPLETED;
  setFilterToLocalStorage(currentFilter);
  updateTodoListUI();
};
allFilterBtn.onclick = function () {
  currentFilter = FILTERS.ALL;
  setFilterToLocalStorage(currentFilter);
  updateTodoListUI();
};

// Initial render
updateTodoListUI();
