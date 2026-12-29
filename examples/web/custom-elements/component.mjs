import { Subject } from './subjects.mjs'

const css = ':host{font-size:2em;user-select:none;cursor:pointer;'
const stylesheet = new CSSStyleSheet()
stylesheet.replace(css)

const html = '<span id="span">0</span>'
const range = document.createRange()
const fragment = range.createContextualFragment(html)

export default class WebComponent extends HTMLElement {
    constructor() {
        super()

        // render root
        const root = this.attachShadow({ mode: 'open' })

        // stylesheets
        root.adoptedStyleSheets.push(stylesheet)

        // children
        root.replaceChildren(fragment.cloneNode(true))

        // state
        this.subject = new Subject(0)

        // abort controller
        this.abortController = new AbortController()

        // event handlers
        this.clickHandler = new ClickHandler(this)
        this.subjectUpdateHandler = new SubjectUpdateHandler(this)

        // refs
        this.span = root.getElementById('span')

        // guards
        if (this.span === null) {
            throw new Error('element with id span not found')
        }
    }

    connectedCallback() {
        const options = { signal: this.abortController.signal }

        this.addEventListener('click', this.clickHandler, options)
        this.subject.addEventListener('change', this.subjectUpdateHandler, options)
    }

    disconnectedCallback() {
        this.abortController.abort()
    }
}

/**
 * @implements {EventListenerObject}
 */
class ClickHandler {
    /**
     * @param {WebComponent} host
     */
    constructor(host) {
        this.host = host
    }

    handleEvent() {
        this.host.subject.update(increment)
    }
}

/**
 * @implements {EventListenerObject}
 */
class SubjectUpdateHandler {
    /**
     * @param {WebComponent} host
     */
    constructor(host) {
        this.host = host
    }

    /**
     * @param {CustomEvent<number>} event
     */
    handleEvent(event) {
        this.host.span.textContent = event.detail
    }
}

/**
 * @param {number} prev
 * @returns {number}
 */
function increment(prev) {
    return prev += 1
}
