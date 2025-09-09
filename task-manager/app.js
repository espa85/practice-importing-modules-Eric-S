// Use the Modules in app.js:
// ○ Import the custom modules (taskManager.js and fileHandler.js)
// and the path built-in module.
// ○ Implement the following functionality:
// 1. Load existing tasks from a file named tasks.json.
// 2. Add new tasks to the list.
// 3. List all tasks.
// 4. Save the updated task list back to the file.

const path = require('path');

const taskMan = require('./taskManager');

const fileHan = require('./fileHandler');

const myFile = path.join(__dirname, 'tasks.json'); //  Allows for correct path resolution no matter where you run the app
// __dirname always points to the directory where the current file (app.js) lives.

const myTasks = fileHan.loadTasks(myFile); // 1.

let newTask = "take out the trash";

taskMan.addTask(myTasks, newTask); // 2.

taskMan.listTasks(myTasks); // 3.

fileHan.saveTasks(myFile, myTasks);  // 4.

const logIt = fileHan.loadTasks(myFile); // load constents of most recent tasks.json

console.log(logIt); // log contents

// Team: Charlie D, Josh L, Eric S