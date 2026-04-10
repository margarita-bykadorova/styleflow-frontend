import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isLoggedIn } = React.useContext(AuthContext)
  const location = useLocation();

  if (!isLoggedIn) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          message: "Please log in first",
          from: location,
        }}
      />
    )
  }

  return <Outlet />
}
