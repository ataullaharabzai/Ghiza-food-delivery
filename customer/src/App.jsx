import "./index.css";
import { Route, Routes, Navigate } from "react-router-dom";
import Layout from "./Layout/Layout";
import AuthLayout from "./Layout/AuthLayout";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import OTP from "./pages/OTP";
import Home from "./pages/Home";
import Restaurant from "./pages/Restaurant";
import Orders from "./pages/Orders";
import Wallet from "./pages/Wallet";
import Favorite from "./pages/Favorite";
import SimpleLayout from "./Layout/SimpleLayout";
import SingleFood from "./pages/SingleFood";
import SingleRestaurant from "./pages/SingleRestaurant";
import Profile from "./pages/Profile";
import Settings from './pages/Settings'
import Cart from "./pages/Cart";
import OrderDetails from "./pages/OrderDetails";
import Notifications from "./pages/Notifications";
import NonHeadLayout from "./Layout/NonHeadLayout";
import Address from "./pages/Address";
import Checkout from "./pages/Checkout";
import ChangePassword from "./pages/ChangePassword";
import { useEffect, useState } from "react";
import { useAuth } from "./contexts/AuthContext";

function App() {
  const [currentUser, setCurrentUser] = useState({})
  const {user} = useAuth()

  useEffect(() => {
    setCurrentUser(user)
  }, [])

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<Navigate to={currentUser ? "/home" : "/signup"} replace />}
        />

        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/orders" element={<Orders />} />
        </Route>

        <Route element={<NonHeadLayout />}>
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile user={currentUser} />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/address" element={<Address />} />
          <Route path="/checkout/:mode?" element={<Checkout />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/single-restaurant/:id" element={<SingleRestaurant />} />
          <Route path="/single-food/:id" element={<SingleFood />} />
        </Route>

        <Route element={<SimpleLayout />}>
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/order-details" element={<OrderDetails />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/otp" element={<OTP />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
