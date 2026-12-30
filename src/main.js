import './style.css'
import '@fontsource/bebas-neue/400.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/800.css'
import '@fontsource/pacifico/400.css'
import '@fontsource/monoton/400.css'
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { buildWorld } from './world.js'
import { Game } from './game.js'

async function boot() {
  await document.fonts.ready
  const canvas = document.getElementById('scene')
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25))
  renderer.setSize(innerWidth, innerHeight)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.02

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 2800)

  const t0 = performance.now()
  const world = buildWorld(scene, renderer, { quality: 'high' })
  console.log('world built in', Math.round(performance.now() - t0), 'ms')

  const composer = new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene, camera))
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.42, 0.62, 0.86)
  composer.addPass(bloom)
  composer.addPass(new OutputPass())

  const game = new Game({ scene, camera, renderer, world, composer, bloom })
  window.__test = { camera, scene, world, renderer, bloom, composer, THREE, game }
  window.__game = game

  function onResize() {
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25))
    renderer.setSize(innerWidth, innerHeight)
    composer.setSize(innerWidth, innerHeight)
    bloom.resolution.set(innerWidth, innerHeight)
  }
  window.addEventListener('resize', onResize)

  let last = performance.now()
  let elapsed = 0
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    elapsed += dt
    game.update(dt, elapsed)
    composer.render()
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
  window.__gameReady = true
}

boot().catch(e => {
  console.error(e)
  const pre = document.createElement('pre')
  pre.style.cssText = 'position:fixed;inset:auto 12px 12px 12px;z-index:9999;color:#ffb4c8;background:rgba(10,6,20,.9);padding:12px;border-radius:8px;font:12px/1.4 monospace;white-space:pre-wrap'
  pre.textContent = e.stack || String(e)
  document.body.appendChild(pre)
})
