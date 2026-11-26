import { useEffect, useRef } from 'react'

/**
 * Scroll-driven left-to-right image wipe slider inspired by Butternut Box
 * (`data-testid="image-slider"`).
 *
 * - `baseImage`: Ảnh hiển thị ban đầu trước khi cuộn qua (mặc định bên phải)
 * - `revealImage`: Ảnh quét dần từ trái sang phải khi người dùng cuộn xuống
 */
function ScrollImageSlider({ baseImage, revealImage, alt }) {
  const sliderRef = useRef(null)
  const revealRef = useRef(null)
  const dividerRef = useRef(null)

  useEffect(() => {
    let frameId = null

    const updateProgress = () => {
      frameId = null
      const sliderEl = sliderRef.current
      const revealEl = revealRef.current
      const dividerEl = dividerRef.current
      if (!sliderEl || !revealEl || !dividerEl) return

      const rect = sliderEl.getBoundingClientRect()
      const start = window.innerHeight * 0.8
      const end = -rect.height * 0.2
      const span = start - end
      const raw = span > 0 ? (start - rect.top) / span : 0
      const progress = Math.min(1, Math.max(0, raw))

      const revealPercent = progress * 100
      const rightInset = (1 - progress) * 100

      revealEl.style.clipPath = `inset(0 ${rightInset}% 0 0)`
      dividerEl.style.left = `${revealPercent}%`
      dividerEl.style.opacity = progress > 0 && progress < 1 ? '1' : '0'
    }

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return (
    <div className="image-slider-wrap">
      <div
        ref={sliderRef}
        className="image-slider"
        data-testid="image-slider"
        role="img"
        aria-label={alt}
        style={{ backgroundImage: `url(${baseImage})` }}
      >
        <div
          ref={revealRef}
          className="image-slider-reveal"
          style={{
            backgroundImage: `url(${revealImage})`,
            clipPath: 'inset(0 100% 0 0)',
          }}
        />
        <div
          ref={dividerRef}
          className="image-slider-divider"
          aria-hidden="true"
          style={{ left: '0%', opacity: 0 }}
        />
      </div>
    </div>
  )
}

export default ScrollImageSlider
