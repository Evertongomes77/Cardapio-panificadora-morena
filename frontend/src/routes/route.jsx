import {Route,Routes} from 'react-router-dom';
import Cardapio from '../pages/cardapio';


function Rotas(){
    return(
        <Routes>
            <Route path='/' element={<Cardapio />} />
        </Routes>
    )
}


export default Rotas;