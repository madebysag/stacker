import UIController from "./UIController.js";


// Grab Elements
const emptyStateElement = document.querySelector("body > section.empty")
const positionIndicator = document.querySelector("body > form > div.indicator")
const tasksContainer = document.querySelector("body > form > main")
const footerBtn = document.querySelector("footer > button")

const taskTemplate = document.querySelector("#taskTemplate")


// Inits
const ui = new UIController(
    emptyStateElement,
    positionIndicator,
    tasksContainer,
    footerBtn,
    taskTemplate
)

