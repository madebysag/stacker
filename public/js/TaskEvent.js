class TaskEvent {
    constructor(UIClass, tasksContainer) {
        this.tasksContainer = tasksContainer
        this.ui = UIClass
        // this.dragBtn = null

        this.currentTask = null


        // to not lose "this" context - Binded methods
        this.bindedHandlePointerMove = this.handlePointerMove.bind(this)
        this.bindedHandlePointerUp = this.handlePointerUp.bind(this)
        this.bindedHandlePointerDown = this.handlePointerDown.bind(this)
        this.bindedHandleClick = this.handleClick.bind(this)


        // Add Event to task container
        this.tasksContainer.addEventListener("pointerdown", this.bindedHandlePointerDown);

        this.tasksContainer.addEventListener("pointerup", this.bindedHandlePointerUp);
        
    }
    
    /**
     * Drag Events
     * 
     * onmousedown
     *      - Element enlarge andopacity reduce
     *      - Move up and down i.e y axis only
     * 
     * onDragOver
     *      - Target Element glow up
     * 
     * onDragLeave
     *      - Target Element glow down i.e return to normal state
     * 
     * onDragEnd
     *      - Element return to normal state
     *      - Element assume the position of drop target
     * 
    */


    /**
     * Add Events to task.
     */
    add(task) {

        task.addEventListener("click", this.bindedHandleClick)

        const title = task.querySelector(".task_title") 
        title.addEventListener("focus", this.handleFocus)


    }

    /**
     * Remove Events attached to task.
     * Must be called before removing from the DOM
     */
    remove(task) {

        task.removeEventListener("click", this.bindedHandleClick)

        const title = task.querySelector(".task_title") 
        title.removeEventListener("focus", this.handleFocus)

        
    }
    
    handleClick(e) {        
    
        //If Delete button is click
        if(e.target.classList.contains("delete_btn")) {                
            // Remove Events - neccesary to prevent memory leaks
            this.remove(e.currentTarget)

            // Remove from dom
            this.ui.removeTask(e.currentTarget)
        }

        //If Check button is click
        if(e.target.classList.contains("check_btn")) {                
            e.currentTarget.classList.remove("open")
        }

        //If Cancel button is click
        if(e.target.classList.contains("cancel_btn")) {                
            e.currentTarget.classList.remove("open")
        }
    }

    handleFocus(e) {
        const task = e.currentTarget.parentElement.parentElement
        task.classList.add("open")
    }

    handlePointerDown(e) {

        // The grab button has to be click for dragging to be activated
        if (e.target.classList.contains("grab")) {

            // Close all open task
            [...this.tasksContainer.children].forEach(task => {
                task.classList.remove("open")
            });

            this.currentTask = e.target.parentElement.parentElement

            this.currentTask.classList.add("dragging")
            
            this.tasksContainer.addEventListener("pointermove", this.bindedHandlePointerMove)

            // UI Changes
            this.ui.startDrag()
        }

    }
    
    handlePointerUp(e) {
        
        if (this.currentTask && this.currentTask.classList.contains("dragging")){
            
            this.currentTask.classList.remove("dragging")

            // UI Changes
            this.ui.endDrag(this.currentTask)
             
        }
        
        this.tasksContainer.removeEventListener("pointermove", this.bindedHandlePointerMove)
    }
    
    handlePointerMove(e) {    
                
        const translateY = e.pageY - this.currentTask.offsetTop - (this.currentTask.clientHeight / 2)
        this.currentTask.style.transform = `translateY(${translateY}px)`
        this.currentTask.dataset.translateY = translateY

        // UI Changes
        this.ui.onDrag(this.currentTask)

    }
}

export default TaskEvent;