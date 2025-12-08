export function build(x) {
  let count = 1

  let int = setInterval(() => {
    if (count === x) {
      clearInterval(int)
    }
    let ttt = document.createElement("div")
    ttt.id = "brick-" + count
    document.body.appendChild(ttt)
    if (count % 3 === 2) {
      ttt.setAttribute('data-foundation', 'true')
    }

    count++

  }, 100)
}
export function repair(...IDs) {
  for (let i = 0; i < IDs.length; i++) {
    const brick = document.getElementById(IDs[i])
    console.log(brick.foundation);

    if (brick.hasAttribute('foundation')) {
      brick.dataset.repaired = 'in progress'

    } else {
      brick.dataset.repaired = 'true'

    }

  }

}
export function destroy() {
  const bricks = document.body.querySelectorAll("*");

  bricks[bricks.length - 1].remove();

}