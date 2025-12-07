function getArchitects() {
    const architects = document.getElementsByTagName("a")
    const nonArchitects = document.getElementsByTagName("span")
    return [architects,nonArchitects]

}