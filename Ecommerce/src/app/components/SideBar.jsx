import './SideBar.scss'
import Filter from './Filter'
import Deal from './Deal'
export default function SideBar() {
  return (
    <div className="side-bar">
      <Filter />
      <Deal />
    </div>
  );
}