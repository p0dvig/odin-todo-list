export default class Project {
    constructor(title) {
        this.title = title,
        this.todoArr = []
    }

    addTodo(todo) {
        this.todoArr.push(todo);
    }

    getTodos() {
        this.todoArr.map(t => console.log(t));
    }
};