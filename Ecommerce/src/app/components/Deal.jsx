import './Deal.scss'
import cross from '../../assets/svg/cross.svg'
export default function Deal() {
  return (
    <div className="deal">
      <h2 className="deal__title">Deal of the Day</h2>
      <p className="deal__text">Register now to unlock exclusive offers and <br /> discounts</p>
      <p className="deal__text">Offer expires in:</p>
      <img src={cross} alt="cross" className="deal__cross" />
      <div className="deal__time">0:53:50</div>
    </div>
  );
}