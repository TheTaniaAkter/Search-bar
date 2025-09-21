
import './App.css'
import { Routes,Route } from 'react-router-dom'
import Service from './components/pages/Service'
import About from './components/pages/About'
import Home from './components/pages/Home'
import RootLayouts from './components/layouts/RootLayouts'
function App() {
 

  return (
    <>
  <Routes>
    <Route  path="/" element={<RootLayouts />}>

 <Route index element={<Home />} />
     <Route path="about" element={<About />} />
       <Route path="service" element={<Service/>} />


    </Route>
  </Routes>
    </>
  )
}

export default App
