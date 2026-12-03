import { test } from 'node:test'
import assert from 'node:assert/strict'
import { envToYaml, propertiesToYaml, jsonToYaml } from '../src/lib/convert'
import { parse } from '../src/lib/yaml'

const val = (y: string) => parse(y).value as Record<string, unknown>

test('.env 的 1.10 / 0.50 等定长小数保持字符串，不被压成 1.1 / 0.5', () => {
  const v = val(envToYaml('VERSION=1.10\nRATE=0.50\nPORT=8080\nPI=3.14\nNEG=-2.5\n'))
  assert.equal(v.VERSION, '1.10')
  assert.equal(v.RATE, '0.50')
  assert.equal(v.PORT, 8080)
  assert.equal(v.PI, 3.14)
  assert.equal(v.NEG, -2.5)
})

test('.properties 的 1.0 / 10.20 同样不丢末尾的 0，整数与布尔仍正常', () => {
  const v = val(propertiesToYaml('app.version=1.0\napp.build=10.20\napp.port=8080\napp.debug=true\n'))
  const app = v.app as Record<string, unknown>
  assert.equal(app.version, '1.0')
  assert.equal(app.build, '10.20')
  assert.equal(app.port, 8080)
  assert.equal(app.debug, true)
})

test('前导零、-0 等不可逆数字也保持字符串', () => {
  const v = val(envToYaml('ZIP=01234\nZERO=-0\nBIG=007\n'))
  assert.equal(v.ZIP, '01234')
  assert.equal(v.ZERO, '-0')
  assert.equal(v.BIG, '007')
})

test('.env 行内注释不进入值；引号值后可跟注释', () => {
  const v = val(envToYaml('A=hello # note\nB="x y" # note\nC=\'p q\'\nURL=http://h/#frag\nN=42 # answer\nE=\n'))
  assert.equal(v.A, 'hello')
  assert.equal(v.B, 'x y')
  assert.equal(v.C, 'p q')
  assert.equal(v.URL, 'http://h/#frag')
  assert.equal(v.N, 42)
  assert.equal(v.E, '')
})

test('.env 引号值里的 # 保留，未闭合或引号后有多余内容仍报错', () => {
  assert.equal(val(envToYaml('P="a # b"\n')).P, 'a # b')
  assert.throws(() => envToYaml('A="oops\n'), /引号未闭合/)
  assert.throws(() => envToYaml('A="x"y\n'), /多余内容/)
})

test('yes/no/on/off 字符串输出时加引号，避免被 YAML 1.1 解析器读成布尔', () => {
  const y = envToYaml('COUNTRY=NO\nA=yes\nB=on\nC=off\nD=y\nE=maybe\nF=true\n')
  assert.match(y, /^COUNTRY: "NO"$/m)
  assert.match(y, /^A: "yes"$/m)
  assert.match(y, /^B: "on"$/m)
  assert.match(y, /^C: "off"$/m)
  assert.match(y, /^D: "y"$/m)
  assert.match(y, /^E: maybe$/m)
  assert.match(y, /^F: true$/m)
  const v = val(y)
  assert.equal(v.COUNTRY, 'NO')
  assert.equal(v.F, true)
})

test('properties 与 JSON→YAML 同样处理，真正的布尔不受影响', () => {
  const p = propertiesToYaml('feature.enabled=true\nfeature.mode=off\n')
  assert.match(p, /enabled: true/)
  assert.match(p, /mode: "off"/)
  const j = jsonToYaml('{"lang":"no","ok":false,"n":1}')
  assert.equal(j.error, null)
  assert.match(j.yaml, /^lang: "no"$/m)
  assert.match(j.yaml, /^ok: false$/m)
})

import { findDuplicateJsonKey } from '../src/lib/convert'

test('JSON 重复键会被报告，而不是静默丢值', () => {
  const r = jsonToYaml('{"a":1,"b":2,"a":3}')
  assert.equal(r.yaml, '')
  assert.match(r.error ?? '', /重复键「a」/)
  assert.equal(findDuplicateJsonKey('{"x":{"k":1},"y":{"k":2},"z":[{"k":1},{"k":2}]}'), null)
  assert.equal(findDuplicateJsonKey('{"x":{"k":1,"k":2}}'), 'k')
  assert.equal(findDuplicateJsonKey('{"a\\"b":1,"a\\"b":2}'), 'a"b')
})

test('字符串值里的 "key": 形状不会被误判，合法 JSON 照常转换', () => {
  assert.equal(findDuplicateJsonKey('{"a":"\\"a\\": 1","b":"\\"a\\": 2"}'), null)
  const r = jsonToYaml('{"a":{"id":1},"b":{"id":2},"list":[{"id":1},{"id":2}]}')
  assert.equal(r.error, null)
  assert.deepEqual(val(r.yaml), { a: { id: 1 }, b: { id: 2 }, list: [{ id: 1 }, { id: 2 }] })
})
