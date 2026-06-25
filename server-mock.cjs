const http = require('http')

const port = 4000

let contactInfo = {
  status: 'success',
  data: {
    contactInfo: {
      email: '',
      phone: '',
      address: '',
      businessDays: 'Mon–Fri',
      businessHours: '9:00 AM – 6:00 PM',
      facebook: '',
      instagram: '',
      twitter: '',
      linkedin: '',
      youtube: '',
      whatsapp: '',
      googleBusiness: '',
      secondaryPhone: ''
    }
  }
}

const home = { status: 'success', data: { message: 'ok' } }

const server = http.createServer((req, res) => {
  const { method, url } = req

  if (url.startsWith('/api/contact')) {
    if (method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(contactInfo))
      return
    }

    if (method === 'PATCH' || method === 'POST') {
      let body = ''
      req.on('data', (chunk) => (body += chunk))
      req.on('end', () => {
        try {
          const json = body ? JSON.parse(body) : {}
          contactInfo.data.contactInfo = { ...contactInfo.data.contactInfo, ...json }
          res.writeHead(200, { 'Content-Type': 'application/json' })
          res.end(
            JSON.stringify({ status: 'success', message: 'saved', data: { contactInfo: contactInfo.data.contactInfo } })
          )
        } catch (e) {
          res.writeHead(400, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ status: 'error', message: 'invalid json' }))
        }
      })
      return
    }

    res.writeHead(405)
    res.end()
    return
  }

  if (url.startsWith('/api/home')) {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(home))
    return
  }

  res.writeHead(404)
  res.end()
})

server.listen(port, () => console.log(`Mock API server listening on http://localhost:${port}`))
