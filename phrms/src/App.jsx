import './App.css'
import { Route,Routes } from 'react-router-dom'
import Dashbord from './comp/Dashbord'
import InventoryManagements from './comp/InventoryManagements'
import DailySales from './comp/DailySales'
import Navbar from './comp/Navabar'


function App() {
  return (
    <div className="flex min-h-screen">
      <Navbar/>
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashbord />}/>
          <Route path='/invnt' element={<InventoryManagements />}/>
          <Route path='/Dailys' element={<DailySales />}/>
        </Routes>
      </main>
    </div>
  )
}

export default App
