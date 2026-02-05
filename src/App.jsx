import { HashRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Love from './pages/Love.jsx'
import './App.css'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/love" element={<Love />} />
      </Routes>
    </HashRouter>
  )
}
