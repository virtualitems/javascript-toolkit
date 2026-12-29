import './home.mjs'

const loaders = {
    projects: () => import('./projects.mjs'),
    settings: () => import('./settings.mjs')
}

/**
 * Marks a button as the current one.
 *
 * @param {HTMLButtonElement} button
 */
function markCurrent(button) {
    const previous = document.querySelector('nav [aria-current]')

    if (previous !== null) {
        previous.removeAttribute('aria-current')
    }

    button.setAttribute('aria-current', 'page')
}

/**
 * Shows the panel controlled by a button and marks that button as the current one.
 *
 * @param {HTMLButtonElement} button
 * @throws {TypeError} If the controlled panel does not exist.
 */
function show(button) {
    const panel = document.getElementById(button.getAttribute('aria-controls'))

    for (const sibling of panel.parentElement.children) {
        sibling.hidden = sibling !== panel
    }

    markCurrent(button)
}

/**
 * Shows the tab of an already loaded component.
 *
 * @param {MouseEvent} event
 * @throws {TypeError} If the controlled panel does not exist.
 */
function showTab(event) {
    show(event.currentTarget)
}

/**
 * Downloads the component of a tab on its first click and shows it, unless another tab was clicked meanwhile.
 * The button is marked as current right away, which records the pending selection.
 *
 * @param {MouseEvent} event
 * @returns {Promise<void>}
 * @throws {TypeError} If the tab has no loader, its module cannot be downloaded or its panel does not exist.
 * @throws {DOMException} If the component cannot be registered.
 */
async function loadTab(event) {
    const button = event.currentTarget
    const page = button.getAttribute('aria-controls')

    markCurrent(button)

    await loaders[page]()

    button.removeEventListener('click', loadTab)
    button.addEventListener('click', showTab)

    if (button.hasAttribute('aria-current') === true) {
        show(button)
    }
}

document.getElementById('home-button').addEventListener('click', showTab)

document.getElementById('projects-button').addEventListener('click', loadTab)

document.getElementById('settings-button').addEventListener('click', loadTab)
