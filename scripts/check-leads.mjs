#!/usr/bin/env node
/**
 * Guards the paths from a click to a lead. Every case here was a real bug that
 * lost or blurred an enquiry without any error showing.
 *
 *     npm run build && npm run check
 *
 * No request leaves the machine: fetch is stubbed.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { JSDOM, VirtualConsole } from 'jsdom'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = await build({
  entryPoints: [`${ROOT}/scripts/hydration-entry.tsx`],
  bundle: true, format: 'iife', platform: 'browser', write: false,
  jsx: 'automatic', absWorkingDir: ROOT, logLevel: 'error',
  define: { 'process.env.NODE_ENV': '"development"', __BUILD_YEAR__: JSON.stringify(String(new Date().getFullYear())) },
  loader: { '.css': 'empty' },
})
const bundle = out.outputFiles[0].text
const settle = () => new Promise((r) => setTimeout(r, 60))

async function open(path) {
  const html = readFileSync(`${ROOT}/${path === '/' ? 'dist/index.html' : `dist${path}.html`}`, 'utf8')
  const { window } = new JSDOM(html, { url: `https://bytesmonks.com${path}`, pretendToBeVisual: true, runScripts: 'outside-only', virtualConsole: new VirtualConsole() })
  window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} }
  window.scrollTo = window.scrollBy = () => {}
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
  window.Element.prototype.scrollIntoView = () => {}
  const sent = []
  window.fetch = async (_url, init) => { sent.push(JSON.parse(init.body)); return { ok: true } }
  window.eval(bundle)
  const $ = (sel) => window.document.querySelector(sel)
  // React marks an element with its props once it is hydrated; clicking earlier
  // tests nothing.
  for (let i = 0; i < 50 && !Object.keys($('form') ?? {}).some((k) => k.startsWith('__reactProps')); i++) await settle()
  await settle()

  const button = (text) => [...window.document.querySelectorAll('button')].find((b) => b.textContent.trim().startsWith(text))
  const click = async (el) => { assert(el, 'element to click is missing'); el.click(); await settle() }
  const type = async (id, value) => {
    const el = $(`#${id}`)
    // React listens to the native setter, not to `el.value = x`.
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(el, value)
    el.dispatchEvent(new window.Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }))
    await settle()
  }
  const submit = async () => {
    $('form').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }))
    await settle()
  }
  return { window, sent, $, button, click, type, submit }
}

const cases = {
  'the chosen plan and billing are shown and sent': async () => {
    const p = await open('/pricing')
    await p.click(p.button('Annual'))
    await p.click(p.$('[data-cta="plan-growth"]'))
    assert.match(p.$('form').textContent, /Asking about: Growth hosting, \$[\d,]+ \/ mo, billed annually/)
    assert.equal(p.$('#projectType').value, 'Managed hosting')
    await p.submit()
    assert.equal(p.sent[0].plan, 'growth')
    assert.equal(p.sent[0].billing, 'annual')
  },
  'a project enquiry stays one after the topic is picked': async () => {
    const p = await open('/pricing')
    await p.click(p.$('[data-cta="pricing-project"]'))
    await p.type('projectType', 'Web Application')
    assert.match(p.$('form').textContent, /Asking about: a one-off project/)
    await p.submit()
    assert.equal(p.sent[0].plan, 'project')
    assert.equal(p.sent[0].billing, undefined)
  },
  'the same plan can be picked again after a topic change': async () => {
    const p = await open('/pricing')
    await p.click(p.$('[data-cta="plan-growth"]'))
    await p.type('projectType', 'Other')
    assert.doesNotMatch(p.$('form').textContent, /Asking about/)
    await p.click(p.$('[data-cta="plan-growth"]'))
    assert.equal(p.$('#projectType').value, 'Managed hosting')
  },
  'a general contact link drops the plan and the topic it set': async () => {
    const p = await open('/pricing')
    await p.click(p.$('[data-cta="plan-growth"]'))
    await p.click([...p.window.document.querySelectorAll('nav a')].find((a) => a.textContent.trim().startsWith('Start a Project')))
    assert.doesNotMatch(p.$('form').textContent, /Asking about/)
    assert.equal(p.$('#projectType').value, '')
  },
  'moving from a plan to a project quote drops the hosting topic': async () => {
    const p = await open('/pricing')
    await p.click(p.$('[data-cta="plan-growth"]'))
    await p.click(p.$('[data-cta="pricing-project"]'))
    assert.match(p.$('form').textContent, /Asking about: a one-off project/)
    assert.equal(p.$('#projectType').value, '')
  },
  'a topic they chose survives another contact link': async () => {
    const p = await open('/')
    await p.click(p.$('[data-cta="service-intelligentia"]'))
    await p.type('projectType', 'Other')
    await p.click(p.$('[data-cta="portfolio"]'))
    assert.equal(p.$('#projectType').value, 'Other')
  },
  'an inspection answer does not land in the closed part of the sourcing form': async () => {
    const p = await open('/product-sourcing')
    await p.click(p.button('I need inspection'))
    await p.type('shipDate', 'March')
    await p.click(p.button('I need sourcing'))
    assert.equal(p.$('#timing').value, '')
  },
  'a second enquiry is possible after the first': async () => {
    const p = await open('/')
    await p.type('email', 'a@example.com')
    await p.type('message', 'first')
    await p.submit()
    await p.click(p.button('Send another'))
    assert.equal(p.$('#email').value, 'a@example.com')
    assert.equal(p.$('#message').value, '')
  },
  'switching form tabs keeps what was typed': async () => {
    const p = await open('/talent-sourcing')
    await p.type('email', 'a@example.com')
    await p.type('role', 'Backend engineer')
    await p.click(p.button('I am looking'))
    assert.equal(p.$('#email').value, 'a@example.com')
    await p.click(p.button('I am hiring'))
    assert.equal(p.$('#role').value, 'Backend engineer')
  },
  'China sourcing is off the home page but still linked for search': async () => {
    const p = await open('/')
    assert.doesNotMatch(p.$('main').textContent + p.$('nav').textContent + p.$('meta[name="description"]').content, /china|product.sourcing/i)
    assert(p.$('footer a[href="/product-sourcing"]'))
  },
  'WhatsApp is next to every lead form': async () => {
    for (const path of ['/', '/product-sourcing', '/talent-sourcing']) {
      assert((await open(path)).$('main a[href="https://wa.me/21655966277"]'), `no WhatsApp link on ${path}`)
    }
  },
  'the phone menu closes when its link is already in the URL': async () => {
    const p = await open('/')
    for (let tap = 1; tap <= 2; tap++) {
      await p.click(p.$('[aria-controls="mobile-menu"]'))
      await p.click(p.$('[data-cta="nav-menu"]'))
      assert.equal(p.$('#mobile-menu'), null, `still open after tap ${tap}`)
    }
  },
}

// One at a time: pages hydrating side by side starve each other's timers.
let failed = 0
for (const [name, run] of Object.entries(cases)) {
  try { await run(); console.log(`✓ ${name}`) }
  catch (e) { failed++; console.log(`✗ ${name}\n    ${e.message.split('\n').slice(0, 6).join('\n    ')}`) }
}
process.exit(failed ? 1 : 0)
