import { useState } from 'react'
import About from './components/About'
import Login from './components/Login'
import Profile from './components/Profile'
import Register from './components/Register'
import Contactus from './components/Contactus'
import './App.css'
import { BrowserRouter as Router,Routes,Route }from 'react-router-dcm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
        <div className="heading">Heading</div>
        <div className="content" >
         <Sidebar />
         <Routes>
          <Route path = "/" element={<About />} />
          <Route path = "/login" element={<Login />} />
          <Route path = "/profile" element={<Profile />} />
          <Route path = "/register" element={<Register />} />
          <Route path = "/contactus" element={<Contactus />} />



         </Routes>


        <ul className="sidebar">
        <li>About us</li>
        <li>Dashboard</li>
        <li>Register</li>
        <li>Login</li>
        <li>Contack us</li>
      </ul>
    </div>
  )
}

export default App
