export function getArchitects() {
    const architects = document.body.querySelectorAll("a")
    const nonArchitects = document.body.querySelectorAll("span")
    return [architects, nonArchitects]

}
export function getClassical() {
    const classical = document.body.querySelectorAll("a.classical")
    const nonClassical = document.body.querySelectorAll("a:not(.classical)")
    return [classical, nonClassical]
}
export function getActive() {
    const active = document.body.querySelectorAll('a.classical[data-active="true"]')
    const nonactive = document.body.querySelectorAll('a.classical[data-active="false"]')
    return [active, nonactive]
}
export function getBonannoPisano() {
    const getBonannoPisano = document.body.querySelectorAll('a[data-id="getBonannoPisano"]')
    const active = document.body.querySelectorAll('a.classical[data-active="true"]')
    return []

}