// import { BrowserRouter as Router, Routes, Route } from "react-router";
// import SignIn from "./pages/AuthPages/SignIn";
// import SignUp from "./pages/AuthPages/SignUp";
// import UserProfiles from "./pages/UserProfiles";
// // import Videos from "./pages/UiElements/Videos";
// // import Images from "./pages/UiElements/Images";
// // import Alerts from "./pages/UiElements/Alerts";
// // import Badges from "./pages/UiElements/Badges";
// // import Avatars from "./pages/UiElements/Avatars";
// // import Buttons from "./pages/UiElements/Buttons";
// // import LineChart from "./pages/Charts/LineChart";
// // import BarChart from "./pages/Charts/BarChart";
// // import Calendar from "./pages/Calendar";
// // import BasicTables from "./pages/Tables/BasicTables";
// // import FormElements from "./pages/Forms/FormElements";
// // import Blank from "./pages/Blank";
// import AppLayout from "./layout/AppLayout";
// import { ScrollToTop } from "./components/common/ScrollToTop";
// import Home from "./pages/Dashboard/Home";
// import { AuthContext } from "./context/auth-context";
// import { useAuth } from "./hooks/auth-hook";
// import MainLayout  from "./public/MainLayout";

// export default function App() {
//   // const {

//   // } = useAuth();

//   const { token, login, logout, userId, firstName, lastName, role, permissions, email/*title, srcLink */ } = useAuth();

//   return (
//    <AuthContext.Provider
//   value={{
//     isLoggedIn: !!token,
//     token,
//     userId,
//     firstName,
//     lastName,
//     email,
//     role, // ✅ હવે આ એરર નહીં આપે
//     permissions,
//     // title,
//     // srcLink,
//     login, // ✅ હવે ફંક્શન સિગ્નેચર મેચ થઈ જશે
//     logout,
//   }}
// >
// <MainLayout />
//       <Router>
//         <ScrollToTop />
//         <Routes>
//           {/* Dashboard Layout */}
//           <Route element={<AppLayout />}>
//             <Route index path="/" element={<Home />} />
//             <Route path="/profile" element={<UserProfiles />} />
//             {/* <Route path="/calendar" element={<Calendar />} />
//             <Route path="/blank" element={<Blank />} />

//             <Route path="/form-elements" element={<FormElements />} />

//             <Route path="/basic-tables" element={<BasicTables />} />

//             <Route path="/alerts" element={<Alerts />} />
//             <Route path="/avatars" element={<Avatars />} />
//             <Route path="/badge" element={<Badges />} />
//             <Route path="/buttons" element={<Buttons />} />
//             <Route path="/images" element={<Images />} />
//             <Route path="/videos" element={<Videos />} />

//             <Route path="/line-chart" element={<LineChart />} />
//             <Route path="/bar-chart" element={<BarChart />} />
//             */}
//           </Route>

//           {/* Auth Layout */}
//           <Route path="/signin" element={<SignIn />} />
//           <Route path="/signup" element={<SignUp />} />

//           {/* Fallback Route */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </Router>
//       //{" "}
//     </AuthContext.Provider>
//   );
// }
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "./context/auth-context";
import { useAuth } from "./hooks/auth-hook";

import AppLayout from "./layout/AppLayout";
import { MainLayout } from "./public/MainLayout";

// Auth Pages
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";

// Dashboard Pages
import Home from "./pages/Dashboard/Home";
import UserProfiles from "./pages/UserProfiles";
import Calendar from "./pages/Calendar";
import Blank from "./pages/Blank";
import FormElements from "./pages/Forms/FormElements";
import BasicTables from "./pages/Tables/BasicTables";
import Alerts from "./pages/UiElements/Alerts";
import Avatars from "./pages/UiElements/Avatars";
import Badges from "./pages/UiElements/Badges";
import Buttons from "./pages/UiElements/Buttons";
import Images from "./pages/UiElements/Images";
import Videos from "./pages/UiElements/Videos";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";

// Other
import NotFound from "./pages/OtherPage/NotFound";
import { ScrollToTop } from "./components/common/ScrollToTop";
import { PATHS } from "./routes/paths";

// 🔐 PROTECTED ROUTE (ફક્ત લોગિન યુઝર્સ માટે)
const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const auth = useContext(AuthContext);
  const location = useLocation();

  if (!auth.isLoggedIn) {
    return <Navigate to={PATHS.SIGN_IN} state={{ from: location }} replace />;
  }

  return children;
};

// 🚫 PUBLIC ONLY ROUTE
const PublicOnlyRoute = ({ children }: { children: JSX.Element }) => {
  const auth = useContext(AuthContext);

  if (auth.isLoggedIn) {
    return <Navigate to={PATHS.DASHBOARD.ROOT} replace />;
  }

  return children;
};

export default function App() {
  const { token, user, login, logout } = useAuth();

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: !!token,
        token: token,
        user: user, 
        login: login,
        logout: logout,
      }}
    >
      <Router>
        <ScrollToTop />
        <Routes>
          {/* 🌐 1. PUBLIC WEBSITE ROOT */}
          {/* આ મેઈન લેઆઉટ ફક્ત હોમ, અબાઉટ વગેરે પેજ માટે છે */}
          <Route path={`${PATHS.HOME}*`} element={<MainLayout />} />

          {/* 🔑 2. AUTH ROUTES */}
          <Route
            path={PATHS.SIGN_IN}
            element={
              <PublicOnlyRoute>
                <SignIn />
              </PublicOnlyRoute>
            }
          />
          <Route
            path={PATHS.SIGN_UP}
            element={
              <PublicOnlyRoute>
                <SignUp />
              </PublicOnlyRoute>
            }
          />

          {/* 🔐 3. DASHBOARD (PROTECTED + NESTED) */}
          <Route
            path={PATHS.DASHBOARD.ROOT}
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            {/* Redirect /dashboard -> /dashboard/profile */}
            <Route index element={<Navigate to="profile" replace />} />

            {/* NESTED ROUTES: અહીં પાથ ફક્ત 'profile' લખવો, '/dashboard/profile' નહીં */}
            <Route path="profile" element={<UserProfiles />} />

            {/* ભવિષ્યના અન્ય ડેશબોર્ડ પેજીસ અહીં ઉમેરવા: */}
            {/* <Route path="calendar" element={<Calendar />} /> */}
            {/* <Route path="home" element={<Home />} /> */}
          </Route>

          {/* 🚫 4. ERROR HANDLING */}
          <Route path={PATHS.NOT_FOUND} element={<NotFound />} />
          <Route path="*" element={<Navigate to={PATHS.NOT_FOUND} replace />} />
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
}

// import { useContext } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";

// import SignIn from "./pages/AuthPages/SignIn";
// import SignUp from "./pages/AuthPages/SignUp";
// import AppLayout from "./layout/AppLayout";
// import { ScrollToTop } from "./components/common/ScrollToTop";
// import Home from "./pages/Dashboard/Home"; // જો જરૂર હોય તો અનકોમેન્ટ કરો
// import { AuthContext } from "./context/auth-context";
// import { useAuth } from "./hooks/auth-hook";
// import { MainLayout } from "./public/MainLayout";
// import NotFound from "./pages/OtherPage/NotFound";

// import Videos from "./pages/UiElements/Videos";
// import Images from "./pages/UiElements/Images";
// import Alerts from "./pages/UiElements/Alerts";
// import Badges from "./pages/UiElements/Badges";
// import Avatars from "./pages/UiElements/Avatars";
// import Buttons from "./pages/UiElements/Buttons";
// import LineChart from "./pages/Charts/LineChart";
// import BarChart from "./pages/Charts/BarChart";
// import Calendar from "./pages/Calendar";
// import BasicTables from "./pages/Tables/BasicTables";
// import FormElements from "./pages/Forms/FormElements";
// import Blank from "./pages/Blank";
// import UserProfiles from "./pages/UserProfiles";

// // --- 🔐 PROTECTED ROUTE COMPONENT ---
// // આ કમ્પોનન્ટ ચેક કરશે કે યુઝર લોગિન છે કે નહીં
// const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
//   const auth = useContext(AuthContext);
//   const location = useLocation();
//   //redirect to signin if not logged in, and preserve the location they were trying to go to
//   if (!auth.isLoggedIn) {
//     return <Navigate to="/signin" state={{ from: location }} replace />;
//   }
//   return children;
// };

// // --- 🚫 PUBLIC ONLY ROUTE COMPONENT ---
// // login user should not access signin/signup pages, so redirect to dashboard if already logged in
// const PublicOnlyRoute = ({ children }: { children: JSX.Element }) => {
//   const auth = useContext(AuthContext);

//   if (auth.isLoggedIn) {
//     return <Navigate to="/dashboard" replace />;
//   }
//   return children;
// };

// export default function App() {
//   const {
//     token,
//     login,
//     logout,
//     userId,
//     firstName,
//     lastName,
//     role,
//     permissions,
//     email,
//   } = useAuth();

//   return (
//     <AuthContext.Provider
//       value={{
//         isLoggedIn: !!token,
//         token,
//         userId,
//         firstName,
//         lastName,
//         email,
//         role,
//         permissions,
//         login,
//         logout,
//       }}
//     >
//       <Router>
//         <ScrollToTop />

//         <Routes>
//           {/* 🔑 AUTH PAGES (ફક્ત બહારના યુઝર્સ માટે) */}
//           <Route
//             path="/signin"
//             element={
//               <PublicOnlyRoute>
//                 <SignIn />
//               </PublicOnlyRoute>
//             }
//           />
//           <Route
//             path="/signup"
//             element={
//               <PublicOnlyRoute>
//                 <SignUp />
//               </PublicOnlyRoute>
//             }
//           />

//           {/* 🔐 DASHBOARD (માત્ર લોગિન યુઝર્સ માટે) */}
//           <Route
//             path="/dashboard/*"
//             element={
//               <ProtectedRoute>
//                 <AppLayout />
//               </ProtectedRoute>
//             }
//           />

//            {/* Dashboard Layout */}
//            <Route element={<AppLayout />}>
//              <Route index path="/" element={<Home />} />
//              <Route path="/profile" element={<UserProfiles />} />
//              <Route path="/calendar" element={<Calendar />} />
//              <Route path="/blank" element={<Blank />} />

//              <Route path="/form-elements" element={<FormElements />} />

//              <Route path="/basic-tables" element={<BasicTables />} />

//              <Route path="/alerts" element={<Alerts />} />
//              <Route path="/avatars" element={<Avatars />} />
//              <Route path="/badge" element={<Badges />} />
//              <Route path="/buttons" element={<Buttons />} />
//              <Route path="/images" element={<Images />} />
//              <Route path="/videos" element={<Videos />} />

//              <Route path="/line-chart" element={<LineChart />} />
//              <Route path="/bar-chart" element={<BarChart />} />

//            </Route>

//            {/* Auth Layout */}
//            <Route path="/signin" element={<SignIn />} />
//            <Route path="/signup" element={<SignUp />} />

//            {/* Fallback Route */}
//            <Route path="*" element={<NotFound />} />

//          <Route path="*" element={<NotFound />} />
//         </Routes>
//       </Router>
//     </AuthContext.Provider>
//   );
// }
