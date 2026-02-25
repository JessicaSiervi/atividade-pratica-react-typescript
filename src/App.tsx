import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import { Home } from './pages/home'
import { CadastrodeContato } from './pages/connecthub'
import { ControleDeGastos } from './pages/moneyflow'
import { TaskMaster} from './pages/taskmaster'
import { Menu } from './components/Navbar'
import { useEffect, useState } from 'react'
export function App() {
    return (
        <BrowserRouter>
            <Menu />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/todolist' element={< TaskMaster />} />
                <Route path='/cadastro-de-contato' element={<CadastrodeContato />} />
                <Route path='/controle-de-gastos' element={<ControleDeGastos />} />
                
            </Routes>
        </BrowserRouter>
    )
}