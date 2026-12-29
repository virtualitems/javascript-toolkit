export const tagName = 'tab-projects'

const css = ':host { font-family: sans-serif; }'
const stylesheet = new CSSStyleSheet()
stylesheet.replace(css)

const html = '<h1>Projects</h1><p>Organize your projects here.</p>'
const range = document.createRange()
const fragment = range.createContextualFragment(html)

export default class ProjectsComponent extends HTMLElement {
    constructor() {
        super()

        // render root
        const root = this.attachShadow({ mode: 'open' })

        // stylesheets
        root.adoptedStyleSheets.push(stylesheet)

        // children
        root.replaceChildren(fragment.cloneNode(true))
    }
}

customElements.define(tagName, ProjectsComponent)
