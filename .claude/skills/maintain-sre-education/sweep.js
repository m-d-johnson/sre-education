// Overflow sweep for built decks. Slidev clips content below the footer without warning; this
// finds it. It loads each slide of a built session in an iframe, with every click revealed, and
// measures whether anything ends below the footer's top edge, runs off the right edge, wraps the
// title onto two lines, or uses an icon that didn't render.
//
// How to run it:
//   1. Build:  npm run build:site            (or the module's own `npm run build:site`)
//   2. Serve:  python3 -m http.server -d modules 8774
//   3. Open http://localhost:8774/ in a browser, paste this file into the console (or run it with
//      a browser tool), then:
//        await sweep('on-call', ['session-1', 'session-2'])
//        __sw.problems    // [] means every slide fits
//   Each problem is [session, slide, { gap, side, big, icons, title }]: gap < 6 means content
//   reaches the footer; side < 0 means it runs off the right; big means a two-line title; icons
//   counts icons that didn't render (a wrong i-carbon-* name).
//   A sweep takes about a second per slide: run one or two sessions at a time.
window.sweep = async (mod, sessions) => {
  window.__sw = { done: false, checked: 0, problems: [], total: [] }
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const ifr = document.createElement('iframe')
  ifr.style.cssText = 'position:fixed;left:0;top:0;width:1000px;height:750px;z-index:99;background:#fff'
  document.body.appendChild(ifr)
  const measure = (doc, n) => {
    const page = [...doc.querySelectorAll('.slidev-page')].filter(e => e.offsetParent !== null)
      .find(e => e.className.includes(`slidev-page-${n}`))
    if (!page)
      return { bad: true, why: 'nopage' }
    const footer = [...doc.querySelectorAll('footer.sre-footer')].find(f => f.offsetParent !== null)
    const pr = page.getBoundingClientRect()
    const sc = pr.height / 552
    const limit = footer ? footer.getBoundingClientRect().top : pr.bottom
    let maxB = 0
    let maxR = 0
    page.querySelectorAll('p,li,td,th,span,b,a,h1,h2,h3,div,pre').forEach((e) => {
      if (footer && footer.contains(e))
        return
      if (e.closest('svg') || e.closest('.mark'))
        return
      if (e.tagName === 'DIV' && e.children.length)
        return
      const r = e.getBoundingClientRect()
      if (r.width && r.height) {
        maxB = Math.max(maxB, r.bottom)
        maxR = Math.max(maxR, r.right)
      }
    })
    const h1 = page.querySelector('h1')
    const big = h1 && !page.querySelector('.cover,.end,.section,.statement,.fact') && h1.getBoundingClientRect().height / sc > 50
    const icons = [...page.querySelectorAll('[class*="i-carbon-"]')].filter(i => i.getBoundingClientRect().width < 4).length
    const gap = Math.round((limit - maxB) / sc)
    const side = Math.round((pr.right - maxR) / sc)
    return { bad: gap < 6 || side < 0 || big || icons > 0, gap, side, big, icons, title: h1 ? h1.innerText.slice(0, 40) : '' }
  }
  for (const s of sessions) {
    const base = `/${mod}/site/${s}/`
    ifr.src = `${base}#/2`
    await sleep(2500)
    const footerText = [...ifr.contentDocument.querySelectorAll('footer.sre-footer')].map(f => f.innerText).join(' ')
    const total = Number(footerText.match(/(\d+)\s*\/\s*(\d+)/)?.[2] ?? 18)
    window.__sw.total.push(total)
    for (let n = 1; n <= total; n++) {
      ifr.contentWindow.location.hash = `#/${n}?clicks=99`
      await sleep(600)
      let m = measure(ifr.contentDocument, n)
      if (m.bad) {
        // A slide visited for the first time can measure mid-transition: reload it and measure again.
        ifr.src = `${base}?z=${Math.random()}#/${n}?clicks=99`
        await sleep(2500)
        m = measure(ifr.contentDocument, n)
      }
      window.__sw.checked++
      if (m.bad)
        window.__sw.problems.push([s, n, m])
    }
  }
  ifr.remove()
  window.__sw.done = true
  return window.__sw
}
