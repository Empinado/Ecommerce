import './SideBar.scss'
import Deal from './Deal'

export default function SideBar({ filter }) {
  return (
    <div className="side-bar">
      {filter}
      <Deal />
    </div>
  )
}
