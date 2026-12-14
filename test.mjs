import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
const script = html.split('<script>')[1].split('</script>')[0]
new vm.Script(script)
const analyze = vm.runInNewContext(script.split('const fields =')[0] + '\nanalyze', { TextEncoder })
const cases = [
  [
    [
      "read cart\nrun tests\nedit tax\nrun tests\nedit tax\nrun tests\nedit tax\ninspect output"
    ],
    "4 duplicate actions / 8\n#2 ×3  run tests → edit tax"
  ],
  [
    [
      "a\na\na"
    ],
    "2 duplicate"
  ],
  [
    [
      "a\nb\na"
    ],
    "0 duplicate"
  ],
  [
    [
      "a\nb\na\nb\nc\nc"
    ],
    "3 duplicate"
  ]
]
for (const [inputs, expected] of cases) {
  test(expected.slice(0, 55), () => {
    if (expected.startsWith('throws:')) {
      assert.throws(() => analyze(...inputs), new RegExp(expected.slice(7)))
    } else {
      assert.ok(analyze(...inputs).includes(expected))
    }
  })
}
