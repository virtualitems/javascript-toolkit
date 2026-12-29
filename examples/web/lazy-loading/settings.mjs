export const tagName = 'tab-settings'

const css = ':host { font-family: sans-serif; }'
const stylesheet = new CSSStyleSheet()
stylesheet.replace(css)

const html = '<h1>Settings</h1><p>Configure your workspace here.</p>'
const range = document.createRange()
const fragment = range.createContextualFragment(html)

export default class SettingsComponent extends HTMLElement {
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

customElements.define(tagName, SettingsComponent)
