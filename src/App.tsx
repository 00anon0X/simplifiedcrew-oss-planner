import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type ProjectInput = {
  name: string
  description: string
  audience: string
  stack: string
  projectType: string
  license: string
  differentiator: string
  stage: string
}

type Issue = {
  title: string
  label: string
  body: string[]
}

const emptyProject: ProjectInput = {
  name: '',
  description: '',
  audience: '',
  stack: 'TypeScript / React',
  projectType: 'Web app',
  license: 'MIT',
  differentiator: '',
  stage: 'Prototype',
}

const exampleProject: ProjectInput = {
  name: 'Agent Task Ledger',
  description:
    'A lightweight task board for tracking AI coding agent runs, decisions, files changed, and verification status.',
  audience: 'developers using Codex, Claude Code, Cursor, and other AI coding agents',
  stack: 'TypeScript / React',
  projectType: 'Devtool',
  license: 'MIT',
  differentiator: 'It focuses on verification evidence instead of generic task status.',
  stage: 'Usable',
}

function clean(value: string, fallback: string) {
  return value.trim().replace(/\s+/g, ' ') || fallback
}

function slugify(value: string) {
  return clean(value, 'open-source-project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function sentence(value: string) {
  const text = value.trim()
  if (!text) return ''
  return /[.!?]$/.test(text) ? text : `${text}.`
}

function buildPlan(input: ProjectInput) {
  const name = clean(input.name, 'Untitled OSS Project')
  const desc = sentence(clean(input.description, 'A useful open-source project that needs a clearer launch plan'))
  const audience = clean(input.audience, 'builders and maintainers')
  const stack = clean(input.stack, 'JavaScript / TypeScript')
  const type = clean(input.projectType, 'Web app')
  const license = clean(input.license, 'MIT')
  const diff = sentence(clean(input.differentiator, `It gives ${audience} a practical workflow without unnecessary setup`))
  const slug = slugify(name)

  const features = [
    `Focused ${type.toLowerCase()} workflow for ${audience}`,
    `Clear setup path for ${stack} contributors`,
    'GitHub-ready documentation structure',
    'Starter issues with acceptance criteria',
    'Launch checklist for the first public release',
  ]

  const issues: Issue[] = [
    {
      title: 'Create the first working demo path',
      label: 'enhancement',
      body: [
        `Build a minimal end-to-end ${type.toLowerCase()} flow that demonstrates the core value of ${name}.`,
        'Acceptance criteria:',
        '- A new user can understand the main action in under 30 seconds',
        '- The happy path works locally from README instructions',
        '- The demo does not require private credentials',
      ],
    },
    {
      title: 'Tighten README setup instructions',
      label: 'documentation',
      body: [
        `Update README.md with install, run, and verification steps for the ${stack} stack.`,
        'Acceptance criteria:',
        '- Prerequisites are listed explicitly',
        '- Local setup command is copy-pasteable',
        '- Common failure case has a troubleshooting note',
      ],
    },
    {
      title: 'Add example project data',
      label: 'good first issue',
      body: [
        `Add a realistic sample that shows how ${audience} would use ${name}.`,
        'Acceptance criteria:',
        '- Example is loaded from a clearly named fixture or helper',
        '- Example output looks production-like, not lorem ipsum',
        '- README links to the example',
      ],
    },
    {
      title: 'Add basic regression tests for the core workflow',
      label: 'testing',
      body: [
        'Cover the highest-risk behavior with narrow tests before adding more features.',
        'Acceptance criteria:',
        '- Test covers valid input',
        '- Test covers empty or invalid input',
        '- Test command is documented in README',
      ],
    },
    {
      title: 'Create CONTRIBUTING.md',
      label: 'documentation',
      body: [
        'Add a contributor guide that explains local setup, branch style, issue labels, and PR expectations.',
        'Acceptance criteria:',
        '- New contributor can run the project locally',
        '- Good first issue process is explained',
        '- Maintainer review expectations are clear',
      ],
    },
    {
      title: 'Polish empty, loading, and error states',
      label: 'design',
      body: [
        'Make non-happy-path states feel intentional and helpful.',
        'Acceptance criteria:',
        '- Empty state gives a useful example',
        '- Loading state explains what is happening',
        '- Error state gives a recovery action',
      ],
    },
  ]

  const readme = `# ${name}\n\n${desc}\n\n## Why\n\n${name} exists for ${audience}. ${diff}\n\n## Features\n\n${features.map((feature) => `- ${feature}`).join('\n')}\n\n## Tech stack\n\n- ${stack}\n- Project type: ${type}\n- Current stage: ${input.stage}\n\n## Getting started\n\n\`\`\`bash\ngit clone https://github.com/YOUR_ORG/${slug}.git\ncd ${slug}\nnpm install\nnpm run dev\n\`\`\`\n\nAdjust the setup command if the project uses a non-Node stack. Keep this section honest and tested.\n\n## Roadmap\n\n- [ ] Ship the first working demo path\n- [ ] Add realistic examples\n- [ ] Write setup and troubleshooting docs\n- [ ] Add regression tests for the core workflow\n- [ ] Prepare the first public release\n\n## Contributing\n\nContributions are welcome. Start with issues labeled \`good first issue\` or open a discussion with a narrow proposal.\n\n## License\n\n${license}\n`

  const contributing = `# Contributing to ${name}\n\nThanks for considering a contribution. This project is intended to be approachable for ${audience}.\n\n## Local setup\n\n1. Fork the repository.\n2. Install dependencies.\n3. Run the documented verification command before opening a PR.\n\n## Pull requests\n\n- Keep PRs focused.\n- Include screenshots for UI changes.\n- Add or update tests for behavior changes.\n- Link the issue being fixed when possible.\n\n## Good first issues\n\nLook for issues labeled \`good first issue\`, \`documentation\`, or \`testing\`.\n`

  const checklist = [
    ['README.md', 'Required', 'Project purpose, setup, roadmap, contribution notes'],
    ['LICENSE', 'Required', `${license} license text`],
    ['CONTRIBUTING.md', 'Recommended', 'How strangers should help safely'],
    ['CODE_OF_CONDUCT.md', 'Recommended', 'Community expectations'],
    ['.gitignore', 'Required', 'Keep build output and secrets out of git'],
    ['docs/', 'Optional', 'Deeper design decisions and usage guides'],
    ['examples/', 'Recommended', 'One realistic example workflow'],
    ['CHANGELOG.md', 'Optional', 'Public release history'],
    ['.github/ISSUE_TEMPLATE/', 'Recommended', 'Bug and feature request templates'],
  ]

  const scoreParts = [
    input.name.trim() ? 12 : 0,
    input.description.trim().length > 40 ? 18 : input.description.trim() ? 10 : 0,
    input.audience.trim() ? 12 : 0,
    input.stack.trim() ? 10 : 0,
    input.license !== 'Unsure' ? 10 : 4,
    input.differentiator.trim() ? 10 : 4,
    18,
    10,
  ]
  const score = Math.min(100, scoreParts.reduce((sum, part) => sum + part, 0))
  const scoreLabel = score >= 90 ? 'Strong public project' : score >= 70 ? 'Launch-ready draft' : score >= 40 ? 'Promising but thin' : 'Needs structure'

  return { name, desc, audience, stack, type, license, diff, slug, features, issues, readme, contributing, checklist, score, scoreLabel }
}

function downloadFile(filename: string, content: string, type = 'text/markdown') {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function App() {
  const [project, setProject] = useState<ProjectInput>(() => {
    try {
      const saved = localStorage.getItem('simplifiedcrew-project')
      return saved ? { ...emptyProject, ...JSON.parse(saved) } : exampleProject
    } catch {
      return exampleProject
    }
  })
  const [generated, setGenerated] = useState<ProjectInput>(project)
  const [isGenerating, setIsGenerating] = useState(false)
  const [toast, setToast] = useState('')

  const plan = useMemo(() => buildPlan(generated), [generated])

  useEffect(() => {
    localStorage.setItem('simplifiedcrew-project', JSON.stringify(project))
  }, [project])

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(''), 2200)
    return () => window.clearTimeout(timeout)
  }, [toast])

  function update<K extends keyof ProjectInput>(key: K, value: ProjectInput[K]) {
    setProject((current) => ({ ...current, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!project.description.trim()) {
      setToast('Add a project description first.')
      return
    }
    setIsGenerating(true)
    window.setTimeout(() => {
      setGenerated(project)
      setIsGenerating(false)
      document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 420)
  }

  async function copy(text: string, label: string) {
    await navigator.clipboard.writeText(text)
    setToast(`${label} copied.`)
  }

  const issuesMarkdown = plan.issues
    .map((issue, index) => `## ${index + 1}. ${issue.title}\n\nLabel: \`${issue.label}\`\n\n${issue.body.join('\n')}`)
    .join('\n\n')
  const checklistMarkdown = plan.checklist
    .map(([file, level, note]) => `- [ ] **${file}** (${level}) — ${note}`)
    .join('\n')

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#top" aria-label="SimplifiedCrew home">
          <span className="brand-mark">SC</span>
          <span>SimplifiedCrew</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#planner">Planner</a>
          <a href="#plan">Output</a>
          <a href="#checklist">Checklist</a>
        </nav>
        <a className="nav-cta" href="#planner">Generate plan</a>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Browser-only OSS launch planner</div>
          <h1>Turn a rough idea into a GitHub ready project plan.</h1>
          <p className="lede">
            Build a useful public repo faster: README structure, starter issues, contribution docs,
            launch checklist, and an OSS readiness score. No login. No fake AI claims.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#planner">Build my OSS plan</a>
            <button className="button ghost" type="button" onClick={() => { setProject(exampleProject); setGenerated(exampleProject); setToast('Example loaded.') }}>Load example</button>
          </div>
          <div className="proof-row" aria-label="Key benefits">
            <span>README.md</span><span>starter issues</span><span>repo checklist</span><span>copy/export</span>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Generated plan preview">
          <div className="panel-topline"><span /> live preview</div>
          <div className="preview-title">{plan.name}</div>
          <p>{plan.desc}</p>
          <div className="mini-grid">
            <div><strong>{plan.score}</strong><span>OSS score</span></div>
            <div><strong>{plan.issues.length}</strong><span>first issues</span></div>
            <div><strong>{plan.license}</strong><span>license</span></div>
          </div>
          <div className="terminal-card">
            <span>$ npx create-public-project-plan</span>
            <span>✓ README outline</span>
            <span>✓ acceptance criteria</span>
            <span>✓ launch checklist</span>
          </div>
        </aside>
      </section>

      <section className="workspace" id="planner">
        <form className="planner-card" onSubmit={handleSubmit}>
          <div className="section-heading">
            <span className="kicker">01 / Intake</span>
            <h2>Describe the project you want to publish.</h2>
            <p>The generator uses deterministic OSS templates in your browser. Paste no secrets.</p>
          </div>

          <label>
            Project name
            <input value={project.name} onChange={(e) => update('name', e.target.value)} placeholder="Example: Codex Task Board" />
          </label>
          <label>
            What does it do?
            <textarea value={project.description} onChange={(e) => update('description', e.target.value)} placeholder="Describe the project in 1–3 sentences." rows={5} />
          </label>
          <div className="form-grid">
            <label>
              Who is it for?
              <textarea className="compact" value={project.audience} onChange={(e) => update('audience', e.target.value)} placeholder="maintainers, solo builders, agents" rows={2} />
            </label>
            <label>
              Main differentiator
              <textarea className="compact" value={project.differentiator} onChange={(e) => update('differentiator', e.target.value)} placeholder="What makes it useful or sharper?" rows={2} />
            </label>
            <label>
              Tech stack
              <select value={project.stack} onChange={(e) => update('stack', e.target.value)}>
                <option>TypeScript / React</option><option>Python</option><option>Go</option><option>Rust</option><option>Static HTML/CSS/JS</option><option>Other</option>
              </select>
            </label>
            <label>
              Project type
              <select value={project.projectType} onChange={(e) => update('projectType', e.target.value)}>
                <option>Web app</option><option>CLI tool</option><option>Library</option><option>Automation script</option><option>Devtool</option><option>Dataset/resource</option>
              </select>
            </label>
            <label>
              License
              <select value={project.license} onChange={(e) => update('license', e.target.value)}>
                <option>MIT</option><option>Apache-2.0</option><option>GPL-3.0</option><option>Unsure</option>
              </select>
            </label>
            <label>
              Current stage
              <select value={project.stage} onChange={(e) => update('stage', e.target.value)}>
                <option>Idea</option><option>Prototype</option><option>Usable</option><option>Published</option>
              </select>
            </label>
          </div>
          <div className="form-actions">
            <button className="button primary" disabled={isGenerating} type="submit">{isGenerating ? 'Structuring plan…' : 'Generate launch plan'}</button>
            <button className="button ghost" type="button" onClick={() => setProject(emptyProject)}>Clear</button>
          </div>
        </form>

        <aside className="score-card">
          <span className="kicker">OSS readiness</span>
          <div className="score-ring" style={{ '--score': `${plan.score}%` } as React.CSSProperties}>
            <strong>{plan.score}</strong>
            <span>/100</span>
          </div>
          <h3>{plan.scoreLabel}</h3>
          <p>Measures whether a stranger can understand, run, and contribute to the repo.</p>
          <ul>
            <li>Clear user and problem</li>
            <li>Working setup path</li>
            <li>Contribution surface</li>
          </ul>
        </aside>
      </section>

      <section className="output" id="plan">
        <div className="section-heading centered">
          <span className="kicker">02 / Generated output</span>
          <h2>Copy the parts directly into your repo.</h2>
        </div>
        <div className="output-grid">
          <article className="output-card wide">
            <div className="card-head"><h3>README starter</h3><div><button onClick={() => copy(plan.readme, 'README')} type="button">Copy</button><button onClick={() => downloadFile('README.md', plan.readme)} type="button">Download</button></div></div>
            <pre>{plan.readme}</pre>
          </article>
          <article className="output-card">
            <div className="card-head"><h3>First GitHub issues</h3><div><button onClick={() => copy(issuesMarkdown, 'Issues')} type="button">Copy</button><button onClick={() => downloadFile('issues.md', issuesMarkdown)} type="button">Download</button></div></div>
            <div className="issue-list">{plan.issues.map((issue) => <div className="issue" key={issue.title}><span>{issue.label}</span><strong>{issue.title}</strong><p>{issue.body[0]}</p></div>)}</div>
          </article>
          <article className="output-card" id="checklist">
            <div className="card-head"><h3>Repo file checklist</h3><div><button onClick={() => copy(checklistMarkdown, 'Checklist')} type="button">Copy</button></div></div>
            <div className="checklist">{plan.checklist.map(([file, level, note]) => <label key={file}><input type="checkbox" /><span><strong>{file}</strong><em>{level}</em><small>{note}</small></span></label>)}</div>
          </article>
          <article className="output-card">
            <div className="card-head"><h3>CONTRIBUTING.md</h3><div><button onClick={() => copy(plan.contributing, 'CONTRIBUTING')} type="button">Copy</button><button onClick={() => downloadFile('CONTRIBUTING.md', plan.contributing)} type="button">Download</button></div></div>
            <pre>{plan.contributing}</pre>
          </article>
          <article className="output-card launch-card">
            <h3>Launch checklist</h3>
            <ol>
              <li>Add a screenshot or live demo link.</li>
              <li>Run the documented setup on a clean checkout.</li>
              <li>Create 3–5 good-first issues with acceptance criteria.</li>
              <li>Pin the repo and write a short launch post.</li>
              <li>Update the README after the first outside question.</li>
            </ol>
          </article>
        </div>
      </section>

      <section className="principles">
        <div><span className="kicker">03 / Why it exists</span><h2>Public repos fail when strangers cannot understand the first five minutes.</h2></div>
        <div className="principle-grid">
          <article><h3>Specific docs</h3><p>README copy, setup notes, and roadmap items are shaped around the project you entered.</p></article>
          <article><h3>Contributor surface</h3><p>Starter issues include acceptance criteria so the repo feels approachable instead of abandoned.</p></article>
          <article><h3>Honest scope</h3><p>No account, no API dependency, no fake AI backend. It is a practical template engine you can inspect.</p></article>
        </div>
      </section>

      <footer>
        <span>SimplifiedCrew</span>
        <p>Browser-only OSS launch planner. Do not paste secrets or private code.</p>
      </footer>
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  )
}

export default App
