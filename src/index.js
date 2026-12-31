
import Todo from "./todo.js";
import Project from "./project.js";

const defaultProject = new Project("default");

const todo1 = new Todo("Buy Milk", "Never Return!", "placeholder", "urgent");
const todo2 = new Todo("Return", "Go back on your previous word", "placeholder", "urgent");

defaultProject.addTodo(todo1);
defaultProject.addTodo(todo2);

defaultProject.getTodos();