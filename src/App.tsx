import { useEffect, useRef, useState, type RefObject } from 'react'
import { DINO_RATE, useDinosaurAudio } from './useDinosaurAudio'

const assetPathPrefix = '/assets'
const assets = {
  cloudRight: `${assetPathPrefix}/f8613f30de4cef28.png`,
  cloudLeft: `${assetPathPrefix}/6e7d25cefb9efd21.png`,
  dinosaur: `${assetPathPrefix}/5d5cc7c927c2a53b.png`,
  dinosaurVideo: `${assetPathPrefix}/Scuto-Dinosaur-Transparent-0.90x.webm`,
  shadow: `${assetPathPrefix}/19dab0496e13155e.svg`,
  logoBody: `${assetPathPrefix}/8df1735501545ffd.svg`,
  logoMouth: `${assetPathPrefix}/ea95a31e0ccddc05.svg`,
  logoEye: `${assetPathPrefix}/78ede328e2ea442c.svg`,
  arrow: `${assetPathPrefix}/7dff8b7b11a96aa8.svg`,
}

const jaroAxes = { fontVariationSettings: '"opsz" 59, "opsz" 59' }

function Header({ soundOn, toggleSound, reducedMotion }: ReturnType<typeof useDinosaurAudio> & { reducedMotion: boolean }) {
  return (
    <header className="relative z-10 flex h-19 items-center justify-between px-4 text-white motion-safe:animate-[header-in_480ms_ease-out_100ms_both_var(--entrance-play)] motion-safe:has-[:focus-visible]:animate-none md:absolute md:inset-x-0 md:top-0 md:h-[calc(110*var(--u))] md:px-0">
      <div className="relative flex items-center gap-1 md:absolute md:top-[calc(36*var(--u))] md:left-[calc(70*var(--u))] md:gap-[calc(6*var(--u))]">
        <span aria-hidden="true" className="relative mt-1.5 block size-6 md:mt-0 md:size-[calc(30*var(--u))] md:translate-y-[calc(5*var(--u))]">
          <img src={assets.logoBody} alt="" className="absolute w-6 md:w-[calc(30*var(--u))]" />
          <img src={assets.logoMouth} alt="" className="absolute top-1 -left-4 w-[26px] -rotate-[28.31deg] md:top-[calc(6.66*var(--u))] md:-left-[calc(18.9*var(--u))] md:w-[calc(32.383*var(--u))]" />
          <img src={assets.logoEye} alt="" className="absolute top-[6px] left-[6px] w-1 md:top-[calc(7*var(--u))] md:left-[calc(8*var(--u))] md:w-[calc(5*var(--u))]" />
        </span>
        <span className="font-scuto text-[32px] leading-[normal] tracking-[1.2px] md:text-[calc(40*var(--u))] md:tracking-[calc(1.2*var(--u))]" style={jaroAxes}>SCUTO</span>
      </div>
      <div className="flex items-center gap-2 md:absolute md:top-[calc(60.5*var(--u))] md:right-[calc(44*var(--u))] md:-translate-y-1/2">
        {!reducedMotion && (
          <button type="button" data-dino-speaker aria-label="Dinosaur sound" aria-pressed={soundOn} title={soundOn ? 'Mute dinosaur sound' : 'Unmute dinosaur sound'} onClick={toggleSound} className="group relative isolate grid size-11 place-items-center rounded-full text-[#1b3d22]">
            <span aria-hidden="true" className="absolute -z-10 size-9 rounded-full bg-white group-hover:bg-[#f4fff0] md:size-[clamp(30px,calc(39*var(--u)),39px)]" />
            <svg aria-hidden="true" className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
              {soundOn ? <path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" /> : <path d="m16 10 4 4m0-4-4 4" />}
            </svg>
          </button>
        )}
        <a href="/login" className="group relative isolate inline-flex min-h-11 w-22 items-center justify-center text-black md:w-[max(74px,calc(104*var(--u)))]">
          <span aria-hidden="true" className="absolute inset-x-0 -z-10 h-9 rounded-[16px] border border-white bg-white shadow-[1px_2px_4px_2px_#e6e6e666] group-hover:bg-[#f4fff0] md:h-[calc(39*var(--u))] md:rounded-[calc(16*var(--u))]" />
          <span aria-label="Log in" className="font-hand text-[22px] leading-[normal] tracking-[-0.11em] opacity-50 text-shadow-[0px_3px_1px_#00000040] md:-translate-y-[calc(3*var(--u))] md:text-[calc(24*var(--u))]">Lo<span className="tracking-[-0.23em]">{'g '}</span>in</span>
        </a>
      </div>
    </header>
  )
}

function keyFrame(context: CanvasRenderingContext2D, video: HTMLVideoElement, matte: Uint8ClampedArray) {
  const { width, height } = context.canvas
  context.clearRect(0, 0, width, height)
  context.drawImage(video, 0, 0, width, height)
  const frame = context.getImageData(0, 0, width, height)
  const data = frame.data
  const corners = [0, 4 * (width - 1), 4 * width * (height - 1), data.length - 4]
  const screenRed = corners.reduce((sum, offset) => sum + data[offset], 0) / 4
  const screenGreen = corners.reduce((sum, offset) => sum + data[offset + 1], 0) / 4
  const screenBlue = corners.reduce((sum, offset) => sum + data[offset + 2], 0) / 4
  const screenChroma = screenGreen - screenRed
  const unmixRange = Math.max(screenChroma - 36, 70)
  for (let i = 0; i < data.length; i += 4) {
    const red = data[i], green = data[i + 1], blue = data[i + 2]
    const difference = screenChroma - (green - red)
    const coverage = (difference - 28) / 92
    if (coverage >= 1) { matte[i >> 2] = 255; continue }
    if (coverage <= 0) { matte[i >> 2] = 0; continue }
    const alpha = coverage * coverage * (3 - 2 * coverage)
    matte[i >> 2] = 255 * alpha
    const foreground = Math.min(1, Math.max(difference / unmixRange, .2))
    const spill = 1 - foreground
    const edgeRed = (red - screenRed * spill) / foreground
    const edgeGreen = Math.min((green - screenGreen * spill) / foreground, edgeRed * 1.18 + 14)
    const edgeBlue = (blue - screenBlue * spill) / foreground
    data[i] = red + (edgeRed - red) * (1 - alpha)
    data[i + 1] = Math.min(green, green + (edgeGreen - green) * (1 - alpha))
    data[i + 2] = blue + (edgeBlue - blue) * (1 - alpha)
  }
  for (let p = 0, i = 3; p < matte.length; p++, i += 4) {
    const a = matte[p]
    if (!a) { data[i] = 0; continue }
    const near = Math.min(a, matte[p - 1] ?? 0, matte[p + 1] ?? 0, matte[p - width] ?? 0, matte[p + width] ?? 0)
    data[i] = near + (a - near) * .5
    if (near < 255) {
      const green = data[i - 2]
      const spill = Math.max(0, green - (Math.max(data[i - 3], data[i - 1]) * 1.12 + 12))
      data[i - 2] = green - spill * (1 - near / 255)
    }
  }
  context.putImageData(frame, 0, 0)
}

function DinosaurVideo({ paused, reducedMotion, onReady, videoRef }: {
  paused: boolean
  reducedMotion: boolean
  onReady: (ready: boolean) => void
  videoRef: RefObject<HTMLVideoElement | null>
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [hasFrame, setHasFrame] = useState(false)
  const [missingDinosaur, setMissingDinosaur] = useState(false)
  useEffect(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { willReadFrequently: true, alpha: true })
    if (reducedMotion || !video || !canvas || !context) return
    let painted = false, lastTime = -1, handle: number | undefined
    const hasFrameCallbacks = typeof video.requestVideoFrameCallback === 'function'
    const matte = new Uint8ClampedArray(canvas.width * canvas.height)
    const paint = () => {
      if (video.readyState < 2 || video.currentTime === lastTime) return
      keyFrame(context, video, matte)
      lastTime = video.currentTime
      if (!painted) { painted = true; setHasFrame(true); onReady(true) }
    }
    const next = () => {
      if (handle !== undefined) return
      if (hasFrameCallbacks) handle = video.requestVideoFrameCallback(tick)
      else if (!video.paused) handle = requestAnimationFrame(tick)
    }
    function tick() { handle = undefined; paint(); next() }
    const onError = () => { setHasFrame(false); onReady(true) }
    video.addEventListener('loadeddata', paint)
    video.addEventListener('playing', next)
    video.addEventListener('error', onError)
    paint(); next()
    return () => {
      video.removeEventListener('loadeddata', paint)
      video.removeEventListener('playing', next)
      video.removeEventListener('error', onError)
      if (handle !== undefined) {
        if (hasFrameCallbacks) video.cancelVideoFrameCallback(handle)
        else cancelAnimationFrame(handle)
      }
    }
  }, [reducedMotion, onReady, videoRef])
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.defaultPlaybackRate = DINO_RATE
    video.playbackRate = DINO_RATE
    if (paused || reducedMotion) video.pause()
    else void video.play().catch(() => {})
  }, [paused, reducedMotion, videoRef])
  const showCanvas = hasFrame && !reducedMotion
  return (
    <div role="img" aria-label="A green and yellow plush dinosaur" className="pointer-events-none grid size-full place-items-center">
      {!reducedMotion && <video ref={videoRef} src={assets.dinosaurVideo} muted playsInline loop preload="auto" aria-hidden="true" className="sr-only" />}
      <canvas ref={canvasRef} width={640} height={640} aria-hidden="true" className={`absolute size-full ${showCanvas ? '' : 'invisible'}`} />
      {!showCanvas && (missingDinosaur
        ? <span className="rounded-xl bg-white px-3 py-2 text-sm text-[#1b3d22]">Dinosaur image unavailable</span>
        : <img src={assets.dinosaur} alt="" onError={() => setMissingDinosaur(true)} className="size-[calc(615.706*var(--u))] rotate-[3.63deg] object-contain" />)}
    </div>
  )
}

function DinosaurScene(props: Parameters<typeof DinosaurVideo>[0]) {
  return (
    <div className="relative isolate h-[calc(735*var(--u))] md:h-[calc(744*var(--u))]">
      <img src={assets.shadow} alt="" className="pointer-events-none absolute top-[calc(578.1*var(--u))] left-[calc(519*var(--u))] w-[calc(544.172*var(--u))] rotate-[0.31deg]" />
      <p aria-label="404" className="absolute top-[calc(-124*var(--u))] left-[calc(191*var(--u))] z-10 origin-[50%_calc(526*var(--u))] whitespace-nowrap font-scuto leading-[0] text-[#1b3d22f5] text-shadow-[0px_4px_4px_#00000040] motion-safe:animate-[digits-in_420ms_cubic-bezier(.16,1,.3,1)_560ms_both_var(--entrance-play)]" style={jaroAxes}>
        <span className="text-[calc(700*var(--u))] leading-[normal]">4</span><span className="text-[calc(790*var(--u))] leading-[normal]">0</span><span className="text-[calc(700*var(--u))] leading-[normal]">4</span>
      </p>
      <div className="pointer-events-none absolute top-[calc(145*var(--u))] left-[calc(50%-24.28*var(--u))] z-20 size-[calc(653.435*var(--u))] -translate-x-1/2"><DinosaurVideo {...props} /></div>
    </div>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const videoRef = useRef<HTMLVideoElement>(null)
  const sound = useDinosaurAudio(videoRef, reducedMotion)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', onChange)
    const timeout = window.setTimeout(() => setReady(true), 950)
    return () => { preference.removeEventListener('change', onChange); window.clearTimeout(timeout) }
  }, [])
  return (
    <div className="@container min-h-dvh bg-[#b8f2a2]">
      <div data-ready={ready} data-paused={paused} className="relative isolate min-h-dvh overflow-hidden bg-[linear-gradient(180deg,#6ad9f1_0%,#f9fffb_60.096%,#b8f2a2_83.654%)] [--entrance-play:paused] [--loop-play:running] [--u:min(calc(100cqw/1512),calc(100dvh/982))] data-[paused=true]:[--loop-play:paused] data-[ready=true]:[--entrance-play:running] md:min-h-[max(100dvh,calc(982*var(--u)))] md:bg-[linear-gradient(180deg,#6ad9f1_0px,#f9fffb_calc(590.143*var(--u)),#b8f2a2_calc(821.482*var(--u)))]">
        <div aria-hidden="true" className="pointer-events-none absolute top-10 inset-x-0 -z-10 md:top-0">
          <img src={assets.cloudRight} alt="" className="absolute top-[calc(-59*var(--u))] left-[calc(317*var(--u))] h-[calc(1159*var(--u))] w-[calc(2187*var(--u))] max-w-none object-cover opacity-75 motion-safe:animate-[cloud-right_10s_ease-in-out_infinite_var(--loop-play)]" />
          <img src={assets.cloudLeft} alt="" className="absolute top-[calc(-132*var(--u))] left-[calc(-515*var(--u))] h-[calc(1002*var(--u))] w-[calc(1544*var(--u))] max-w-none object-cover opacity-33 motion-safe:animate-[cloud-left_12s_ease-in-out_infinite_var(--loop-play)]" />
        </div>
        <Header {...sound} reducedMotion={reducedMotion} />
        <main>
          <DinosaurScene paused={paused} reducedMotion={reducedMotion} onReady={setReady} videoRef={videoRef} />
          <div className="relative px-5 pb-8 text-center md:px-0 md:pb-[calc(38*var(--u))] md:text-left">
            <h1 className="font-copy text-2xl leading-[normal] font-semibold tracking-[-0.01em] text-black opacity-81 motion-safe:animate-[copy-in_1060ms_linear_810ms_both_var(--entrance-play)] md:ml-[calc(182*var(--u))] md:h-[calc(110*var(--u))] md:w-max md:text-[0px] md:leading-[0] md:tracking-[calc(-0.64*var(--u))] md:whitespace-pre">
              <span className="font-hand-bold text-[clamp(24px,6vw,44px)] leading-[normal] font-bold tracking-[-0.11em] md:text-[calc(60*var(--u))]">{'NOM NOM!! '}</span>
              <span className="font-hand-bold text-[clamp(25px,6vw,45px)] leading-[normal] font-bold tracking-[-0.17em] md:text-[calc(62*var(--u))]">I</span>
              <span className="leading-[normal] md:text-[calc(64*var(--u))]">{' '}</span>
              <span className="font-hand-bold text-[clamp(32px,8vw,52px)] leading-[normal] font-bold tracking-[-0.22em] text-[#3b0303] md:text-[calc(78*var(--u))]">ATE</span>
              <span className="font-hand-bold leading-[normal] font-bold md:text-[calc(64*var(--u))]">{' '}</span>
              <span className="font-hand-bold text-[clamp(24px,6vw,44px)] leading-[normal] font-bold md:text-[calc(60*var(--u))]">the</span>
              <span className="leading-[normal] md:text-[calc(60*var(--u))]">{'  '}</span>
              <span className="font-hand-bold text-[clamp(24px,6vw,44px)] leading-[normal] font-bold md:text-[calc(60*var(--u))]">internet...</span>
            </h1>
            <p className="mx-auto mt-2 max-w-md font-message text-sm leading-[normal] font-semibold tracking-[0.12em] text-[#263c2a] motion-safe:animate-[copy-in_1040ms_linear_970ms_both_var(--entrance-play)] md:mt-0 md:ml-[calc(280*var(--u))] md:w-max md:max-w-none md:text-[calc(26*var(--u))] md:text-[#000000e6] md:opacity-52" style={{ fontVariationSettings: '"wdth" 100' }}>I may have over-snacked a bit…Don’t worry! I’ll take you back</p>
            <a href="/" className="group relative isolate mx-auto mt-2 inline-flex min-h-11 w-[196px] items-center justify-center gap-1.5 text-black motion-safe:animate-[home-in_370ms_cubic-bezier(.22,1,.36,1)_1770ms_both_var(--entrance-play)] motion-safe:focus-visible:animate-none md:mt-0 md:ml-[calc(620*var(--u))] md:w-[calc(233*var(--u))] md:justify-start md:gap-[calc(4.5*var(--u))] md:pl-[calc(21.43*var(--u))] md:translate-y-[calc(31.5*var(--u)-22px)]">
              <span aria-hidden="true" className="absolute inset-x-0 -z-10 h-9 rounded-[16px] border border-white bg-white shadow-[1px_2px_4px_2px_#e6e6e666] group-hover:bg-[#f4fff0] md:h-[calc(39*var(--u))] md:rounded-[calc(16*var(--u))]" />
              <img src={assets.arrow} alt="" className="w-5 -rotate-90 opacity-90 drop-shadow-[2px_2px_2px_#00000040] md:w-[calc(22.9167*var(--u))]" />
              <span className="font-hand text-[22px] leading-[normal] tracking-[-0.11em] opacity-92 text-shadow-[0px_3px_1px_#00000040] md:-translate-y-[calc(1*var(--u))] md:text-[calc(24*var(--u))]">Back to home</span>
            </a>
          </div>
        </main>
        <button type="button" aria-label={paused ? 'Resume animation' : 'Pause animation'} title={paused ? 'Resume animation' : 'Pause animation'} onClick={() => setPaused(value => !value)} className="absolute right-3 bottom-3 z-20 grid size-11 place-items-center rounded-full text-[#1b3d22] hover:bg-white focus-visible:bg-white motion-reduce:hidden">
          <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="currentColor">{paused ? <path d="m8 5 12 7-12 7z" /> : <path d="M7 5h3v14H7zm7 0h3v14h-3z" />}</svg>
        </button>
      </div>
    </div>
  )
}
