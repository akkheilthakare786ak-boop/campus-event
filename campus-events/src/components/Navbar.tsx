import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../app/store";
import { signOut } from "../features/auth/authSlice";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    dispatch(signOut()); // ✅ Corrected
    navigate("/signin");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#282c34",
        color: "white",
      }}
    >
      <div>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold", fontSize: "18px" }}>
          Campus Events
        </Link>
      </div>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>
        {user ? (
          <>
            <Link to="/me/rsvps" style={{ color: "white", textDecoration: "none" }}>
              My Responses
            </Link>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#f44336",
                border: "none",
                color: "white",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/signin" style={{ color: "white", textDecoration: "none" }}>
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
