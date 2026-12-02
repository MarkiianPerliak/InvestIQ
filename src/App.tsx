import './App.css'
import { Suspense } from "react"
import { lazy } from 'react';
import { Route, Routes } from "react-router-dom"
import { PrivateRoutes } from "./components/routes/Private";
import { RestrictedRoutes } from "./components/routes/Restricted";

const Registration = lazy(() => import("./components/pages/Registration/Registration"))
const Dashboard = lazy(() => import("./components/pages/Dashboard/Dashboard"))
const Transactions = lazy(() => import("./components/pages/Transactions/Transactions"))

function App() {
  return (
    <>
      <Suspense>
      <Routes>
        <Route path="/" element={<RestrictedRoutes><Registration /></RestrictedRoutes>} />
        <Route path="/dashboard" element={<PrivateRoutes><Dashboard /></PrivateRoutes>} />
        <Route path="/transactions" element={<PrivateRoutes><Transactions /></PrivateRoutes>} />
      </Routes>
      </Suspense>
    </>
  )
}

export default App
