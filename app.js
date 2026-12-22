const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
function toggleMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.textContent = open ? '×' : '☰'
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'))
nav.onclick = () => toggleMenu(false)
document.querySelectorAll('.close').forEach(button => {
  button.onclick = () => button.closest('dialog').close()
})

const order = document.querySelector('#order')
const form = order.querySelector('form')
const ready = order.querySelector('div')
const title = order.querySelector('h3')
document.querySelectorAll('[data-order]').forEach(button => {
  button.onclick = () => {
    title.textContent = button.textContent.replace('↗','').trim()
    ready.hidden = true
    form.hidden = false
    order.showModal()
  }
})
form.onsubmit = event => {
  event.preventDefault()
  const phone = form.querySelector('input').value
  const body = title.textContent + '\nТелефон: ' + phone + '\n' + form.querySelector('textarea').value
  ready.querySelector('a').href = 'mailto:vorotapro1@mail.ru?subject=' + encodeURIComponent(title.textContent) + '&body=' + encodeURIComponent(body)
  ready.hidden = false
  form.hidden = true
}

const viewer = document.querySelector('#viewer')
const photos = document.querySelectorAll('.gallery img')
let current = 0
function showPhoto(index) {
  current = (index + photos.length) % photos.length
  const image = viewer.querySelector('img')
  image.src = photos[current].src
  image.alt = photos[current].alt
}
photos.forEach((photo,index) => {
  photo.parentElement.onclick = () => {
    showPhoto(index)
    viewer.showModal()
  }
})
document.querySelector('#next').onclick = () => showPhoto(current + 1)
document.querySelector('#prev').onclick = () => showPhoto(current - 1)

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const titleObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < 0.25) continue
      const title = entry.target
      title.classList.add('heading-enter')
      titleObserver.unobserve(title)
    }
  }, { threshold: 0.25 })

  document.querySelectorAll('h2').forEach(title => titleObserver.observe(title))
}
