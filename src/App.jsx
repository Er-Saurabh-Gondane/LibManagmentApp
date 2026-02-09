import React from 'react'
import Home from './pages/Home.jsx'
import { Routes,Route } from 'react-router-dom'
import BrowseBooks from './pages/BrowseBooks.jsx'



function App() {
  return (
    <div >
      <Routes>
         <Route path='/' element={ <Home />} />
         <Route path='/browse' element={ <BrowseBooks />}/>
      </Routes>
      
    
    </div>
  )
}

export default App