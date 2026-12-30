(() => {
  const root = document.documentElement
  let saved
  try { saved = localStorage.getItem('reading-theme') } catch {}
  root.dataset.theme = saved === 'dark' ? 'dark' : 'light'
  document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelector('body>nav .nav-links')
    const header = document.querySelector('body>nav .brand') || document.querySelector('body>header>a')
    if (!header) return
    if (links && !links.querySelector('[href="/venture"]')) {
      const li = document.createElement('li')
      li.innerHTML = '<a href="/venture">VC</a>'
      links.insertBefore(li, links.children[2] || null)
    }
    if (links) {
      const startup=links.querySelector('a[href="/startupdb"]')
      const about=links.querySelector('a[href="/about"]')
      if (startup && about) links.insertBefore(startup.closest('li'),about.closest('li'))
    }
    const btn = document.createElement('button')
    btn.className = 'reading-mode'
    btn.type = 'button'
    header.after(btn)
    function paint() {
      const light = root.dataset.theme === 'light'
      const ko = root.lang !== 'en'
      btn.textContent = ko ? (light ? '◐  어둡게' : '◑  밝게') : (light ? '◐  Dark' : '◑  Light')
      btn.setAttribute('aria-pressed', String(!light))
      const label = ko ? (light ? '어두운 화면으로 전환' : '밝은 화면으로 전환') : (light ? 'Switch to dark theme' : 'Switch to light theme')
      btn.setAttribute('aria-label', label)
      btn.title = label
      const meta = document.querySelector('[name="theme-color"]')
      if (meta) meta.content = light ? '#ffffff' : '#151617'
    }
    btn.onclick = () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
      try { localStorage.setItem('reading-theme',root.dataset.theme) } catch {}
      paint()
    }
    paint()
  })
})()
