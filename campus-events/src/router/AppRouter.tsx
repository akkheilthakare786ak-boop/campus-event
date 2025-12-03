import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import EventDetails from "../pages/EventDetails";
import SignIn from "../pages/SignIn";
import MyResponses from "../pages/MyResponses";
import NotFound from "../pages/NotFound";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";
import Navbar from "../components/Navbar"; // ✅ Import Navbar

const AppRouter = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <>
      <Navbar /> {/* ✅ Add Navbar here */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/signin" element={<SignIn />} />
        <Route
          path="/me/rsvps"
          element={user ? <MyResponses /> : <Navigate to="/signin" />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default AppRouter;
