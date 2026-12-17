import { useEffect, useRef, useState, type RefObject } from 'react'

export const DINO_RATE = 0.85
const MAX_VOLUME = 0.25

function smoothstep(value: number) {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}

export function useDinosaurAudio(videoRef: RefObject<HTMLVideoElement | null>, reducedMotion: boolean) {
  const [status, setStatus] = useState<'waiting' | 'on' | 'muted'>('waiting')
  const muted = useRef(false)
  const control = useRef({ start: () => {}, stop: () => {} })

  useEffect(() => {
    const video = videoRef.current
    if (!video || reducedMotion) return

    const audio = new Audio()
    audio.preload = 'auto'
    audio.defaultPlaybackRate = DINO_RATE
    audio.playbackRate = DINO_RATE
    audio.preservesPitch = false
    audio.volume = 0
    audio.src = '/dino-growl.mpeg'

    let context: AudioContext | undefined
    let gain: GainNode | undefined
    let running = !video.paused && video.readyState >= 3
    let blocked = false
    let unlocked = false
    let starting = false
    let disposed = false
    let frame = 0
    let lastTime = -1

    const setVolume = (volume: number, immediate = false) => {
      if (!gain || !context) {
        audio.volume = volume
        return
      }
      const now = context.currentTime
      gain.gain.cancelScheduledValues(now)
      if (immediate) gain.gain.setValueAtTime(volume, now)
      else gain.gain.setTargetAtTime(volume, now, 0.008)
    }

    const sync = (align = false) => {
      if (!running || video.paused || video.seeking || muted.current || !Number.isFinite(video.duration)) return
      const time = video.currentTime
      const looped = lastTime >= 0 && time < lastTime - 0.15
      lastTime = time
      if (audio.readyState >= 1 && (looped || align || Math.abs(audio.currentTime - time) > 0.12)) {
        if (looped) setVolume(0, true)
        audio.currentTime = looped ? 0 : time
      }
      const fadeIn = smoothstep(time / (0.8 * DINO_RATE))
      const fadeOut = smoothstep((video.duration - time) / DINO_RATE)
      setVolume(looped ? 0 : MAX_VOLUME * Math.min(fadeIn, fadeOut))
    }

    const update = () => {
      sync()
      frame = requestAnimationFrame(update)
    }

    const stop = () => {
      setVolume(0, true)
      audio.pause()
      cancelAnimationFrame(frame)
      frame = 0
    }

    function start(gesture = false) {
      if (muted.current || video.paused || (blocked && !gesture)) return
      if (!context && typeof AudioContext !== 'undefined') {
        try {
          context = new AudioContext()
          const output = context.createGain()
          output.gain.value = 0
          audio && context.createMediaElementSource(audio).connect(output)
          output.connect(context.destination)
          gain = output
          audio.volume = 1
        } catch {
          void context?.close().catch(() => {})
          context = undefined
        }
      }
      const resumed = context?.resume() ?? Promise.resolve()
      void resumed.catch(() => {})
      if (starting && !gesture) return
      if (!audio.paused && unlocked && (running || !gesture)) return
      sync(true)
      starting = true
      void Promise.all([audio.play(), resumed]).then(() => {
        if (disposed || muted.current) return
        blocked = false
        unlocked = true
        setStatus('on')
        if (!running || video.paused) return stop()
        sync(true)
        if (!frame) frame = requestAnimationFrame(update)
      }).catch(error => {
        if (!disposed && error.name === 'NotAllowedError') blocked = true
      }).finally(() => { starting = false })
    }

    const onPlaying = () => { running = true; start() }
    const onWaiting = () => { running = false; stop() }
    const onSeeking = () => setVolume(0, true)
    const onSeeked = () => { sync(); if (!video.paused && video.readyState >= 3) onPlaying() }
    const onTimeUpdate = () => sync()
    const interact = (event: Event) => {
      if (event.target instanceof Element && event.target.closest('[data-dino-speaker]')) return
      if (!unlocked || context?.state === 'suspended') start(true)
    }

    control.current = { start: () => start(true), stop }
    video.addEventListener('playing', onPlaying)
    video.addEventListener('waiting', onWaiting)
    video.addEventListener('pause', onWaiting)
    video.addEventListener('error', onWaiting)
    video.addEventListener('seeking', onSeeking)
    video.addEventListener('seeked', onSeeked)
    video.addEventListener('timeupdate', onTimeUpdate)
    document.addEventListener('click', interact, true)
    document.addEventListener('keydown', interact, true)
    if (running) start()

    return () => {
      disposed = true
      stop()
      control.current = { start: () => {}, stop: () => {} }
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('waiting', onWaiting)
      video.removeEventListener('pause', onWaiting)
      video.removeEventListener('error', onWaiting)
      video.removeEventListener('seeking', onSeeking)
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('timeupdate', onTimeUpdate)
      document.removeEventListener('click', interact, true)
      document.removeEventListener('keydown', interact, true)
      audio.removeAttribute('src')
      audio.load()
      void context?.close().catch(() => {})
    }
  }, [reducedMotion, videoRef])

  function toggleSound() {
    if (status === 'on') {
      muted.current = true
      control.current.stop()
      setStatus('muted')
    } else {
      muted.current = false
      setStatus('waiting')
      control.current.start()
    }
  }

  return { soundOn: status === 'on', toggleSound }
}
