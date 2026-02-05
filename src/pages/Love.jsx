import img2 from '../assets/img2.gif'

export default function Love() {
  return (
    <main className="page">
      <section className="card loveCard">
        <p className="eyebrow">It is a yes</p>
        <h1 className="title">Yaaaay i love u so much rofy</h1>
        <img className="loveImage" src={img2} alt="Celebration" />
        <p className="hint">Our first valentine but not the last for sure</p>
      </section>
    </main>
  )
}
