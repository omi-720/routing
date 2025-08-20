import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import DashboardLayout from "./components/DashboardLayout";
import Profile from "./components/Profile";
import StudentsList from "./components/StudentsList";
import StudentDetails from "./components/StudentDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./components/Home";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login setUser={setUser} />} />

      {/* Protected routes */}
      <Route
  path="/dashboard/*"
  element={
    <ProtectedRoute user={user}>
      <DashboardLayout user={user} setUser={setUser} />
    </ProtectedRoute>
  }
>
  <Route path="profile" element={<Profile user={user} />} />
  <Route path="students" element={<StudentsList />} />
  <Route path="students/:id" element={<StudentDetails />} />
</Route>

    </Routes>
  );
}
