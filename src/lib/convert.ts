import { Document, visit, type Scalar } from 'yaml'
import { parse } from './yaml'

const YAML11_BOOL = /^(?:y|n|yes|no|on|off)$/i

/**
 * 序列化为 YAML。字符串 yes/no/on/off/y/n 在 YAML 1.2 里是普通文本，但 PyYAML、Docker Compose、
 * Ansible 等 1.1 解析器会把它们读成布尔（著名的 "NO" → false 问题），所以这些字符串一律加双引号。
 */
function yamlStringify(value: unknown, opts: { indent: number; lineWidth: number }): string {
  const doc = new Document(value)
  visit(doc, {
    Scalar(_key, node: Scalar) {
      if (typeof node.value === 'string' && YAML11_BOOL.test(node.value)) node.type = 'QUOTE_DOUBLE'
    },
  })
  return doc.toString(opts)
}
/** Convert YAML source text to pretty-printed JSON. */
export function yamlToJson(src: string): { json: string; error: string | null } {
  const { value, error } = parse(src)
  if (error) return { json: '', error: error.message }
  try {
    return { json: JSON.stringify(value ?? null, null, 2), error: null }
  } catch (e) {
    return { json: '', error: (e as Error).message }
  }
}

/**
 * JSON.parse 对重复键静默取最后一个，转换后前面的值就悄悄丢了。
 * 这里用一个最小扫描器按对象层级收集键名，发现重复时返回该键名（无重复返回 null）。
 */
export function findDuplicateJsonKey(text: string): string | null {
  const stack: Array<Set<string> | null> = []
  let i = 0
  const n = text.length
  while (i < n) {
    const c = text[i]
    if (c === '{') { stack.push(new Set()); i++; continue }
    if (c === '[') { stack.push(null); i++; continue }
    if (c === '}' || c === ']') { stack.pop(); i++; continue }
    if (c === '"') {
      let j = i + 1
      while (j < n && text[j] !== '"') j += text[j] === '\\' ? 2 : 1
      const raw = text.slice(i, j + 1)
      let k = j + 1
      while (k < n && /\s/.test(text[k])) k++
      const top = stack[stack.length - 1]
      if (top && text[k] === ':') {
        let key: string
        try { key = JSON.parse(raw) as string } catch { key = raw }
        if (top.has(key)) return key
        top.add(key)
      }
      i = j + 1
      continue
    }
    i++
  }
  return null
}

/** Convert JSON text to YAML source. */
export function jsonToYaml(jsonText: string): { yaml: string; error: string | null } {
  try {
    const obj = JSON.parse(jsonText)
    const dup = findDuplicateJsonKey(jsonText)
    if (dup !== null) return { yaml: '', error: `JSON 含重复键「${dup}」，转换会丢失先出现的值，请先去重` }
    const yaml=yamlStringify(obj, {indent:2,lineWidth:0})
    const checked=parse(yaml)
    if(checked.error)return {yaml:'',error:checked.error.message}
    return {yaml,error:null}
  } catch (e) {
    return { yaml: '', error: (e as Error).message }
  }
}

/** Coerce a raw `.env` / `.properties` value into a scalar (bool/number/string). */
function coerce(raw: string): unknown {
  const t = raw.trim()
  if (t === 'true') return true
  if (t === 'false') return false
  // 只有“转成数字再转回文本仍与原文一致”才当数字：1.10、0.50、1.0 这类版本号/定长小数转数字会丢掉末尾的 0
  if (t !== '' && /^-?(?:0|[1-9]\d*)(\.\d+)?$/.test(t) && Number.isFinite(Number(t)) && (!Number.isInteger(Number(t)) || Number.isSafeInteger(Number(t))) && String(Number(t)) === t) return Number(t)
  // Strip matching surrounding quotes.
  if (
    (t.startsWith('"') && t.endsWith('"')) ||
    (t.startsWith("'") && t.endsWith("'"))
  ) {
    return t.slice(1, -1)
  }
  return raw
}

/**
 * 解析 .env 等号右侧：带引号的值取引号内文本，引号之后只允许空白和 `# 注释`；
 * 不带引号的值遇到空白+`#` 即视为行内注释（dotenv 约定），否则注释会被写进配置值。
 */
function envValue(rest: string): unknown {
  const raw = rest.trim()
  const q = raw[0]
  if (q === '"' || q === "'") {
    let end = -1
    for (let i = 1; i < raw.length; i++) {
      if (raw[i] === '\\' && q === '"') { i++; continue }
      if (raw[i] === q) { end = i; break }
    }
    if (end < 0) throw new Error('引号未闭合，不支持多行 .env 值')
    const tail = raw.slice(end + 1)
    if (tail.trim() !== '' && !/^\s+#/.test(tail)) throw new Error(`引号后存在多余内容：${tail.trim()}`)
    return raw.slice(1, end)
  }
  return coerce(raw.replace(/\s+#.*$/, ''))
}

/**
 * Parse `.env` style text (`KEY=VALUE`, `#` comments) into a flat object and
 * return it as YAML.
 */
export function envToYaml(text: string): string {
  const obj: Record<string, unknown> = Object.create(null)
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const withoutExport = trimmed.replace(/^export\s+/, '')
    const eq = withoutExport.indexOf('=')
    if (eq < 0) throw new Error(`不支持的 .env 行：${trimmed}`)
    const key = withoutExport.slice(0, eq).trim()
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key) || Object.hasOwn(obj,key)) throw new Error(`无效或重复的 .env 键：${key}`)
    obj[key] = envValue(withoutExport.slice(eq + 1))
  }
  return yamlStringify(obj, { indent: 2, lineWidth: 0 })
}

/** `a.b[0].c` → ['a','b',0,'c']；方括号只接受非负整数下标（Spring Boot 列表写法）。 */
function propertyPath(key: string): Array<string | number> {
  const out: Array<string | number> = []
  for (const part of key.split('.')) {
    const m = /^([^[\]]+)((?:\[\d+\])*)$/.exec(part.trim())
    if (!m) throw new Error('properties 路径不能有空字段或非法下标')
    out.push(m[1])
    for (const idx of m[2].matchAll(/\[(\d+)\]/g)) out.push(Number(idx[1]))
  }
  return out
}

/**
 * Parse Java `.properties` text. Dotted keys (`a.b.c=1`) become nested maps,
 * `#`/`!` are comments, and `=` or `:` separates key from value.
 */
export function propertiesToYaml(text: string): string {
  const root: Record<string, unknown> = Object.create(null)
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('!')) continue
    const m = /^([^=:]+)[=:](.*)$/.exec(trimmed)
    if (!m || trimmed.includes('\\')) throw new Error('仅支持普通 a.b=值 格式；不支持转义、续行或无分隔符的 properties 行')
    const key = m[1].trim()
    const value = coerce(m[2])
    const path = propertyPath(key)
    let node: Record<string, unknown> | unknown[] = root
    for (let i = 0; i < path.length; i++) {
      const seg = path[i]
      const last = i === path.length - 1
      const isIdx = typeof seg === 'number'
      if (isIdx !== Array.isArray(node)) throw new Error(`路径冲突：${key}`)
      const slot = isIdx ? (seg as number) : (seg as string)
      if (isIdx && (slot as number) > (node as unknown[]).length) throw new Error(`数组索引必须从 0 开始连续：${key}`)
      const has = isIdx ? (slot as number) < (node as unknown[]).length : Object.hasOwn(node, slot)
      const get = (): unknown => (node as Record<string | number, unknown>)[slot]
      if (last) {
        if (has) throw new Error(`重复或冲突的路径：${key}`)
        ;(node as Record<string | number, unknown>)[slot] = value
      } else {
        const nextIsIdx = typeof path[i + 1] === 'number'
        if (has && (typeof get() !== 'object' || get() === null)) throw new Error(`路径冲突：${key}`)
        if (!has) (node as Record<string | number, unknown>)[slot] = nextIsIdx ? [] : Object.create(null)
        node = get() as Record<string, unknown> | unknown[]
      }
    }
  }
  return yamlStringify(root, { indent: 2, lineWidth: 0 })
}
