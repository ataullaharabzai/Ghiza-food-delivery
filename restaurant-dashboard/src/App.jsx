import "./index.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Menu from "./pages/Menu";
import Login from "./pages/Login";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Discounts from "./pages/Discounts";
import Users_roles from "./pages/User_roles";
import Restaurants from "./pages/Restaurants";
import Reviews from "./pages/Reviews";
import Payouts from "./pages/Payouts";
import Settings from "./pages/Settings";
import More from "./pages/More";
import OrderDetails from "./components/OrderDetails";
import Profile from "./pages/Profile";
import RegisterRestaurant from "./pages/RegisterRestaurant";

function App() {

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/register-restaurant" element={<RegisterRestaurant />} />

          <Route element={<AdminLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/order-details" element={<OrderDetails />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/discounts" element={<Discounts />} />
            <Route path="/users_roles" element={<Users_roles />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/payouts" element={<Payouts />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/more" element={<More />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
