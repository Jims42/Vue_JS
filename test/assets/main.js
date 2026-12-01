import { createApp } from "./vue.esm.browser.js";

class Task {
    constructor(_name, _level, _deadline) {
        this.name = _name;
        this.level = _level;
        this.deadline = _deadline;
    }

    isValid() {
        if(this.newTaskName.trim().length < 1) {
            alert('Le nom de la tâche ne peut pas être vide !!!');
            return;
        }
    }
    
}

const app = {
    data() {
        return {
            registeredTasks: [],
            taskLevels: [1, 2, 3, 4, 5],
            newTaskName: '',
            newTaskLevel: 1,
            newTaskDeadline: '',
        }
    }, 

    mounted() {
        let fromLocalStorage = localStorage.getItem('tasks');
        this.registeredTasks = JSON.parse(fromLocalStorage);
    },

    methods: {
        addTask() {
            let newTask = new Task(
                this.newTaskName, 
                this.newTaskLevel, 
                this.newTaskDeadline
            ); 
            this.registeredTasks.push(newTask);
            this.clearForm();
            this.saveData();

        },
        clearForm() {
            this.newTaskName = '';
            this.newTaskLevel = 1;
            this.newTaskDeadline = '';
        },
        saveData() {
            let toJson = JSON.stringify(this.registeredTasks);
            localStorage.setItem('tasks', toJson);
        }
    }
}


createApp(app).mount('#app');