import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
const StudentDashboard = React.lazy(() => import("./components/StudentDashboard"))
const Header = React.lazy(() => import("./components/Header"))
const Login = React.lazy(() => import("./components/Login"))
const Register = React.lazy(() => import("./components/SignUp"))
const Problems = React.lazy(() => import("./components/Problems"))
const ProductDescription = React.lazy(() => import("./components/ProblemDescription"))
const AdminDashBoard = React.lazy(() => import("./components/AdminDashBoard"))
const ManageProblems = React.lazy(() => import("./components/ManageProblems"))
const NotFound = React.lazy(() => import("./components/NotFound"))
const AddProblems = React.lazy(() => import("./components/AddProblems"))
import FollowCursor from "./components/FollowCursor";

const App = () => {
  return (
    <div className="min-h-screen min-w-screen bg-[#F7F5F5]">
      <FollowCursor color="#323232a6" zIndex={9999} />
      <Suspense fallback={<div>Loading...</div>}>
        <Header />
        <Routes>
          <Route path="/admin" element={<AdminDashBoard />} />
          <Route path="/studash" element={<StudentDashboard />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Register />} />
          <Route path="/question-description" element={<ProductDescription />} />
          <Route path="/manageprob" element={<ManageProblems />} />
          <Route path="/addprob" element={<AddProblems />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App