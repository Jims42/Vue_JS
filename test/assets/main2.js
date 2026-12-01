import { createApp } from "./vue.esm.browser.js";

class Task 
{
    constructor(_name, _priority, _deadline) {
        this.name = _name;
        this.priority = _priority;
        this.deadline = _deadline;
    }
}


const app = {
    data() {
        return {
            taskList: [],
            priorityList: [1,2,3,4,5],
            newName: '',
            newPriority: 1,
            newDeadline: ''
        }
    },

    computed: {
        priorityName() {
            switch(this.newPriority) {
                case 1:
                    return 'Basse priorité';
                case 2:
                    return 'Priorité normale';
                case 3:
                    return 'Haute priorité';
                case 4:
                    return 'Urgent';
                case 5:
                    return 'Ca devait être fait hier';
                default:
                    return 'Valeur invalide';
            }
        }
    },

    methods: {
        addTask() {
            let newTask = new Task(
                this.newName,
                this.newPriority,
                this.newDeadline
            );

            this.taskList.push(newTask);
            this.clearForm();
        },
        clearForm() {
            this.newName = '';
            this.newPriority = 1;
            this.newDeadline = '';
        }
    }
}


createApp(app).mount('#app');