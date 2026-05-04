import TaskEvent from "./TaskEvent.js";

class UIController {
    constructor(emptyStateElement, tasksContainer, footerBtn, taskTemplate) {
        this.emptyStateElement = emptyStateElement
        this.tasksContainer = tasksContainer
        this.footerBtn = footerBtn
        this.taskTemplate = taskTemplate;

        // check if no tasks
        this.checkEmptyState(this.tasksContainer);

        // add Event listeners for add buttons
        [this.footerBtn, this.emptyStateElement.querySelector(".add_btn")].forEach(btn => {
            btn.addEventListener("click", e => {
                this.addTask()

                this.checkEmptyState()
                
            })
        })

        this.eventManager = new TaskEvent(this, this.tasksContainer)
    }

    checkEmptyState(tasksContainer = this.tasksContainer) {

        if(tasksContainer.children.length == 0){

            this.emptyStateElement.style.display = "flex"

            this.tasksContainer.style.display = "none"
            this.footerBtn.style.display = "none"

        } else {

            this.emptyStateElement.style.display = "none"
            
            this.tasksContainer.style.display = "block"
            this.footerBtn.style.display = "block"
        }
    }

    addTask() {
        const task = this.taskTemplate.content.cloneNode(true)

        this.eventManager.add(task.firstElementChild)  // Because <template> returns a #Document_Fragment

        this.tasksContainer.appendChild(task)
    }

    removeTask(task) {
        
        task.remove()

        this.checkEmptyState()

    }

}

export default UIController;