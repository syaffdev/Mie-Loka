import Checker from './Checker.jsx'

const items = ['SMASH BURGER', 'NEO RAMEN', 'FIRE PIZZA', 'RICE BOWL']
const half = [...items, ...items]

export default function Marquee() {
  return (
    <div className="marquee">
      <Checker />
      <div className="track">
        {[...half, ...half].map((item, i) => (
          <span key={i}>{item}<b>✦</b></span>
        ))}
      </div>
    </div>
  )
}