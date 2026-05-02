import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { logout } from "../../redux/slices/authSlice";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:3000/api/v1/user/logout", {
        withCredentials: true,
      });
      dispatch(logout());
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-purple-600">
          Job<span className="text-gray-800">Portal</span>
        </Link>
        <div className="flex gap-6 items-center">
          <Link to="/" className="text-gray-600 hover:text-purple-600">Home</Link>
          {user?.role !== 'recruiter' && (
          <Link to="/jobs" className="text-gray-600 hover:text-purple-600">Jobs</Link>
          )}
          {!user ? (
            <>
              <Link
                to="/login"
                className="border border-purple-600 text-purple-600 px-4 py-1 rounded hover:bg-purple-600 hover:text-white"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span className="text-gray-700 font-medium">Hi, {user.fullname}</span>

              {user?.role === 'recruiter' && (
                <>
                  <Link to="/admin/dashboard" className="text-gray-600 hover:text-purple-600">Dashboard</Link>
                  <Link to="/admin/company/register" className="text-gray-600 hover:text-purple-600">Register Company</Link>
                  <Link to="/admin/postjob" className="text-gray-600 hover:text-purple-600">Post Job</Link>
                </>
              )}

              <Link to="/profile" className="text-gray-600 hover:text-purple-600">Profile</Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;