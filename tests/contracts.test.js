import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { defaultMenu } from '../src/layout/menu.js'
import { Script } from 'node:vm'

const source = file => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8')

test('Setiap rute menu unik dan memiliki label', () => {
  assert.equal(new Set(defaultMenu.map(([route]) => route)).size, defaultMenu.length)
  for (const [route,label] of defaultMenu) {
    assert.match(route,/^[a-z-]+$/)
    assert.ok(label.trim())
  }
})
test('Ekspor publik dan sumber CSS tersedia', () => {
  for (const [,name] of source('index.js').matchAll(/from '(.+?)'/g)) assert.ok(source(name))
  for (const name of ['base','site','pages','motion','theme','reset','panduan','portal']) assert.ok(source('styles/'+name+'.css'))
  assert.match(source('index.js'), /PageHero/)
  assert.match(source('styles/theme.css'),/data-theme="dark"/)
})
test('Skrip klasik dapat diparse tanpa modul', () => {
  new Script(source('runtime/app.js'))
})
