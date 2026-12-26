import { brand } from '../data/brand.js'

export default function Logo() {
  return (
    <a className="logo" href="#">
      <span className="logo-mark" />
      {brand.name.toUpperCase()}
    </a>
  )
}