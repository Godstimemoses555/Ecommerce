import { Home } from 'lucide-react'
import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import MainPage from './Pages/Mainpage'
import StorePage from './Pages/Storepage'
import Detail from './Pages/Detail'
import Detailsec from './Components/Detailsec'
import Cart from './Pages/Cart'




const App = () => {
  return (
   
    <Router>
      <Routes>
      <Route path='' element={<MainPage/>}/>
      <Route path='/storepage' element={<StorePage/>}/>
      <Route path='/detail' element={<Detail/>}/>
      <Route path='/Detailsec' element={<Detailsec/>}/>
      <Route path='/Cart' element={<Cart/>}/>
       
      </Routes>
    </Router>
  )
}

export default App