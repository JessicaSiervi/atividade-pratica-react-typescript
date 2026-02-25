import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import { Home } from './pages/home'
import { CadastrodeContato } from './pages/connecthub'
import { ControleDeGastos } from './pages/moneyflow'
import { TaskMaster} from './pages/taskmaster'
import { Menu } from './components/navbar'
import { useEffect, useState } from 'react'
export function App() {
    return (
        <BrowserRouter>
            <Menu />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/taskmaster' element={< TaskMaster />} />
                <Route path='/connecthub' element={< CadastrodeContato />} />
                <Route path='/moneyflow' element={<ControleDeGastos />} />
                
            </Routes>
        </BrowserRouter>
    )
}