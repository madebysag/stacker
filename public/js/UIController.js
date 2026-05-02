class UIController {
    constructor(emptyStateElement, tasksContainer, footerBtn) {
        this.emptyStateElement = emptyStateElement
        this.tasksContainer = tasksContainer
        this.footerBtn = footerBtn

        // check if no tasks
        this.showEmptyState(this.tasksContainer)
    }

    showEmptyState(tasksContainer) {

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
}

export default UIController;