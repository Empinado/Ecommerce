import './Button.scss'
const Button = ({ children, onClick }) => {
  return (
    <button className="button" onClick={onClick} type="button" disabled={false}>
      <span className="button__text">{children}</span>
    </button>
  );
};

export default Button;