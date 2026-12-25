import type { Plugin } from 'vite'

export const mockApi: Plugin = {
  name: 'demo-mock-api',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = req.url?.split('?')[0].replace(/\/$/, '').toLowerCase()

      if (req.method === 'POST' && path === '/api/c') {
        res.setHeader('Content-Type', 'text/plain')
        res.write('hello, ')
        req.pipe(res)
        return
      }

      const success = req.method === 'GET' && path === '/api/a'
      const failure = req.method === 'POST' && path === '/api/b'
      if (!success && !failure) return next()

      res.setHeader('Content-Type', 'application/json')
      const data = { name: 'vben' }
      if (success) {
        res.end(JSON.stringify({ result: 1, data }))
        return
      }

      // 保持 HTTP 200，让 Axios 拦截器根据 result 处理业务失败。
      const error_msg = '/api/b 网络错误，请稍微再试'
      const timer = setTimeout(() => {
        res.end(JSON.stringify({ result: 0, error_msg, data }))
      }, 2000)
      res.once('close', () => clearTimeout(timer))
    })
  },
}
