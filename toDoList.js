const prompt = require("prompt-sync")();
let tasks = [];
function addTask() {
    const task = prompt("Enter a new task: ");
    if (task.trim() === "") {
        console.log("Error: Task cannot be empty.");
        return;
    }
    tasks.push(task);
    console.log("Task added successfully!");
}
function removeTask() {
    displayTasks();
    if (tasks.length === 0) return;

    const index = parseInt(prompt("Enter the task index to remove: "));

    if (isNaN(index) || index < 0 || index >= tasks.length) {
        console.log("Error: Invalid index.");
        return;
    }

    const removed = tasks.splice(index, 1);
    console.log(`Removed task: ${removed}`);
}
function displayTasks() {
    if (tasks.length === 0) {
        console.log("No tasks in the list.");
        return;
    }

    console.log("\nYour To-Do List:");
    tasks.forEach((task, i) => {
        console.log(`${i}: ${task}`);
    });
    console.log();
}
function clearTasks() {
    tasks = [];
    console.log("All tasks cleared!");
}
function main() {
    console.log("=== To-Do List Manager ===");

    let running = true;

    while (running) {
        console.log("\nChoose a command: add | remove | view | clear | exit");
        const command = prompt("Command: ").toLowerCase();

        switch (command) {
            case "add":
                addTask();
                break;
            case "remove":
                removeTask();
                break;
            case "view":
                displayTasks();
                break;
            case "clear":
                clearTasks();
                break;
            case "exit":
                running = false;
                console.log("Exiting program...");
                break;
            default:
                console.log("Error: Invalid command. Try again!");
        }
    }
}
main();
