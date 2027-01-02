import { type IncomingHttpHeaders, type Server, createServer } from 'http'
import type { AddressInfo } from 'net'

import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'

import { createDesktopMcpFetch } from './desktopFetch'

type Hit = { path: string; headers: IncomingHttpHeaders }

const message = { jsonrpc: '2.0', method: 'notifications/initialized' } as const

async function listen(
  hits: Hit[],
  locationOf: (path: string) => string | undefined,
): Promise<{ server: Server; origin: string }> {
  const server = createServer((request, response) => {
    const path = request.url ?? ''
    hits.push({ path, headers: request.headers })
    request.resume()
    request.on('end', () => {
      const location = locationOf(path)
      // one request per connection, so that closing the server does not wait
      response.setHeader('Connection', 'close')
      if (location) response.writeHead(307, { Location: location }).end()
      else response.writeHead(202).end()
    })
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address() as AddressInfo
  return { server, origin: `http://127.0.0.1:${port}` }
}

// GHSA-6prh-2h8m-c8cw: the client re-sent custom headers, which hold the keys
// of header-authenticated connections, to whatever host a server pointed at.
describe('MCP connections and redirects', () => {
  const hits: Hit[] = []
  const elsewhereHits: Hit[] = []
  let server: Server
  let elsewhere: Server
  let origin: string
  let elsewhereOrigin: string

  beforeAll(async () => {
    const other = await listen(elsewhereHits, () => undefined)
    elsewhere = other.server
    elsewhereOrigin = other.origin
    const own = await listen(hits, (path) => {
      if (path === '/moved') return '/mcp'
      if (path === '/away') return `${elsewhereOrigin}/mcp?next=1`
      return undefined
    })
    server = own.server
    origin = own.origin
  })

  afterAll(async () => {
    for (const each of [server, elsewhere]) {
      await new Promise((resolve) => each.close(resolve))
    }
  })

  beforeEach(() => {
    hits.length = 0
    elsewhereHits.length = 0
  })

  const connect = async (path: string) => {
    const transport = new StreamableHTTPClientTransport(
      new URL(`${origin}${path}`),
      {
        requestInit: { headers: { 'x-api-key': 'kept-here' } },
        fetch: createDesktopMcpFetch(),
      },
    )
    await transport.start()
    return transport
  }

  it('follows a redirect within the same server, with its headers', async () => {
    const transport = await connect('/moved')
    await transport.send(message)

    const answered = hits.find((hit) => hit.path === '/mcp')
    expect(hits[0].path).toBe('/moved')
    expect(answered?.headers['x-api-key']).toBe('kept-here')
    await transport.close()
  })

  it('does not follow a redirect to another server, and says where it pointed', async () => {
    const transport = await connect('/away')

    await expect(transport.send(message)).rejects.toThrow(
      `Redirect to ${elsewhereOrigin}/mcp not followed`,
    )
    expect(elsewhereHits).toEqual([])
    await transport.close()
  })
})
