function Cart({ cart }) {
  return (
    <div>
      <h2>Carrito</h2>
      {cart.map((item, index) => (
        <p key={index}>{item.name}</p>
      ))}
    </div>
  );
}