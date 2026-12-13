// Publish dist/ to the gh-pages branch as a single fresh commit, using your own git identity.
import { execSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'

const run = (cmd, cwd = 'dist') => execSync(cmd, { cwd, stdio: 'inherit' })
const remote = execSync('git remote get-url origin').toString().trim()
const name = execSync('git config user.name').toString().trim()
const email = execSync('git config user.email').toString().trim()
const sha = execSync('git rev-parse --short HEAD').toString().trim()

rmSync('dist/.git', { recursive: true, force: true }) // Vite keeps dist/.git between builds; start fresh every time
writeFileSync('dist/.nojekyll', '') // serve files as-is, no Jekyll processing
run('git init -q -b gh-pages')
run(`git config user.name "${name}"`)
run(`git config user.email "${email}"`)
run('git add -A')
run(`git commit -q -m "Deploy ${sha} to GitHub Pages"`)
run(`git push -f -q ${remote} gh-pages`)
console.log(`Published ${sha} to gh-pages`)
