import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import img1 from '../assets/img1.gif'

const BASE_SIZE = 160
const GROW_STEP = 60

export default function Home() {
  const navigate = useNavigate()
  const [noClicks, setNoClicks] = useState(0)
  const [viewport, setViewport] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const update = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight })
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxSize = useMemo(() => {
    return Math.max(viewport.width, viewport.height) * 1.1
  }, [viewport.height, viewport.width])

  const yesSize = useMemo(() => {
    return Math.min(BASE_SIZE + noClicks * GROW_STEP, maxSize || BASE_SIZE)
  }, [noClicks, maxSize])

  const isOverlay = noClicks > 0 && yesSize >= maxSize * 0.85

  const yesFontSize = useMemo(() => {
    return Math.max(18, Math.min(yesSize / 6, 64))
  }, [yesSize])

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">Just one tiny question</p>
        <h1 className="title">Rafa will u be my valentine</h1>
        <img className="heroImage" src={img1} alt="Valentine" />
        <div className="buttons">
          <button
            className={`yesButton${isOverlay ? ' yesOverlay' : ''}`}
            style={{ width: yesSize, height: yesSize, fontSize: yesFontSize }}
            onClick={() => navigate('/love')}
          >
            Yes
          </button>
          <button className="noButton" onClick={() => setNoClicks((c) => c + 1)}>
            No
          </button>
        </div>
        <p className="hint">Every no makes yes grow 😠</p>
      </section>
    </main>
  )
}
