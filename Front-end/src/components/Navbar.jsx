import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext"; 
import { AuthContext } from "../auth/authContext";
import "../styles/Navbar.css";


const Navbar = () => {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/">ShopEase</Link>
      </div>

      <div className="nav-right">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartCount})</Link>

        {user ? (
          <>
            {user.role === "ADMIN" && <Link to="/admin">Admin</Link>}
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
