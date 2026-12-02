window.__ModuleLoader__.load({
  id: '@local/rtk-settings',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const SITE = 'https://www.rtk-ai.app/zh/'
    const DOCS = 'https://www.rtk-ai.app/docs/getting-started/configuration/'
    const GITHUB = 'https://github.com/rtk-ai/rtk'
    const INSTALL = 'curl -fsSL https://raw.githubusercontent.com/rtk-ai/rtk/refs/heads/master/install.sh | sh'
    const INIT = 'rtk init -g'
    const CONFIG_PATH = '~/.config/rtk/config.toml'

    const TEXT = {
      zh: {
        sectionLabel: 'RTK',
        title: 'RTK',
        tagline: 'Rust Token Killer · 让 AI 编程少烧 token',
        intro:
          'RTK 是一个单二进制的命令行代理，插在 AI 编程工具和模型之间，压缩发出去的上下文与收回的输出，官方称可省下 60–90% 的 token 消耗。不改变原有工作流，也不需要额外服务。',
        stat1: '官方宣称节省',
        stat1v: '60–90%',
        stat1c: 'token 消耗',
        stat2: '兼容工具',
        stat2v: '18+',
        stat2c: 'Claude Code、Cursor 等',
        stat3: '依赖',
        stat3v: '0',
        stat3c: '单个 Rust 二进制',
        installTitle: '安装',
        installHint: '装好后运行下面的初始化命令，把 RTK 接到你正在用的 AI 工具上。',
        installCmd: '安装',
        initCmd: '初始化',
        brewCmd: 'Cargo 安装（已装 Rust）',
        configTitle: '配置',
        configIntro: '配置文件是 TOML，位于：',
        configNote: '文件不存在时，运行一次 rtk init -g 会生成默认配置；改完后重新打开对应工具即可生效。',
        keysTitle: '常用键',
        keyTracking: 'tracking.enabled — 是否记录 token 节省统计',
        keyEmoji: 'display.emoji — 输出里是否显示 emoji',
        keyColors: 'display.colors — 是否保留彩色输出',
        keyTelemetry: 'telemetry.enabled — 是否上报匿名使用数据',
        keyAwareness: 'awareness.level — 上下文压缩强度（default / high / full）',
        usageTitle: '查看效果',
        usageGain: '看累计省下多少',
        usageVersion: '检查版本',
        usageHelp: '查看全部命令',
        linksTitle: '链接',
        linkSite: '官网',
        linkDocs: '配置文档',
        linkGithub: 'GitHub',
        versionTitle: '版本与更新',
        versionHint: '选一个版本直接装到本机，或者用「更新到最新」跟随最新正式版。安装由本机 DSH 宿主执行，不需要打开终端。',
        currentLabel: '当前版本',
        notInstalled: '未检测到',
        latestLabel: '最新正式版',
        versionSelect: '安装版本',
        installSelected: '安装所选版本',
        updateLatest: '更新到最新',
        working: '正在下载并安装…',
        detect: '重新检测',
        done: '安装完成',
        failed: '安装失败',
        outputTitle: '安装输出',
        hostUnavailable: '当前环境没有宿主路由，安装请用上面的终端命令。',
        offline: '读不到本机状态',
        prerelease: '预发',
        runTitle: '运行情况',
        runHint: '下面这些数字由本机 RTK 自己记录（rtk gain）。只有经 RTK 代理执行的命令才会被计入。',
        runTotal: '累计节省',
        runCommands: '压缩命令',
        runRate: '平均节省率',
        runTime: '累计耗时',
        runEmpty: '还没有统计数据：先执行上面的初始化命令，用一段时间后再回来看。',
        runUnavailable: '读不到运行统计（RTK 可能尚未安装或尚未初始化）',
        runRefresh: '刷新',
        runLive: '实时更新',
        runDaily: '最近每日节省',
        copy: '复制',
        copied: '已复制',
        copyFailed: '复制失败',
        footnote:
          '版本与更新由本机 DSH 宿主执行，装好后刷新本页即可看到新版本号；初始化、改配置和其它命令请在终端执行，命令都在上面。',
      },
      en: {
        sectionLabel: 'RTK',
        title: 'RTK',
        tagline: 'Rust Token Killer — spend fewer tokens on AI coding',
        intro:
          'RTK is a single-binary CLI proxy that sits between your AI coding tools and the model, compacting the context it sends and the output it returns. The project claims 60–90% fewer tokens used, with no change to your workflow and no extra service.',
        stat1: 'Claimed savings',
        stat1v: '60–90%',
        stat1c: 'of tokens',
        stat2: 'Works with',
        stat2v: '18+',
        stat2c: 'AI coding tools',
        stat3: 'Dependencies',
        stat3v: '0',
        stat3c: 'one Rust binary',
        installTitle: 'Install',
        installHint: 'Then run the init command below to hook RTK into the AI tool you use.',
        installCmd: 'Install',
        initCmd: 'Initialize',
        brewCmd: 'Install with Cargo (Rust installed)',
        configTitle: 'Configuration',
        configIntro: 'The config file is TOML and lives at:',
        configNote: 'If it does not exist yet, run rtk init -g once to write the defaults; reopen your tool after editing.',
        keysTitle: 'Common keys',
        keyTracking: 'tracking.enabled — record token-savings statistics',
        keyEmoji: 'display.emoji — show emoji in output',
        keyColors: 'display.colors — keep colored output',
        keyTelemetry: 'telemetry.enabled — send anonymous usage data',
        keyAwareness: 'awareness.level — context compaction (default / high / full)',
        usageTitle: 'Check results',
        usageGain: 'Total tokens saved',
        usageVersion: 'Version',
        usageHelp: 'All commands',
        linksTitle: 'Links',
        linkSite: 'Website',
        linkDocs: 'Configuration docs',
        linkGithub: 'GitHub',
        versionTitle: 'Version & updates',
        versionHint: 'Install a version straight onto this machine, or follow the latest stable release with Update. The local DSH host runs the installer, so no terminal is needed.',
        currentLabel: 'Installed',
        notInstalled: 'not detected',
        latestLabel: 'Latest stable',
        versionSelect: 'Version to install',
        installSelected: 'Install selected',
        updateLatest: 'Update to latest',
        working: 'Downloading and installing…',
        detect: 'Check again',
        done: 'Installed',
        failed: 'Install failed',
        outputTitle: 'Installer output',
        hostUnavailable: 'This environment exposes no host routes; use the terminal command above.',
        offline: 'cannot read local state',
        prerelease: 'pre',
        runTitle: 'Running status',
        runHint: 'These numbers come from RTK’s own ledger on this machine (rtk gain). Only commands that went through the RTK proxy are counted.',
        runTotal: 'Tokens saved',
        runCommands: 'Commands compacted',
        runRate: 'Average savings',
        runTime: 'Time spent',
        runEmpty: 'No statistics yet — run the init command above, then come back after a while.',
        runUnavailable: 'Cannot read the ledger (RTK may be missing or not initialized)',
        runRefresh: 'Refresh',
        runLive: 'Live',
        runDaily: 'Savings per day',
        copy: 'Copy',
        copied: 'Copied',
        copyFailed: 'Copy failed',
        footnote:
          'Version installs and updates run on the local DSH host; reload this page afterwards to see the new version. Initialization, config edits and the other commands are run in a terminal — all of them are listed above.',
      },
    }

    const TOKEN = {
      label: 'var(--dsw-alias-label-primary, currentColor)',
      label2: 'var(--dsw-alias-label-secondary, currentColor)',
      label3: 'var(--dsw-alias-label-tertiary, currentColor)',
      bg1: 'var(--dsw-alias-bg-layer-1, transparent)',
      bg2: 'var(--dsw-alias-bg-layer-2, transparent)',
      border: 'var(--dsw-alias-border-l2, rgba(127,127,127,.28))',
      brand: 'var(--dsw-alias-brand-primary, #4d6bfe)',
      link: 'var(--dsw-alias-link, #4d6bfe)',
      radius: 'var(--dsw-radius-lg, 12px)',
      radiusSm: 'var(--dsw-radius-md, 8px)',
      font: 'var(--dsw-font-family, system-ui, -apple-system, sans-serif)',
    }

    /** Copy text, preferring the async clipboard API and falling back to execCommand. */
    function copyText(text) {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          return navigator.clipboard.writeText(text)
        }
      } catch {
        /* fall through to the legacy path */
      }
      return new Promise((resolve, reject) => {
        const area = document.createElement('textarea')
        area.value = text
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.top = '-1000px'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        try {
          const ok = document.execCommand('copy')
          ok ? resolve() : reject(new Error('copy command was rejected'))
        } catch (error) {
          reject(error)
        } finally {
          area.remove()
        }
      })
    }

    /** A command line with a copy button. */
    function Command({ text, lang }) {
      const dict = TEXT[lang] || TEXT.en
      const [state, setState] = React.useState('idle')
      const label = state === 'done' ? dict.copied : state === 'failed' ? dict.copyFailed : dict.copy
      const copy = () => {
        copyText(text).then(
          () => {
            setState('done')
            setTimeout(() => setState('idle'), 1600)
          },
          () => {
            setState('failed')
            setTimeout(() => setState('idle'), 2400)
          },
        )
      }
      return h(
        'div',
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            margin: '6px 0',
            padding: '8px 10px',
            border: `1px solid ${TOKEN.border}`,
            borderRadius: TOKEN.radiusSm,
            background: TOKEN.bg2,
          },
        },
        h(
          'code',
          {
            style: {
              flex: '1 1 auto',
              minWidth: 0,
              overflowX: 'auto',
              whiteSpace: 'pre',
              fontFamily: 'var(--dsw-font-markdown-code-font-family, ui-monospace, SFMono-Regular, Menlo, monospace)',
              fontSize: 12.5,
              lineHeight: 1.55,
              color: TOKEN.label,
            },
          },
          text,
        ),
        h(
          'button',
          {
            type: 'button',
            onClick: copy,
            title: text,
            style: {
              flex: '0 0 auto',
              appearance: 'none',
              cursor: 'pointer',
              padding: '4px 10px',
              fontSize: 12,
              fontFamily: TOKEN.font,
              color: state === 'failed' ? 'var(--dsw-alias-label-error, #d14343)' : TOKEN.label2,
              background: TOKEN.bg1,
              border: `1px solid ${TOKEN.border}`,
              borderRadius: 999,
            },
          },
          label,
        ),
      )
    }

    /** A labelled block of one or more commands. */
    function CommandBlock({ label, commands, lang }) {
      return h(
        'div',
        { style: { margin: '10px 0 14px' } },
        h('div', { style: { fontSize: 12, color: TOKEN.label3, marginBottom: 2 } }, label),
        commands.map((command, index) => h(Command, { key: index, text: command, lang })),
      )
    }

    /** One metric card. */
    function Stat({ label, value, caption }) {
      return h(
        'div',
        {
          style: {
            flex: '1 1 150px',
            minWidth: 140,
            padding: '12px 14px',
            border: `1px solid ${TOKEN.border}`,
            borderRadius: TOKEN.radius,
            background: TOKEN.bg1,
          },
        },
        h('div', { style: { fontSize: 11.5, letterSpacing: '.04em', color: TOKEN.label3 } }, label),
        h('div', { style: { fontSize: 22, fontWeight: 600, lineHeight: 1.3, color: TOKEN.label } }, value),
        h('div', { style: { fontSize: 11.5, color: TOKEN.label3 } }, caption),
      )
    }

    /** Section heading shared by every block. */
    function Heading({ children }) {
      return h(
        'h3',
        {
          style: {
            margin: '22px 0 6px',
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '.02em',
            color: TOKEN.label,
          },
        },
        children,
      )
    }

    /** Plain body copy. */
    function Body({ children, dim = false }) {
      return h(
        'p',
        {
          style: {
            margin: '4px 0',
            fontSize: 13,
            lineHeight: 1.65,
            color: dim ? TOKEN.label3 : TOKEN.label2,
          },
        },
        children,
      )
    }

    /** A bullet row for the config-key list. */
    function KeyRow({ children }) {
      return h(
        'div',
        {
          style: {
            display: 'flex',
            gap: 8,
            alignItems: 'baseline',
            padding: '5px 0',
            fontSize: 12.5,
            lineHeight: 1.6,
            color: TOKEN.label2,
          },
        },
        h('span', { style: { color: TOKEN.label3 } }, '·'),
        h('span', { style: { flex: '1 1 auto', minWidth: 0 } }, children),
      )
    }

    /** An outbound link rendered as a pill. */
    function LinkPill({ href, children }) {
      return h(
        'a',
        {
          href,
          target: '_blank',
          rel: 'noreferrer noopener',
          style: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            fontSize: 12.5,
            textDecoration: 'none',
            color: TOKEN.link,
            border: `1px solid ${TOKEN.border}`,
            borderRadius: 999,
            background: TOKEN.bg1,
          },
        },
        children,
      )
    }

    /** Bolt mark used next to the page title. */
    function Mark() {
      return h(
        'svg',
        {
          viewBox: '0 0 24 24',
          width: 20,
          height: 20,
          'aria-hidden': true,
          style: { flex: '0 0 auto', color: TOKEN.brand },
        },
        h('path', {
          d: 'M13 2 4.6 13.3h5L10.4 22l8.9-11.8h-5.1L13 2z',
          fill: 'currentColor',
        }),
      )
    }

    /** The settings section the host mounts. */
    /** One host route as JSON: resolves `{ ok, status, body }` and never throws. */
    function hostJson(path, init) {
      const options = Object.assign({ credentials: 'same-origin', headers: { accept: 'application/json' } }, init || {})
      return fetch(path, options)
        .then((response) =>
          response
            .json()
            .catch(() => ({}))
            .then((body) => ({ ok: response.ok, status: response.status, body })),
        )
    }

    /** Pill used for the installed / latest markers. */
    function Pill({ text, tone }) {
      return h(
        'span',
        {
          style: {
            fontSize: 11.5,
            lineHeight: 1,
            padding: '5px 8px',
            borderRadius: 999,
            border: `1px solid ${tone === 'good' ? 'rgba(52,168,108,.55)' : TOKEN.border}`,
            color: tone === 'good' ? 'rgba(52,168,108,.95)' : TOKEN.label2,
            background: tone === 'good' ? 'rgba(52,168,108,.10)' : 'transparent',
          },
        },
        text,
      )
    }

    /**
     * Version picker plus install / update buttons.
     *
     * The host half does the download and the install; this card only talks to
     * the three `/rtk-plugin/*` routes and renders what came back.
     */
    function VersionCard({ dict }) {
      const [state, setState] = React.useState({ ready: false, version: null, path: null, offline: false })
      const [offers, setOffers] = React.useState([])
      const [latest, setLatest] = React.useState(null)
      const [selected, setSelected] = React.useState('latest')
      const [busy, setBusy] = React.useState(false)
      const [result, setResult] = React.useState(null)
      const [error, setError] = React.useState(null)

      const refresh = () => {
        hostJson('/rtk-plugin/state')
          .then(({ ok, body }) => {
            if (!ok || body === null || typeof body !== 'object') throw new Error('state')
            setState({
              ready: true,
              version: typeof body.version === 'string' ? body.version : null,
              path: typeof body.path === 'string' ? body.path : null,
              offline: false,
            })
          })
          .catch(() => setState({ ready: true, version: null, path: null, offline: true }))
      }

      React.useEffect(() => {
        refresh()
        hostJson('/rtk-plugin/releases')
          .then(({ ok, body }) => {
            if (!ok || body === null || typeof body !== 'object') return
            setOffers(Array.isArray(body.tags) ? body.tags : [])
            setLatest(typeof body.latest === 'string' ? body.latest : null)
          })
          .catch(() => {})
      }, [])

      const install = (version) => {
        if (busy) return
        setBusy(true)
        setError(null)
        setResult(null)
        hostJson('/rtk-plugin/install', {
          method: 'POST',
          headers: { 'content-type': 'application/json', accept: 'application/json' },
          body: JSON.stringify({ version }),
        })
          .then(({ ok, body }) => {
            setBusy(false)
            if (ok && body !== null && body.ok === true) {
              setResult(body)
              refresh()
              return
            }
            setError((body && typeof body.message === 'string' && body.message) || dict.failed)
            if (body && typeof body.output === 'string' && body.output.length > 0) setResult(body)
          })
          .catch(() => {
            setBusy(false)
            setError(dict.hostUnavailable)
          })
      }

      const buttonStyle = (primary) => ({
        appearance: 'none',
        border: `1px solid ${primary ? TOKEN.brand : TOKEN.border}`,
        background: primary ? TOKEN.brand : 'transparent',
        color: primary ? '#fff' : TOKEN.label,
        borderRadius: TOKEN.radiusSm,
        padding: '7px 12px',
        fontSize: 12.5,
        fontFamily: TOKEN.font,
        cursor: busy ? 'default' : 'pointer',
        opacity: busy ? 0.6 : 1,
      })

      const selectStyle = {
        appearance: 'none',
        border: `1px solid ${TOKEN.border}`,
        background: TOKEN.bg1,
        color: TOKEN.label,
        borderRadius: TOKEN.radiusSm,
        padding: '7px 10px',
        fontSize: 12.5,
        fontFamily: TOKEN.font,
        minWidth: 152,
      }

      const options = offers.map((entry) =>
        h(
          'option',
          { key: entry.tag, value: entry.tag },
          `${entry.tag}${entry.prerelease ? ` · ${dict.prerelease}` : ''}${entry.date ? ` · ${entry.date}` : ''}`,
        ),
      )
      if (latest !== null && !offers.some((entry) => entry.tag === latest)) {
        options.unshift(h('option', { key: latest, value: latest }, `${latest} · ${dict.latestLabel}`))
      }

      const status = error !== null ? error : busy ? dict.working : result !== null && result.ok === true ? `${dict.done} · ${result.version}` : null

      return h(
        'div',
        {
          style: {
            marginTop: 18,
            padding: 16,
            border: `1px solid ${TOKEN.border}`,
            borderRadius: TOKEN.radius,
            background: TOKEN.bg1,
          },
        },
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
          h('div', { style: { fontSize: 14, fontWeight: 600, color: TOKEN.label, marginRight: 2 } }, dict.versionTitle),
          h(Pill, { text: state.ready && state.version ? `${dict.currentLabel} ${state.version}` : dict.notInstalled, tone: state.ready && state.version ? 'good' : null }),
          latest !== null ? h(Pill, { text: `${dict.latestLabel} ${latest}` }) : null,
          h(
            'button',
            {
              type: 'button',
              onClick: refresh,
              style: { appearance: 'none', border: 'none', background: 'transparent', color: TOKEN.link, fontSize: 12, cursor: 'pointer', padding: '4px 2px' },
            },
            dict.detect,
          ),
        ),
        h('div', { style: { fontSize: 12.5, color: TOKEN.label2, marginTop: 8, lineHeight: 1.65 } }, dict.versionHint),
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 12 } },
          offers.length > 0
            ? h(
                'label',
                { style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: TOKEN.label2 } },
                dict.versionSelect,
                h(
                  'select',
                  {
                    value: selected,
                    onChange: (event) => setSelected(event.target.value),
                    style: selectStyle,
                  },
                  h('option', { value: 'latest' }, `${dict.updateLatest}${latest !== null ? ` · ${latest}` : ''}`),
                  options,
                ),
              )
            : null,
          h(
            'button',
            { type: 'button', disabled: busy || offers.length === 0, onClick: () => install(selected), style: buttonStyle(true) },
            busy && selected !== 'latest' ? dict.working : dict.installSelected,
          ),
          h(
            'button',
            { type: 'button', disabled: busy, onClick: () => install('latest'), style: buttonStyle(false) },
            busy ? dict.working : dict.updateLatest,
          ),
        ),
        status !== null
          ? h(
              'div',
              {
                style: {
                  marginTop: 10,
                  fontSize: 12.5,
                  lineHeight: 1.6,
                  color: error !== null ? '#d9534f' : busy ? TOKEN.label2 : 'rgba(52,168,108,.95)',
                  wordBreak: 'break-word',
                },
              },
              status,
            )
          : null,
        result !== null && typeof result.output === 'string' && result.output.length > 0
          ? h(
              'div',
              { style: { marginTop: 10 } },
              h('div', { style: { fontSize: 11.5, color: TOKEN.label3, marginBottom: 4 } }, dict.outputTitle),
              h(
                'pre',
                {
                  style: {
                    margin: 0,
                    padding: 10,
                    maxHeight: 200,
                    overflow: 'auto',
                    background: TOKEN.bg2,
                    border: `1px solid ${TOKEN.border}`,
                    borderRadius: TOKEN.radiusSm,
                    color: TOKEN.label2,
                    fontSize: 11.5,
                    lineHeight: 1.55,
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    whiteSpace: 'pre-wrap',
                  },
                },
                result.output,
              ),
            )
          : null,
      )
    }

    /** 12.3k / 1.2M style, so a six-digit token count still fits a phone screen. */
    function formatCount(value) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return '—'
      const abs = Math.abs(value)
      if (abs >= 1e9) return `${(value / 1e9).toFixed(2)}B`
      if (abs >= 1e6) return `${(value / 1e6).toFixed(2)}M`
      if (abs >= 1e4) return `${(value / 1e3).toFixed(1)}k`
      return String(Math.round(value))
    }

    /** Percentages stay one decimal so a 79.5% average is not rounded to 80%. */
    function formatPercent(value) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return '—'
      if (value >= 100 || value === 0) return String(Math.round(value))
      if (value >= 10) return value.toFixed(1).replace(/\.0$/, '')
      return value.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')
    }

    function formatDuration(ms) {
      if (typeof ms !== 'number' || !Number.isFinite(ms) || ms <= 0) return '—'
      const seconds = Math.round(ms / 1000)
      if (seconds < 60) return `${seconds}s`
      const minutes = Math.floor(seconds / 60)
      if (minutes < 60) return `${minutes}m ${seconds % 60}s`
      const hours = Math.floor(minutes / 60)
      if (hours < 24) return `${hours}h ${minutes % 60}m`
      return `${Math.floor(hours / 24)}d ${hours % 24}h`
    }

    /** Cumulative token savings, read from RTK's own ledger through the DSH host. */
    function RunningStatus({ dict }) {
      const [gain, setGain] = React.useState({ ready: false, ok: false, summary: null, daily: [], message: null })

      const refresh = () => {
        hostJson('/rtk-plugin/gain')
          .then(({ ok, body }) => {
            if (!ok || body === null || typeof body !== 'object') throw new Error('gain')
            setGain({
              ready: true,
              ok: body.ok === true,
              summary: body.summary && typeof body.summary === 'object' ? body.summary : null,
              daily: Array.isArray(body.daily) ? body.daily : [],
              message: typeof body.message === 'string' ? body.message : null,
            })
          })
          .catch(() => setGain({ ready: true, ok: false, summary: null, daily: [], message: dict.runUnavailable }))
      }

      React.useEffect(() => {
        refresh()
        const timer = setInterval(refresh, 4000)
        const onVisible = () => {
          if (typeof document !== 'undefined' && document.visibilityState === 'visible') refresh()
        }
        if (typeof document !== 'undefined' && document.addEventListener) {
          document.addEventListener('visibilitychange', onVisible)
        }
        return () => {
          clearInterval(timer)
          if (typeof document !== 'undefined' && document.removeEventListener) {
            document.removeEventListener('visibilitychange', onVisible)
          }
        }
      }, [])

      const summary = gain.summary
      const saved = summary !== null && typeof summary.totalSaved === 'number' ? summary.totalSaved : null
      const hasData = saved !== null && saved > 0
      const daily = gain.daily.filter((entry) => entry && typeof entry.saved === 'number' && entry.saved > 0).slice(-14)
      const peak = daily.reduce((max, entry) => Math.max(max, entry.saved), 0)

      return h(
        'div',
        {
          style: {
            marginTop: 18,
            padding: 16,
            border: `1px solid ${TOKEN.border}`,
            borderRadius: TOKEN.radius,
            background: TOKEN.bg1,
          },
        },
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
          h('div', { style: { fontSize: 14, fontWeight: 600, color: TOKEN.label, marginRight: 2 } }, dict.runTitle),
          hasData ? h(Pill, { text: `${dict.runRate} ${formatPercent(summary.savingsPct)}%`, tone: 'good' }) : null,
          h(
            'button',
            {
              type: 'button',
              onClick: refresh,
              style: { appearance: 'none', border: 'none', background: 'transparent', color: TOKEN.link, fontSize: 12, cursor: 'pointer', padding: '4px 2px' },
            },
            dict.runRefresh,
          ),
          h(
            'span',
            { style: { display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: TOKEN.label3 } },
            h('span', {
              style: {
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: gain.ready && gain.ok ? TOKEN.brand : TOKEN.label3,
                opacity: 0.9,
              },
            }),
            dict.runLive,
          ),
        ),
        h('div', { style: { fontSize: 12.5, color: TOKEN.label2, marginTop: 8, lineHeight: 1.65 } }, dict.runHint),
        hasData
          ? h(
              'div',
              { style: { display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 14 } },
              h(
                'div',
                { style: { minWidth: 0 } },
                h('div', { style: { fontSize: 11.5, color: TOKEN.label3 } }, dict.runTotal),
                h(
                  'div',
                  { style: { fontSize: 22, fontWeight: 700, lineHeight: 1.35, color: TOKEN.label } },
                  formatCount(saved),
                  h('span', { style: { fontSize: 12, fontWeight: 500, color: TOKEN.label3, marginLeft: 4 } }, 'tokens'),
                ),
              ),
              h(
                'div',
                { style: { minWidth: 0 } },
                h('div', { style: { fontSize: 11.5, color: TOKEN.label3 } }, dict.runCommands),
                h('div', { style: { fontSize: 22, fontWeight: 700, lineHeight: 1.35, color: TOKEN.label } }, formatCount(summary.totalCommands)),
              ),
              h(
                'div',
                { style: { minWidth: 0 } },
                h('div', { style: { fontSize: 11.5, color: TOKEN.label3 } }, dict.runTime),
                h('div', { style: { fontSize: 22, fontWeight: 700, lineHeight: 1.35, color: TOKEN.label } }, formatDuration(summary.totalTimeMs)),
              ),
            )
          : h(
              'div',
              { style: { marginTop: 12, fontSize: 12.5, lineHeight: 1.65, color: gain.ready && !gain.ok ? '#d9534f' : TOKEN.label2 } },
              gain.ready && !gain.ok && gain.message !== null ? `${dict.runUnavailable} · ${gain.message}` : dict.runEmpty,
            ),
        daily.length > 0
          ? h(
              'div',
              { style: { marginTop: 16 } },
              h('div', { style: { fontSize: 11.5, color: TOKEN.label3, marginBottom: 6 } }, dict.runDaily),
              h(
                'div',
                { style: { display: 'flex', alignItems: 'flex-end', gap: 4, height: 56 } },
                daily.map((entry, index) =>
                  h(
                    'div',
                    { key: `${entry.date}-${index}`, style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, minWidth: 0 } },
                    h('div', {
                      title: `${entry.date} · ${formatCount(entry.saved)}`,
                      style: {
                        width: '100%',
                        height: `${Math.max(4, Math.round((entry.saved / Math.max(peak, 1)) * 44))}px`,
                        background: TOKEN.brand,
                        opacity: 0.75,
                        borderRadius: 3,
                      },
                    }),
                    h('div', { style: { fontSize: 9.5, color: TOKEN.label3, whiteSpace: 'nowrap' } }, entry.date.slice(5)),
                  ),
                ),
              ),
            )
          : null,
      )
    }

    function RtkSettingsSection(props) {
      const lang = props && props.lang === 'zh' ? 'zh' : 'en'
      const dict = TEXT[lang]
      const commands = [
        { key: 'installCmd', text: INSTALL },
        { key: 'initCmd', text: INIT },
        { key: 'brewCmd', text: 'cargo install rtk-ai' },
      ]
      return h(
        'div',
        { style: { fontFamily: TOKEN.font, color: TOKEN.label, maxWidth: 760, paddingBottom: 16 } },
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: 10 } },
          h(Mark),
          h('div', { style: { fontSize: 20, fontWeight: 700, lineHeight: 1.2 } }, dict.title),
          h('div', { style: { fontSize: 12.5, color: TOKEN.label3 } }, dict.tagline),
        ),
        h(Body, null, dict.intro),
        h(RunningStatus, { dict }),
        h(VersionCard, { dict }),
        h(Heading, null, dict.installTitle),
        h(Body, { dim: true }, dict.installHint),
        commands.map((entry) => h(CommandBlock, { key: entry.key, label: dict[entry.key], commands: [entry.text], lang })),
        h(Heading, null, dict.configTitle),
        h(Body, null, dict.configIntro, h('code', { style: { color: TOKEN.label, fontSize: 12.5 } }, CONFIG_PATH)),
        h(Body, { dim: true }, dict.configNote),
        h(Heading, null, dict.keysTitle),
        h(
          'div',
          { style: { marginTop: 6 } },
          h(KeyRow, null, dict.keyTracking),
          h(KeyRow, null, dict.keyEmoji),
          h(KeyRow, null, dict.keyColors),
          h(KeyRow, null, dict.keyTelemetry),
          h(KeyRow, null, dict.keyAwareness),
        ),
        h(Heading, null, dict.usageTitle),
        h(CommandBlock, { label: dict.usageGain, commands: ['rtk gain'], lang }),
        h(CommandBlock, { label: dict.usageVersion, commands: ['rtk --version'], lang }),
        h(CommandBlock, { label: dict.usageHelp, commands: ['rtk --help'], lang }),
        h(Heading, null, dict.linksTitle),
        h(
          'div',
          { style: { display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 } },
          h(LinkPill, { href: SITE }, dict.linkSite),
          h(LinkPill, { href: DOCS }, dict.linkDocs),
          h(LinkPill, { href: GITHUB }, dict.linkGithub),
        ),
        h(
          'p',
          { style: { margin: '20px 0 0', fontSize: 11.5, lineHeight: 1.6, color: TOKEN.label3 } },
          dict.footnote,
        ),
      )
    }

    /** Read the host locale's active language id, if the host exposes one. */
    function localeOf(ctx) {
      try {
        const locale = ctx.get('locale')
        if (locale && typeof locale.getSnapshot === 'function') return locale
      } catch {
        /* hosts without the locale service fall back to the document language */
      }
      return undefined
    }

    /** The language id this page should speak. */
    function langOf(locale) {
      if (locale) {
        try {
          const active = locale.getSnapshot().active
          if (typeof active === 'string') return active.slice(0, 2).toLowerCase() === 'zh' ? 'zh' : 'en'
        } catch {
          /* fall through */
        }
      }
      const documentLang = typeof document === 'undefined' ? '' : String(document.documentElement.lang || '')
      return documentLang.slice(0, 2).toLowerCase() === 'zh' ? 'zh' : 'en'
    }

    /** Register the RTK page in the host's settings dialog. */
    function registerSettingsSection(ctx) {
      ctx.slots.inject('settings.section', () => {
        const locale = localeOf(ctx)
        let dispose = null
        let unsubscribe = null
        const register = () => {
          const lang = langOf(locale)
          dispose = ctx.slots.register(
            {
              name: 'settings.section',
              id: 'rtk',
              order: 90,
              label: () => (lang === 'zh' ? 'RTK 省 Token' : 'RTK'),
              inject: () => ({ lang }),
            },
            RtkSettingsSection,
          )
        }
        const rerender = () => {
          if (dispose) dispose()
          register()
        }
        register()
        if (locale && typeof locale.subscribe === 'function') {
          try {
            unsubscribe = locale.subscribe(rerender)
          } catch {
            /* a locale service without usable subscribe still renders once */
          }
        }
        return () => {
          if (unsubscribe) unsubscribe()
          if (dispose) dispose()
        }
      })
    }

    return {
      name: 'rtk-settings',
      inject: ['slots'],
      apply(ctx) {
        registerSettingsSection(ctx)
      },
    }
  },
})