class TaskEvent {
    constructor(UIClass, tasksContainer) {
        this.tasksContainer = tasksContainer
        this.ui = UIClass
        this.dragBtn = null

        // Binded methods
        this.bindedHandlePointerMove = this.handlePointerMove.bind(this)
        this.bindedHandlePointerUp = this.handlePointerUp.bind(this)
        this.bindedHandlePointerDown = this.handlePointerDown.bind(this)
        
    }

    add(task) {
        
        task.addEventListener("click", this.handleClick.bind(this))

        const title = task.querySelector(".task_title") 
        title.addEventListener("focus", e => {
            task.classList.add("open")
        })

        // Drag Events
            /**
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

        this.dragBtn = task.querySelector(".grab") 

        // const bindedHandlePointerDown = this.handlePointerDown.bind(this);

        this.tasksContainer.addEventListener("pointerdown", this.bindedHandlePointerDown);

        this.tasksContainer.addEventListener("pointerup", this.bindedHandlePointerUp);

    }
    
    handleClick(e) {        
        console.log(e)
        console.log("Y pos", e.y)
        console.log("Page Y pos", e.pageY)
        console.log("client Y pos", e.clientY)
        //If Delete button is click
        if(e.target.classList.contains("delete_btn")) {                
            e.currentTarget.remove()

            this.ui.checkEmptyState()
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

    handlePointerDown(e) {

        const task = e.target.parentElement.parentElement

        task.classList.add("dragging")
        
        this.tasksContainer.addEventListener("pointermove", this.bindedHandlePointerMove)
        
    }
    
    handlePointerUp(e) {
        const task = e.target.parentElement.parentElement
    
        task.classList.remove("dragging")

        this.tasksContainer.removeEventListener("pointermove", this.bindedHandlePointerMove)
        
    }
    
    handlePointerMove(e) {    
        
        if (e.target.classList.contains("grab")) {
            const task = e.target.parentElement.parentElement
            task.style.transform = `translateY(${e.pageY - task.offsetTop - (e.target.clientHeight / 2)}px)`
            
            console.dir(task)
        }
            
        
    }
}

export default TaskEvent;