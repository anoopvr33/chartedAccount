import "./style.css";

const Button = ({ className, child, onClick }) => {
  return (
    <button onClick={onClick} className={`custom-btn ${className}`}>
      {child}
    </button>
  );
};

export default Button;
