const theme = document.querySelector('#theme')
function setDark(on) {
  document.documentElement.classList.toggle('dark', on)
  theme.setAttribute('aria-pressed', on)
}
try { setDark(localStorage.getItem('theme') === 'dark') } catch {}
theme.onclick = () => {
  setDark(!document.documentElement.classList.contains('dark'))
  try { localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light') } catch {}
}
const nav = document.querySelector('#nav')
const menu = document.querySelector('#menu')
function expand(on) {
  nav.classList.toggle('open', on)
  menu.setAttribute('aria-expanded', on)
}
menu.onclick = () => expand(!nav.classList.contains('open'))
document.addEventListener('click', e => {if (!menu.contains(e.target)) expand(false)})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {expand(false);menu.focus()}
})
const links = [...nav.querySelectorAll('a')]
const sections = links.map(a => document.querySelector(a.hash))
function update() {
  let active = sections.findLastIndex(s => s && s.getBoundingClientRect().top <= 140)
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) active = links.length-1
  links.forEach((a,i) => a.classList.toggle('current', i===active))
}
window.addEventListener('scroll', update, {passive:true})
window.addEventListener('resize', update)
update()
