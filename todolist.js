
let tasks = [
  { id: 1, title: "Learn JavaScript variables", completed: true },
  { id: 2, title: "Practice functions and arrays", completed: false }
];

function addTask(title) {
  const newTask = {
    id: tasks.length + 1,
    title: title,
    completed: false
  };
  tasks.push(newTask);
  console.log(`Added: "${title}"`);
}

function removeTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  console.log(`Removed task with ID: ${id}`);
}

function completeTask(id) {
  const task = tasks.find(item => item.id === id);
  if (task) {
    task.completed = true;
    console.log(`Completed: "${task.title}"`);
  }
}
function getPendingTasks() {
  return tasks.filter(task => !task.completed);
}

function displayTasks() {
  console.log("--- Current Task List ---");
  tasks.forEach(task => {
    const status = task.completed ? "[x]" : "[ ]";
    console.log(`${task.id}. ${status} ${task.title}`);
  });
}

addTask("Push code to GitHub");
completeTask(2);
removeTask(1);
displayTasks();
console.log("Pending tasks:", getPendingTasks());
