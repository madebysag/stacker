import TaskEvent from "./TaskEvent.js";

class UIController {
    constructor(emptyStateElement, positionIndicator, tasksContainer, footerBtn, taskTemplate) {
        this.emptyStateElement = emptyStateElement
        this.positionIndicator = positionIndicator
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

            this.positionIndicator.style.display = "none"
            this.tasksContainer.style.display = "none"
            this.footerBtn.style.display = "none"

        } else {

            this.emptyStateElement.style.display = "none"
            
            this.positionIndicator.style.display = "block"
            this.tasksContainer.style.display = "block"
            this.footerBtn.style.display = "block"
        }
    }

    addTask() {
        const task = this.taskTemplate.content.cloneNode(true).firstElementChild    // Because <template> returns a #Document_Fragment

        this.eventManager.add(task)  

        this.tasksContainer.appendChild(task)

    }
    
    removeTask(task) {
        
        task.remove()
        
        this.checkEmptyState()
        
    }

    startDrag() {
        // Get children
        // this.tasksContainer.children
    }
    
    endDrag(task) {
        // Dead simpler than I thought - 88 is the task client height + top margin
        // //   At least task must be 50% into a new position before it gets assign
        const newPos = Math.round(task.offsetTop / 88 + task.dataset.translateY / 88)

        
        // Element to insert before
        let formerResident;
        
        //  If the position is out of range
        if (newPos - 1 < 0 ) { // way up
            
            formerResident = this.tasksContainer.children[0]
            formerResident.insertAdjacentElement("beforebegin", task);

        } else if (this.tasksContainer.children.length == newPos || this.tasksContainer.children[newPos - 1] == undefined ) { // last task position or way down and other weird cases

            formerResident = this.tasksContainer.children[this.tasksContainer.children.length - 1]
            formerResident.insertAdjacentElement("afterend", task);

        } else { // normal cases

            formerResident = this.tasksContainer.children[newPos - 1]
            formerResident.insertAdjacentElement("beforebegin", task);

        }

        //  Reset transform
        task.style.transform = "translateY(0px)"
        
        // Remove indicator
        this.positionIndicator.style.top = 0
        
    }
    
    onDrag(task) {
        // calculate current pos and show indicator - 88 is task client height + top margin; 12 is half top margin
        const currentPos = Math.round(task.offsetTop / 88 + task.dataset.translateY / 88) 

        this.positionIndicator.style.top = `${currentPos * 88 - 12}px`
    }

}

export default UIController;