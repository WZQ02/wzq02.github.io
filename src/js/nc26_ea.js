function ncea() {
let c = document.createElement("div")
c.id = "black_card"
c.innerHTML = "<img src='./assets/images/nc26/dots.svg'/>"
document.getElementById("xmlpage").appendChild(c)

let dragging = false
let startX = 0
let startY = 0
let startLeft = 0
let angle = 40
let settled = false

const centerCard = () => ({
    left: (innerWidth - c.offsetWidth) / 2,
    top: (innerHeight - c.offsetHeight) / 2
})

const fling = pointerId => {
    if (settled) return
    settled = true
    dragging = false
    if (typeof c.releasePointerCapture === 'function') {
c.releasePointerCapture(pointerId);
    }

    const { left, top } = centerCard()
    const currentLeft = parseFloat(getComputedStyle(c).left)
    const currentTop = parseFloat(getComputedStyle(c).top)
    const spin = angle
    const flingAngle = spin

    c.animate([
{ left: `${currentLeft}px`, top: `${currentTop}px`, transform: `rotate(${spin}deg)` },

{ left: `${left}px`, top: `${top}px`, transform: "rotate(-30deg)" }
    ], {
duration: 680,
easing: "cubic-bezier(.12, .86, .18, 1)",
fill: "forwards"
    }).finished.then(() => {
c.style.left = `${left}px`
c.style.top = `${top}px`
c.style.bottom = "auto"
c.style.transform = "rotate(-30deg)"
setTimeout(openCard, 1000)
    })
}

const returnCard = () => {
    c.animate([
{ left: getComputedStyle(c).left, transform: `rotate(${angle}deg)` },
{ left: `${startLeft}px`, transform: "rotate(40deg)" }
    ], {
duration: 420,
easing: "cubic-bezier(.22, 1, .36, 1)",
fill: "forwards"
    }).finished.then(() => {
c.getAnimations().forEach(animation => animation.cancel())
c.style.left = `${startLeft}px`
c.style.transform = "rotate(40deg)"
angle = 40
    })
}

const resetCard = () => {
    if (settled) return
    c.getAnimations().forEach(animation => animation.cancel())
    dragging = false
    angle = 40
    startLeft = innerWidth - 24
    c.style.left = `${startLeft}px`
    c.style.top = ""
    c.style.bottom = "67px"
    c.style.transform = "rotate(40deg)"
}

const openCard = () => {
    c.classList.add("is-opening")
    const from = {
left: parseFloat(getComputedStyle(c).left),
top: parseFloat(getComputedStyle(c).top),
width: c.offsetWidth,
height: c.offsetHeight
    }
    c.animate([
{ left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`, transform: "rotate(-30deg)" },
{ left: "0px", top: "0px", width: "100vw", height: "100vh", transform: "rotate(0deg)" }
    ], {
duration: 900,
easing: "cubic-bezier(.16, 1, .3, 1)",
fill: "forwards"
    }).finished.then(() => {
c.style.cssText += ";left:0;top:0;width:100vw;height:100vh;border:0;transform:rotate(0deg)"
const frame = document.createElement("iframe")
frame.src = "https://namecard2026.wzq02.top/"
frame.title = "namecard2026"
frame.allow = "fullscreen"
c.appendChild(frame)
requestAnimationFrame(() => c.classList.add("is-open"))
document.getElementById("xp_close").style.filter = "invert(1)"
    })
}

c.addEventListener("pointerdown", e => {
    if (settled) return
    c.getAnimations().forEach(animation => animation.cancel())
    dragging = true
    startX = e.clientX
    startY = e.clientY
    startLeft = parseFloat(getComputedStyle(c).left)
    angle = 40
    c.setPointerCapture(e.pointerId)
})

c.addEventListener("pointermove", e => {
    if (!dragging) return
    const dx = Math.min(0, e.clientX - startX)
    const dy = e.clientY - startY
    angle = Math.max(-30, Math.min(80, 40 + dy * 0.22))
    c.style.left = `${startLeft + dx * 0.18}px`
    c.style.transform = `rotate(${angle}deg)`
    if (e.clientX <= innerWidth / 2) fling(e.pointerId)
})

c.addEventListener("pointerup", () => {
    if (dragging && !settled) returnCard()
    dragging = false
})
c.addEventListener("pointercancel", () => {
    if (dragging && !settled) returnCard()
    dragging = false
})

addEventListener("resize", resetCard)
}