// 测试里的 Cordis 替身：依赖齐了才调用 inject 回调，effect 立刻执行并记下注销函数。
export function openPluginHost({ services = {}, warnings = [] } = {}) {
  const effects = []
  const logger = {
    warn(...args) { warnings.push(args.map(part => String(part)).join(' ')) },
    info() {}
  }
  function effect(factory, label) {
    const dispose = factory()
    effects.push({ label, dispose: typeof dispose === 'function' ? dispose : () => {} })
  }
  const ctx = {
    logger,
    get(name) { return services[name] },
    inject(deps, callback) {
      if (deps.some(name => services[name] == null)) return
      callback({
        logger,
        get: name => services[name],
        webServer: services.webServer,
        skills: services.skills,
        tools: services.tools,
        effect
      })
    },
    effect
  }
  return {
    ctx,
    effects,
    warnings,
    disable() {
      for (const item of effects.splice(0).reverse()) item.dispose()
    },
    disableLabel(label) {
      const index = effects.findIndex(item => item.label === label)
      if (index < 0) throw new Error(`missing effect ${label}`)
      effects.splice(index, 1)[0].dispose()
    }
  }
}

export async function callRoute(route, { method = 'GET', url, body } = {}) {
  const payload = body === undefined ? null : Buffer.from(JSON.stringify(body))
  const req = {
    method,
    url: url || route.path,
    headers: payload ? { 'content-length': String(payload.length) } : {},
    async *[Symbol.asyncIterator]() {
      if (payload) yield payload
    }
  }
  const chunks = []
  const res = {
    status: 0,
    headersSent: false,
    writableEnded: false,
    writeHead(status, headers) {
      this.status = status
      this.headers = headers
      this.headersSent = true
    },
    end(data) {
      if (data) chunks.push(Buffer.isBuffer(data) ? data : Buffer.from(data))
      this.writableEnded = true
    }
  }
  await route.handler(req, res)
  const text = Buffer.concat(chunks).toString('utf8')
  return {
    status: res.status,
    headersSent: res.headersSent,
    json: () => JSON.parse(text)
  }
}
