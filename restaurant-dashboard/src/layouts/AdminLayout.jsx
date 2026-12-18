
import React, { useState } from "react";
import "../App.css";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import TabletNavbar from "../components/TabletNavbar";
import More from "../pages/More";

function AdminLayout() {
  const [pageTitle, setPageTitle] = useState("Dashboard");

  return (
    <div className="min-h-screen bg-gray-100 mb-10">
      <Sidebar setPageTitle={setPageTitle} className="hidden lg:block" />
      <div className="w-full min-w-0 lg:ml-62.5 lg:w-[calc(100%-250px)]">
        <Navbar title={pageTitle} />
        <TabletNavbar  />
        <div className="flex min-h-[calc(100vh-80px)] flex-col">
          <main className="w-full flex-1 px-3 py-4 sm:px-4 md:px-6 md:py-6">
            <Outlet />
          </main>
          <Footer setPageTitle={setPageTitle} className = "block sm:hidden" />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
