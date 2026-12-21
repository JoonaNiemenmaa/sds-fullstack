const Button = ({
  color = "steelBlue",
  text = "This is a button",
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      style={{ backgroundColor: color }}
      className="btn"
    >
      {text}
    </button>
  );
};

export default Button;
