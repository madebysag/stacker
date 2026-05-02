class UIController {
    constructor(emptyStateElement, tasksContainer, footerBtn, taskTemplate) {
        this.emptyStateElement = emptyStateElement
        this.tasksContainer = tasksContainer
        this.footerBtn = footerBtn
        this.taskTemplate = taskTemplate;

        // check if no tasks
        this.checkEmptyState(this.tasksContainer);

        // add Event listeners
        [this.footerBtn, this.emptyStateElement.querySelector(".add_btn")].forEach(btn => {
            btn.addEventListener("click", e => {
                this.addTask()

                this.checkEmptyState()
                
            })
        })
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

        this.addTaskEvents(task.firstElementChild)  // Because <template> returns a #Document_Fragment

        this.tasksContainer.appendChild(task)
    }

    addTaskEvents(task) {
        
        task.addEventListener("click", e => {

            //If Delete button is click
            if(e.target.classList.contains("delete_btn")) {                
                e.currentTarget.remove()

                this.checkEmptyState()
            }

            //If Check button is click
            if(e.target.classList.contains("check_btn")) {                
                e.currentTarget.classList.remove("open")
            }

            //If Cancel button is click
            if(e.target.classList.contains("cancel_btn")) {                
                e.currentTarget.classList.remove("open")
            }
            
        })

        const title = task.querySelector(".task_title") 
        title.addEventListener("focus", e => {
            task.classList.add("open")
        })
    }
}

export default UIController;