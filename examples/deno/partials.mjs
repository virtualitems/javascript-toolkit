// replace
export const replaceScript =
    '<script>{const n=document.currentScript;if((n instanceof HTMLScriptElement)===false){throw new Error("Expected a script element.")}const t=n.previousElementSibling;n.remove();if((t instanceof HTMLTemplateElement)===false){throw new Error("Expected a template element.")}const r=t.getAttribute("data-for");if(r===null){throw new Error("Expected a data-for attribute.")}const e=document.getElementById(r);t.remove();if(e===null){throw new Error(`Element with id "${r}" not found.`)}if((e instanceof HTMLTemplateElement)===true||(e instanceof HTMLScriptElement)===true){throw new Error(`Invalid id "${r}".`)}const o=Array.from(t.content.childNodes);e.replaceChildren(t.content),e.dispatchEvent(new CustomEvent("partials:replace",{bubbles:true,detail:{target:e,nodes:o}}))}</script>'

// append
export const appendScript =
    '<script>{const r=document.currentScript;if((r instanceof HTMLScriptElement)===false){throw new Error("Expected a script element.")}const t=r.previousElementSibling;r.remove();if((t instanceof HTMLTemplateElement)===false){throw new Error("Expected a template element.")}const n=t.getAttribute("data-for");if(n===null){throw new Error("Expected a data-for attribute.")}const e=document.getElementById(n);t.remove();if(e===null){throw new Error(`Target "${n}" not found.`)}if((e instanceof HTMLTemplateElement)===true||(e instanceof HTMLScriptElement)===true){throw new Error(`Invalid target "${n}".`)}const o=Array.from(t.content.childNodes);e.append(t.content),e.dispatchEvent(new CustomEvent("partials:append",{bubbles:true,detail:{target:e,nodes:o}}))}</script>'

// prepend
export const prependScript =
    '<script>{const n=document.currentScript;if((n instanceof HTMLScriptElement)===false){throw new Error("Expected a script element.")}const t=n.previousElementSibling;n.remove();if((t instanceof HTMLTemplateElement)===false){throw new Error("Expected a template element.")}const r=t.getAttribute("data-for");if(r===null){throw new Error("Expected a data-for attribute.")}const e=document.getElementById(r);t.remove();if(e===null){throw new Error(`Target "${r}" not found.`)}if((e instanceof HTMLTemplateElement)===true||(e instanceof HTMLScriptElement)===true){throw new Error(`Invalid target "${r}".`)}const o=Array.from(t.content.childNodes);e.prepend(t.content),e.dispatchEvent(new CustomEvent("partials:prepend",{bubbles:true,detail:{target:e,nodes:o}}))}</script>'

/**
 * @param {string} target
 * @param {string} content
 * @returns {string}
 */
export function template(target, content) {
    return `<template data-for="${target}">${content}</template>`
}

/**
 * @param {string} target
 * @param {string} content
 * @returns {string}
 */
export function replace(target, content) {
    return template(target, content) + replaceScript
}

/**
 * @param {string} target
 * @param {string} content
 * @returns {string}
 */
export function append(target, content) {
    return template(target, content) + appendScript
}

/**
 * @param {string} target
 * @param {string} content
 * @returns {string}
 */
export function prepend(target, content) {
    return template(target, content) + prependScript
}
