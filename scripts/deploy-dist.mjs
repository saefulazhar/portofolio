import { execSync } from 'node:child_process'

function run(command, options = {}) {
  execSync(command, { stdio: 'inherit', ...options })
}

function tryRun(command) {
  try {
    execSync(command, { stdio: 'ignore' })
    return true
  } catch {
    return false
  }
}

console.log('1. Building production bundle...')
run('npm run build')

console.log('2. Checking changes in dist/...')
run('git add dist .gitignore')
const hasStagedChanges = !tryRun('git diff --cached --quiet')

if (hasStagedChanges) {
  const timestamp = new Date().toISOString().slice(0, 16).replace('T', ' ')
  run(`git commit -m "Update dist build (${timestamp})"`)
} else {
  console.log('   No new changes in dist/, using latest committed build.')
}

console.log('3. Splitting dist/ and pushing to origin/deploy...')
tryRun('git branch -D dist-only')
run('git subtree split --prefix=dist -b dist-only')

try {
  run('git push -f origin dist-only:deploy')
} finally {
  tryRun('git branch -D dist-only')
}

console.log('Done! Branch deploy sekarang hanya berisi hasil build dist/.')
