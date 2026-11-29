const PRINT_HOST_ID = 'tod-print-root'

/** 打印时优先用当前预览，否则用已打开的 A4 预览。 */
export function findPrintStack(source, doc = globalThis.document) {
  const scoped = source?.querySelector?.('[data-tod-a4-stack]')
  if (scoped) return scoped
  if (!doc?.querySelector) return null
  return doc.querySelector('[data-taichi-official-doc] [data-tod-a4-stack]')
    || doc.querySelector('[data-tod-a4-stack]')
}

/**
 * 去掉适应宽度的 zoom / transform。保留页面 padding（公文版心边距）。
 * Chromium 会把带缩放的节点栅格化成图片，未缩放的文字才能进 PDF 文本层。
 */
export function preparePrintPage(page) {
  page.removeAttribute?.('data-fit')
  const style = page.style
  style.transform = 'none'
  style.zoom = '1'
  style.width = '210mm'
  style.height = '297mm'
  style.minHeight = '297mm'
  style.maxHeight = '297mm'
  style.margin = '0'
  style.boxShadow = 'none'
  return page
}

function ensureHost(doc) {
  const previous = doc.getElementById(PRINT_HOST_ID)
  previous?.remove()
  const host = doc.createElement('div')
  host.id = PRINT_HOST_ID
  host.setAttribute('data-tod-a4-print', '')
  doc.body.appendChild(host)
  return host
}

/** 把未缩放的 A4 页挂到 body 上，然后直接打开系统打印窗口。 */
export function printA4(source) {
  const doc = globalThis.document
  const win = globalThis.window
  if (!doc?.body || !win?.print) return
  const stack = findPrintStack(source, doc)
  const pages = stack ? [...stack.querySelectorAll('[data-tod-a4-page]')] : []
  const host = pages.length ? ensureHost(doc) : null
  pages.forEach(page => host.appendChild(preparePrintPage(page.cloneNode(true))))
  if (host) doc.documentElement.classList.add('tod-printing')
  const media = win.matchMedia?.('print')
  let closed = false
  const cleanup = () => {
    if (closed) return
    closed = true
    host?.remove()
    doc.documentElement.classList.remove('tod-printing')
    win.removeEventListener('afterprint', cleanup)
    media?.removeEventListener?.('change', onMedia)
  }
  const onMedia = event => {
    if (!event.matches) cleanup()
  }
  win.addEventListener('afterprint', cleanup)
  media?.addEventListener?.('change', onMedia)
  win.print()
}
