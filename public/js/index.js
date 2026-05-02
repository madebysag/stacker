import UIController from "./UIController.js";


// Grab Elements
const emptyStateElement = document.querySelector("body > section.empty")
const tasksContainer = document.querySelector("body > form > main")
const footerBtn = document.querySelector("footer > button")

// Inits
const ui = new UIController(emptyStateElement, tasksContainer, footerBtn)

