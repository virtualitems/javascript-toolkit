export const tagName = 'tab-home'

const css = ':host { font-family: sans-serif; }'
const stylesheet = new CSSStyleSheet()
stylesheet.replace(css)

const html = '<h1>Home</h1><p>Other tabs are downloaded when you open them for the first time.</p>'
const range = document.createRange()
const fragment = range.createContextualFragment(html)

export default class HomeComponent extends HTMLElement {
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

customElements.define(tagName, HomeComponent)
