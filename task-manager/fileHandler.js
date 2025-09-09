// Create the fileHandler.js Module:
// ○ Use the fs (File System) built-in module to define and export the
// following functions:
// 1. saveTasks(filePath, tasks): Writes the tasks to a file in JSON
// format.
// 2. loadTasks(filePath): Reads and parses the tasks from the file.
// If the file doesn’t exist, return an empty array.

const fs = require('fs');

const taskMan = require('./taskManager.js');

function saveTasks(filePath, tasks) {
    return fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
}

function loadTasks(filePath) {
    if (!fs.existsSync(filePath)) {
        return [];
    }
    else {
        const data = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(data);
    }
}


module.exports = {saveTasks, loadTasks};