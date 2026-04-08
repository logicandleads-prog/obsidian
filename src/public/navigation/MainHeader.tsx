import { useContext } from "react";
import { AuthContext } from "../../context/auth-context";
import { Link, NavLink } from "react-router-dom";
import { PATHS } from "../../routes/paths";

export const MainHeader = () => {
  const auth = useContext(AuthContext);

  // નેવિગેશન લિંક્સને એક એરેમાં રાખવી પ્રોફેશનલ ગણાય
  const navLinks = [
    { name: "Home", path: PATHS.HOME },
    { name: "About", path: PATHS.ABOUT },
    { name: "Pricing", path: PATHS.PRICING },
    { name: "Contact", path: PATHS.CONTACT },
  ];

  return (
    <header className="fixed top-0 w-full bg-white shadow-sm z-50">
      <nav className="container mx-auto flex justify-between items-center p-4">
        {/* LOGO */}
        <Link to={PATHS.HOME} className="text-xl font-bold text-blue-600">
          Logo
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-blue-600" : "text-gray-600 hover:text-blue-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          
          {/* Support Link: જો આ રૂટ ન હોય તો App.tsx તેને 404 પર મોકલશે */}
          <Link to="/support" className="text-sm font-medium text-gray-600 hover:text-blue-500">
            Support
          </Link>
        </div>

        {/* AUTH BUTTONS (CONDITIONAL) */}
        <div className="flex items-center gap-4">
          {auth.isLoggedIn ? (
            <>
              {/* જો યુઝર લોગિન હોય તો Dashboard અને Logout બતાવો */}
              <Link
                to={PATHS.DASHBOARD.ROOT}
                className="text-sm font-semibold text-blue-600 border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition"
              >
                Dashboard
              </Link>
              <button
                onClick={auth.logout}
                className="text-sm font-medium text-red-500 hover:text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* જો યુઝર લોગિન ન હોય તો Login અને Sign Up બતાવો */}
              <Link
                to={PATHS.SIGN_IN}
                className="text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                Login
              </Link>
              <Link
                to={PATHS.SIGN_UP}
                className="text-sm font-medium bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition shadow-md"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};