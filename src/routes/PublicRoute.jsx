import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function PublicRoute() {
  const { isLoggedIn } = React.useContext(AuthContext)

  if (isLoggedIn) {
    return <Navigate to="/pages" replace />;
  }

  return <Outlet />;
}
