export function fill(text, values) {
  return String(text ?? '').replace(/\{(\w+)\}/g, (_, key) => String(values?.[key] ?? ''))
}

export function primitives() {
  return require('@deepseek-ai/dsh-client-ui-primitives')
}

function boldMark(React, struck) {
  return [
    React.createElement('path', { key: 'top', d: 'M4.25 3.25h4.1a2.35 2.35 0 0 1 0 4.7H4.25z' }),
    React.createElement('path', { key: 'bottom', d: 'M4.25 7.95h4.7a2.45 2.45 0 0 1 0 4.9h-4.7z' }),
    struck ? React.createElement('path', { key: 'strike', d: 'M3 13L13 3' }) : null
  ]
}

function boldSvg(React, size, struck) {
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
  }, boldMark(React, struck))
}

/** 加粗：线框 “B”。 */
export function BoldGlyph({ size = 16 }) {
  return boldSvg(require('react'), size, false)
}

/** 取消加粗：线框 “B” 加斜线。 */
export function UnboldGlyph({ size = 16 }) {
  return boldSvg(require('react'), size, true)
}

/** 撤销 / 重做：左向或右向回转箭头。 */
export function HistoryGlyph({ kind = 'undo', size = 16 }) {
  const React = require('react')
  const redo = kind === 'redo'
  const arrow = redo ? 'M10.4 3.4L13.1 6.1L10.4 8.8' : 'M5.6 3.4L2.9 6.1L5.6 8.8'
  const arc = redo ? 'M12.7 6.1H7.6A3.2 3.2 0 0 0 7.6 12.5H9.8' : 'M3.3 6.1H8.4A3.2 3.2 0 0 1 8.4 12.5H6.2'
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
  },
    React.createElement('path', { d: arrow }),
    React.createElement('path', { d: arc }))
}

/** 缩放用 +/- 线框图标（与设计系统描边风格一致）。 */
export function ZoomGlyph({ kind = 'plus', size = 16 }) {
  const React = require('react')
  const path = kind === 'minus' ? 'M3.5 8h9' : 'M3.5 8h9M8 3.5v9'
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    'aria-hidden': true
  }, React.createElement('path', { d: path }))
}

/** 打印：线框打印机图标。 */
export function PrintGlyph({ size = 16 }) {
  const React = require('react')
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
  },
    React.createElement('path', { d: 'M4.5 5.5V2.75h7V5.5' }),
    React.createElement('path', { d: 'M4.5 11.5H3.25A1.25 1.25 0 0 1 2 10.25V7.25A1.25 1.25 0 0 1 3.25 6h9.5A1.25 1.25 0 0 1 14 7.25v3A1.25 1.25 0 0 1 12.75 11.5H11.5' }),
    React.createElement('path', { d: 'M4.5 9.5h7v3.75h-7z' }))
}

/** 带 Tooltip 的方形图标按钮，供缩放等工具条复用。 */
export function IconToolButton({ Button, label, icon, onClick, variant = 'ghost', disabled, pressed, className }) {
  const React = require('react')
  const { Tooltip } = primitives()
  return React.createElement('span', { className: className ? `tod-icon-btn ${className}` : 'tod-icon-btn' },
    React.createElement(Tooltip, { label, side: 'bottom' },
      React.createElement(Button, {
        type: 'button',
        variant,
        size: 'sm',
        'aria-label': label,
        'aria-pressed': pressed == null ? undefined : (pressed ? 'true' : 'false'),
        icon,
        disabled,
        onClick
      })))
}

function dropdownChoices(options) {
  return (options || []).map(item => {
    if (item && typeof item === 'object') {
      return { id: String(item.value), value: item.value, label: String(item.label) }
    }
    return { id: String(item), value: item, label: String(item) }
  })
}

/** 用设计系统 Menu 实现的下拉选择，替代原生 select。 */
export function DropdownSelect({ id, label, value, options, onChange, className, disabled = false }) {
  const React = require('react')
  const { Button, Menu, IconChevronDownOutlineRegular } = primitives()
  const [open, setOpen] = React.useState(false)
  const choices = dropdownChoices(options)
  const current = choices.find(item => item.id === String(value))
  const close = () => setOpen(false)
  return React.createElement(Menu, {
    open: disabled ? false : open,
    onClose: close,
    selectedId: current?.id,
    items: choices.map(item => ({ id: item.id, label: item.label })),
    autoFocus: true,
    align: 'start',
    side: 'bottom',
    portal: true,
    minWidthFromAnchor: true,
    dense: true,
    compact: true,
    className: className ? `tod-dropdown ${className}` : 'tod-dropdown',
    onSelect: nextId => {
      const picked = choices.find(item => item.id === nextId)
      close()
      if (picked && picked.id !== String(value)) onChange(picked.value)
    },
    anchor: React.createElement(Button, {
      id,
      type: 'button',
      variant: 'outline',
      size: 'sm',
      className: 'tod-dropdown-trigger',
      'aria-label': label,
      'aria-expanded': open ? 'true' : 'false',
      'aria-haspopup': 'menu',
      disabled,
      onClick: () => { if (!disabled) setOpen(prev => !prev) },
      onKeyDown: event => {
        if (disabled) return
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault()
          setOpen(true)
        }
      }
    },
      React.createElement('span', { className: 'tod-dropdown-value' }, current?.label ?? String(value ?? '')),
      React.createElement(IconChevronDownOutlineRegular, { size: 12 }))
  })
}

/** 读取当前预览页缩放（适应宽度时用 CSS zoom，否则用状态值）。 */
export function readPreviewZoom(host, fit, zoom) {
  if (!fit) return zoom || 1
  const page = host?.querySelector?.('[data-tod-a4-page]')
  const value = page ? parseFloat(getComputedStyle(page).zoom) : NaN
  return Number.isFinite(value) && value > 0 ? value : 1
}

/** 与 Markdown 优化页一致的放大 / 缩小 / 适应宽度工具条。 */
export function ZoomToolbar({ Button, t, fit, zoom, onFit, onNudge }) {
  const React = require('react')
  return React.createElement('div', {
    className: 'tod-page-actions tod-zoom-group',
    role: 'group',
    'aria-label': t('zoomGroup')
  },
    React.createElement(IconToolButton, {
      Button,
      label: t('zoomOut'),
      icon: React.createElement(ZoomGlyph, { kind: 'minus', size: 16 }),
      onClick: () => onNudge(-0.1)
    }),
    React.createElement(Button, {
      type: 'button',
      variant: 'ghost',
      size: 'sm',
      className: 'tod-zoom-fit',
      'aria-label': t('fitWidth'),
      onClick: onFit
    }, fit ? t('fit') : `${Math.round((zoom || 1) * 100)}%`),
    React.createElement(IconToolButton, {
      Button,
      label: t('zoomIn'),
      icon: React.createElement(ZoomGlyph, { kind: 'plus', size: 16 }),
      onClick: () => onNudge(0.1)
    }))
}

export function PageShell({ title, actions, toolbar, children, fill: fillPage }) {
  const React = require('react')
  return React.createElement('article', { className: fillPage ? 'tod-page tod-page-fill' : 'tod-page' },
    React.createElement('header', { className: 'tod-page-head' },
      React.createElement('div', { className: 'tod-page-titles' },
        React.createElement('h1', null, title)),
      actions ? React.createElement('div', { className: 'tod-page-actions' }, actions) : null),
    toolbar ? React.createElement('div', { className: 'tod-toolbar' }, toolbar) : null,
    React.createElement('div', { className: 'tod-page-body' }, children))
}

export function EmptyState({ title, hint, action }) {
  const React = require('react')
  return React.createElement('div', { className: 'tod-empty', role: 'status' },
    title ? React.createElement('strong', null, title) : null,
    hint ? React.createElement('span', null, hint) : null,
    action || null)
}

export function LoadingState({ text }) {
  const React = require('react')
  return React.createElement('div', { className: 'tod-loading', role: 'status', 'aria-live': 'polite' }, text)
}

export function Field({ label, children }) {
  const React = require('react')
  return React.createElement('div', { className: 'tod-field' },
    label ? React.createElement('span', null, label) : null,
    children)
}

export function OverflowMenu({ label, items, icon, variant = 'outline' }) {
  const React = require('react')
  const { Button, Menu } = primitives()
  const [open, setOpen] = React.useState(false)
  const enabled = items.filter(item => item && !item.hidden)
  if (enabled.length === 0) return null
  return React.createElement(Menu, {
    open,
    align: 'end',
    side: 'bottom',
    portal: true,
    items: enabled.map(item => ({
      id: item.id,
      label: item.label,
      danger: item.danger,
      disabled: item.disabled
    })),
    onSelect: id => {
      setOpen(false)
      enabled.find(item => item.id === id)?.onSelect?.()
    },
    onClose: () => setOpen(false),
    anchor: React.createElement(Button, {
      type: 'button',
      variant,
      size: 'sm',
      icon: icon || undefined,
      'aria-label': label,
      'aria-haspopup': 'menu',
      'aria-expanded': open ? 'true' : 'false',
      onClick: () => setOpen(value => !value)
    }, icon ? null : label)
  })
}

export function Filters({ id, label, value, options, onChange }) {
  const React = require('react')
  const ui = primitives()
  if (typeof ui.SegmentedControl === 'function') {
    return React.createElement('div', { className: 'tod-filters' },
      React.createElement(ui.SegmentedControl, { id, label, value, options, onChange }))
  }
  return React.createElement('div', { className: 'tod-filters', role: 'group', 'aria-label': label },
    options.map(option => React.createElement(ui.Button, {
      key: option.value,
      type: 'button',
      size: 'sm',
      variant: value === option.value ? 'primary' : 'outline',
      onClick: () => onChange(option.value)
    }, option.label)))
}

export function AppModal({ open, onClose, title, description, closeLabel, footer, wide, children }) {
  const React = require('react')
  if (!open) return null
  const { Modal } = primitives()
  return React.createElement(Modal, {
    open: true,
    onClose,
    title,
    description,
    closeLabel,
    footer,
    className: wide ? 'tod-modal-wide' : 'tod-modal'
  }, React.createElement('div', { className: 'tod-modal-body' }, children))
}

export function modalActions(children) {
  const React = require('react')
  return React.createElement('div', { className: 'tod-modal-actions' }, children)
}
