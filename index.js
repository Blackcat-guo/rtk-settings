/**
 * Host half of the RTK settings bundle.
 *
 * The page itself is rendered by client.js. This half owns the one thing the
 * browser cannot do: touch the machine. It exposes three small routes through
 * the host web server, all behind the composition's connection trust fence:
 *
 *   GET  /rtk-plugin/state     - which rtk is installed right now
 *   GET  /rtk-plugin/releases  - the release tags offered by the page
 *   POST /rtk-plugin/install   - install one pinned tag, or the latest release
 *
 * Nothing here reaches outside rtk-ai/rtk: the version is validated against a
 * tag shape, and the install shell line is fixed apart from that tag.
 */

import { execFile } from 'node:child_process'

const name = 'rtk-settings'
const inject = ['webServer']

const STATE_PATH = '/rtk-plugin/state'
const RELEASES_PATH = '/rtk-plugin/releases'
const INSTALL_PATH = '/rtk-plugin/install'
const GAIN_PATH = '/rtk-plugin/gain'

const REPO = 'rtk-ai/rtk'
const INSTALL_SCRIPT = `https://raw.githubusercontent.com/${REPO}/refs/heads/master/install.sh`
const RELEASES_API = `https://api.github.com/repos/${REPO}/releases?per_page=100`
/** The picker wants roughly a screenful of stable tags, not every dev build. */
const STABLE_TARGET = 12
const RELEASES_MAX_PAGES = 3

/** Only a release tag shape is accepted; anything else is a hostile body. */
const TAG_PATTERN = /^(v\d+\.\d+\.\d+|dev-\d+\.\d+\.\d+-rc\.\d+)$/
const MAX_BODY_BYTES = 8 * 1024
const RELEASES_TTL_MS = 5 * 60 * 1000
const INSTALL_TIMEOUT_MS = 5 * 60 * 1000
const PROBE_TIMEOUT_MS = 8 * 1000

/** Release tags expire so a page left open overnight still offers the truth. */
let releasesCache = { at: 0, tags: [] }

function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(payload))
}

function sendMethodNotAllowed(res, allow) {
  res.statusCode = 405
  res.setHeader('allow', allow)
  res.end()
}

/** Collect a bounded request body as text; null once it passes the ceiling. */
async function readBoundedBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.byteLength
    if (size > MAX_BODY_BYTES) {
      req.resume()
      return null
    }
    chunks.push(chunk)
  }
  return Buffer.concat(chunks, size).toString('utf8')
}

/** Run one bounded shell line; never throws, always reports exit + output. */
function run(command, timeout) {
  return new Promise((resolve) => {
    execFile(
      '/bin/sh',
      ['-c', command],
      {
        timeout,
        maxBuffer: 4 * 1024 * 1024,
        env: { ...process.env, PATH: `${process.env.PATH ?? ''}:/usr/local/bin:/root/.local/bin` },
      },
      (error, stdout, stderr) => {
        resolve({
          code: error && typeof error.code === 'number' ? error.code : error ? 1 : 0,
          stdout: String(stdout ?? ''),
          stderr: String(stderr ?? ''),
        })
      },
    )
  })
}

/** The version string of the rtk on PATH, or null when nothing answers. */
async function installedVersion() {
  const result = await run('command -v rtk >/dev/null 2>&1 && rtk --version', PROBE_TIMEOUT_MS)
  const match = /rtk\s+(\d+\.\d+\.\d+[^\s]*)/.exec(result.stdout)
  if (result.code !== 0 || match === null) return null
  return match[1]
}

/** Where the installed binary lives, for the page's "installed at" line. */
async function installedPath() {
  const result = await run('command -v rtk', PROBE_TIMEOUT_MS)
  const line = result.stdout.trim().split('\n')[0]
  return result.code === 0 && line.length > 0 ? line : null
}

async function fetchReleasesPage(page) {
  const url = `${RELEASES_API}&page=${page}`
  const response = await fetch(url, {
    headers: { accept: 'application/vnd.github+json', 'user-agent': 'dsh-rtk-settings' },
    signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`github releases responded ${response.status}`)
  const list = await response.json()
  return Array.isArray(list) ? list : []
}

async function fetchReleases() {
  const now = Date.now()
  if (releasesCache.tags.length > 0 && now - releasesCache.at < RELEASES_TTL_MS) return releasesCache.tags
  // Recent pages are dominated by dev pre-releases, so walk until enough stable tags show up.
  const tags = []
  for (let page = 1; page <= RELEASES_MAX_PAGES; page += 1) {
    const list = await fetchReleasesPage(page)
    for (const entry of list) {
      if (typeof entry?.tag_name !== 'string') continue
      if (!TAG_PATTERN.test(entry.tag_name)) continue
      if (entry.prerelease === true) continue
      if (tags.some((known) => known.tag === entry.tag_name)) continue
      tags.push({
        tag: entry.tag_name,
        date: typeof entry.published_at === 'string' ? entry.published_at.slice(0, 10) : '',
        prerelease: false,
      })
    }
    if (tags.length >= STABLE_TARGET || list.length < 100) break
  }
  releasesCache = { at: now, tags }
  return tags
}

/** Install one tag through the project's own installer, pinned by RTK_VERSION. */
async function installVersion(tag) {
  const pinned = tag === 'latest' ? '' : `export RTK_VERSION='${tag}'; `
  const command =
    `${pinned}curl -fsSL '${INSTALL_SCRIPT}' | sh && ` +
    'for bin in "$HOME/.local/bin/rtk" /usr/local/bin/rtk; do [ -x "$bin" ] && break; done; ' +
    'path=$(command -v rtk || true); ' +
    'if [ -n "$path" ] && [ "$path" != /usr/local/bin/rtk ]; then ln -sf "$path" /usr/local/bin/rtk; fi; ' +
    'hash -r 2>/dev/null || true; rtk --version'
  const result = await run(command, INSTALL_TIMEOUT_MS)
  const version = await installedVersion()
  const output = `${result.stdout}\n${result.stderr}`.trim()
  return {
    ok: result.code === 0 && version !== null,
    version,
    code: result.code,
    output: output.length > 4000 ? `${output.slice(-4000)}` : output,
  }
}

/**
 * Read RTK's own savings ledger (`rtk gain --all --format json`).
 * Never throws: a missing binary or unparseable output is reported as `ok: false`.
 */
async function readGain() {
  const result = await run('rtk gain --all --format json', PROBE_TIMEOUT_MS)
  const text = result.stdout.trim()
  if (result.code !== 0 || text.length === 0) {
    return {
      ok: false,
      summary: null,
      daily: [],
      message: (result.stderr || result.stdout).trim().slice(0, 400) || 'rtk gain returned no data',
    }
  }
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    return { ok: false, summary: null, daily: [], message: 'rtk gain did not return JSON' }
  }
  const summary = parsed?.summary
  if (summary === null || typeof summary !== 'object') {
    return { ok: false, summary: null, daily: [], message: 'rtk gain returned no summary' }
  }
  const number = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : null)
  // Keep the ledger small: the page only charts the most recent days.
  const daily = Array.isArray(parsed?.daily)
    ? parsed.daily
        .filter((entry) => typeof entry?.date === 'string')
        .map((entry) => ({ date: entry.date.slice(0, 10), saved: number(entry.saved_tokens) ?? number(entry.saved) ?? 0 }))
        .slice(-14)
    : []
  return {
    ok: true,
    summary: {
      totalCommands: number(summary.total_commands),
      totalInput: number(summary.total_input),
      totalOutput: number(summary.total_output),
      totalSaved: number(summary.total_saved),
      savingsPct: number(summary.avg_savings_pct),
      totalTimeMs: number(summary.total_time_ms),
      avgTimeMs: number(summary.avg_time_ms),
    },
    daily,
    message: null,
  }
}

/**
 * Register the RTK routes on the host web server.
 * @param ctx - Host Context carrying the composition's `webServer`.
 */
export function apply(ctx) {
  /** Answer an untrusted request; true when the trust fence rejected it. */
  const rejected = (req, res) => {
    const connection = ctx.get('connection')
    if (connection === undefined) return false
    const status = connection.requestRejection(req)
    if (status === undefined) {
      return false
    }
    res.statusCode = status
    res.end()
    return true
  }

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: STATE_PATH,
        handler: async (req, res) => {
          if (rejected(req, res)) return
          if (req.method !== 'GET') return sendMethodNotAllowed(res, 'GET')
          const [version, path] = await Promise.all([installedVersion(), installedPath()])
          sendJson(res, 200, { version, path })
        },
      }),
    `rtk-settings: GET ${STATE_PATH}`,
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: RELEASES_PATH,
        handler: async (req, res) => {
          if (rejected(req, res)) return
          if (req.method !== 'GET') return sendMethodNotAllowed(res, 'GET')
          try {
            const tags = await fetchReleases()
            sendJson(res, 200, { tags, latest: tags.find((entry) => !entry.prerelease)?.tag ?? null })
          } catch (error) {
            sendJson(res, 502, {
              tags: [],
              latest: null,
              message: error instanceof Error ? error.message : String(error),
            })
          }
        },
      }),
    `rtk-settings: GET ${RELEASES_PATH}`,
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: INSTALL_PATH,
        handler: async (req, res) => {
          if (rejected(req, res)) return
          if (req.method !== 'POST') return sendMethodNotAllowed(res, 'POST')
          const text = await readBoundedBody(req)
          if (text === null) {
            sendJson(res, 413, { ok: false, message: 'request body too large' })
            return
          }
          let body
          try {
            body = JSON.parse(text)
          } catch {
            sendJson(res, 400, { ok: false, message: 'body must be JSON' })
            return
          }
          const version = typeof body?.version === 'string' ? body.version : ''
          if (version !== 'latest' && !TAG_PATTERN.test(version)) {
            sendJson(res, 400, { ok: false, message: `unsupported version ${JSON.stringify(version)}` })
            return
          }
          try {
            const result = await installVersion(version)
            sendJson(res, result.ok ? 200 : 500, result)
          } catch (error) {
            sendJson(res, 500, { ok: false, message: error instanceof Error ? error.message : String(error) })
          }
        },
      }),
    `rtk-settings: POST ${INSTALL_PATH}`,
  )
  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: GAIN_PATH,
        handler: async (req, res) => {
          if (rejected(req, res)) return
          if (req.method !== 'GET') return sendMethodNotAllowed(res, 'GET')
          try {
            sendJson(res, 200, await readGain())
          } catch (error) {
            sendJson(res, 500, {
              ok: false,
              summary: null,
              daily: [],
              message: error instanceof Error ? error.message : String(error),
            })
          }
        },
      }),
    `rtk-settings: GET ${GAIN_PATH}`,
  )
}

export { inject, name }