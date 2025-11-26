const sourceObject = {
  num: 42,
  bool: true,
  str: 'some text',
  log: console.log,
}



export function get(x){
    return sourceObject[x]
}
export function set(a,b){
    sourceObject.string[a]=b
    return b
}