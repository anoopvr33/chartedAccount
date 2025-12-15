import "./style.css";

const Input = ({ className, placeholder, onChange, name }) => {
  return (
    <input
      onChange={onChange}
      type="text"
      placeholder={placeholder}
      className={`custom-inp ${className}`}
      name={name}
    />
  );
};

export default Input;
