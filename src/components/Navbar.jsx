function Navbar({ cartCount }) {
  return (
    <nav>
      <h2>Mi Tienda</h2>
      <p>🛒 {cartCount}</p>
    </nav>
  );
}