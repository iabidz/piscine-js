import { colors } from './fifty-shades-of-cold.data.js'

export function generateClasses() {
    const style = document.createElement("style")
    let css = ""
    for (let i = 0; i < colors.length; i++) {
        css += "." + colors[i] + "{ background: " + colors[i] + " ; }\n"
    }
    style.textContent = css
    document.head.append(style)

}
export function generateColdShades() {
    for (let i = 0; i < colors.length; i++) {
        if (colors[i].includes('aqua') || colors[i].includes('blue') || colors[i].includes('turquoise') || colors[i].includes('green') || colors[i].includes('cyan') || colors[i].includes('navy') || colors[i].includes('purple')) {
            let div = document.createElement('div')
            div.className = colors[i]
            div.textContent=colors[i]
            document.body.append(div)

        }
    }

}
export function choseShade(classs) {
    const divs = [...document.body.querySelectorAll('div')]
    for (let i = 0; i < divs.length; i++) {
        divs[i].className = classs

    }

}