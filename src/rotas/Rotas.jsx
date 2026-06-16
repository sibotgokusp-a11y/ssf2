import {BrowserRouter, Routes, Route} from 'react-router-dom'
import {Inicio} from '../paginas/Inicio'

export function Rotas(){
    return(
        <BrowserRouter>    
            <Routes>
                <Route path='/' element={ <Inicio /> } />
            </Routes>
        </BrowserRouter>
    )
}