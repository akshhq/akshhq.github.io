// Studio interactions extend the navigation, filters and brief builder in shared.js.
;(() => {
  const header = document.querySelector('#site-header')
  const toggle = header.querySelector('#nav-toggle')
  const scrim = header.querySelector('.menu-scrim')
  const menu = header.querySelector('#nav-links')
  const syncScrim = () => {
    scrim.hidden = !menu.classList.contains('open')
  }
  new MutationObserver(syncScrim).observe(menu, { attributes: true, attributeFilter: ['class'] })
  function closeMenu() {
    if (menu.classList.contains('open')) toggle.click()
  }
  scrim.addEventListener('click', closeMenu)
  header.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu))
  header.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu()
  })

  const showcase = document.querySelector('.showcase')
  const tray = showcase.querySelector('.screens')
  const screens = [...tray.querySelectorAll('.screen')]
  const featured = showcase.querySelector('#featured-link')
  let current = 0
  function rotate(step) {
    const n = screens.length
    current = (current + step + n) % n
    screens.forEach((screen, i) => {
      const position = (i - current + n) % n
      screen.dataset.position =
        position === 0 ? 'center' : position === 1 ? 'right' : position === n - 1 ? 'left' : ''
      screen.tabIndex = position === 0 ? 0 : -1
      screen.toggleAttribute('inert', position > 1 && position < n - 1)
    })
    const active = screens[current]
    featured.href = active.hash
    featured.firstChild.textContent = active.querySelector('img').alt + ' '
    if (screens.includes(document.activeElement)) active.focus({ preventScroll: true })
  }
  rotate(0)

  function enableArrows(container, change) {
    container.querySelectorAll('[data-step]').forEach((button) => {
      button.addEventListener('click', () => change(Number(button.dataset.step)))
    })
    container.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      event.preventDefault()
      change(event.key === 'ArrowRight' ? 1 : -1)
    })
  }
  enableArrows(showcase, rotate)

  let start = null
  let swiped = false
  tray.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary) return
    start = event.clientX
    swiped = false
  })
  tray.addEventListener('pointercancel', () => {
    start = null
  })
  tray.addEventListener('pointerup', (event) => {
    if (start === null || !event.isPrimary) return
    const delta = event.clientX - start
    start = null
    if (Math.abs(delta) < 38) return
    swiped = true
    rotate(delta < 0 ? 1 : -1)
  })
  tray.addEventListener('click', (event) => {
    if (swiped && event.detail) {
      event.preventDefault()
      swiped = false
      return
    }
    const screen = event.target.closest('.screen')
    if (!screen || screen === screens[current]) return
    event.preventDefault()
    rotate(screens.indexOf(screen) - current)
  })

  // A service or shared URL must still reach its case study after filtering.
  function revealTarget(hash) {
    const card = document.getElementById(hash.slice(1))
    if (card?.matches('.proj-card.hidden')) {
      document.querySelector('.chip[data-filter="all"]').click()
      card.scrollIntoView()
    }
  }
  window.addEventListener('hashchange', () => revealTarget(location.hash))
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return
    const link = event.target.closest('a[href^="#"]')
    if (link) revealTarget(link.hash)
  })

  const dialog = document.querySelector('#preview')
  const image = dialog.querySelector('img')
  const heading = dialog.querySelector('#preview-heading')
  let selected = ''
  let detail = false
  function showImage() {
    image.src = './artwork/work/' + selected + (detail ? '-detail' : '') + '.jpg'
    image.alt = heading.textContent + (detail ? ' detail' : ' homepage')
    dialog.querySelector('#preview-count').textContent = detail ? '02 / 02' : '01 / 02'
  }
  document.querySelectorAll('.project-media').forEach((button) => {
    button.addEventListener('click', () => {
      const project = button.closest('article')
      heading.textContent = project.querySelector('h3').textContent.trim()
      selected = project.id
      detail = false
      showImage()
      dialog.showModal()
    })
  })
  enableArrows(dialog, () => {
    detail = !detail
    showImage()
  })
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })

  const type = document.querySelector('#brief-type')
  const notes = document.querySelector('#brief-notes')
  const feature = document.querySelector('#brief-features')
  const featureLabel = document.querySelector('#brief-features-label')
  const status = document.querySelector('#brief-status')
  const clearStatus = () => { status.textContent = '' }
  const context = {
    'E-commerce Solutions': ['Products and selling requirements', 'Catalogue size, checkout, inventory or fulfilment'],
    'Business Automation & Software': ['Workflow or system requirements', 'Current manual process, tools, user roles and integrations'],
    'Product catalogue website': ['Catalogue requirements', 'Product count, categories, filters and enquiry needs'],
    'Business website': ['Website requirements', 'Pages, services, enquiries and existing brand assets'],
    'Website refresh & optimization': ['Improvements needed', 'Current problems, speed, navigation, content or search'],
    'Custom software & API integration': ['Software requirements', 'User roles, data, reports, APIs and existing platforms'],
    'Hosting & maintenance': ['Hosting and support requirements', 'Current provider, site stack and maintenance needs'],
    'Technical consulting': ['Technical questions', 'Architecture decisions, constraints or blockers'],
    'Other project': ['Additional requirements', 'Tell us what else you need']
  }
  function refreshBrief() {
    const [label, placeholder] = context[type.value] ?? context['Other project']
    featureLabel.textContent = label
    feature.placeholder = placeholder
    clearStatus()
  }
  document.querySelectorAll('[data-brief]').forEach((link) => {
    link.addEventListener('click', () => {
      type.value = link.dataset.brief
      if (!type.value) type.value = 'Other project'
      refreshBrief()
    })
  })
  type.addEventListener('change', refreshBrief)
  document.querySelector('.brief-form').addEventListener('input', event => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) event.target.setCustomValidity('')
    clearStatus()
  })
  refreshBrief()
})()
