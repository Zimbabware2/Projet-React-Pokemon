import {useState} from 'react';
import {NavLink} from 'react-router-dom';

export function Nav(){
    const[isOpen, setIsOpen] = useState(false);

    return(
        <nav className="bg-slate-900 text-whitep-4">
            <div className="flex justify-between items-center">
             <span className = "font-bold text-rose-500">MonApp</span> 
             
            {/* Menu Ecran Large */}
             <div className="hidden md:flex gap-6" >
                <NavLink to ="/" className="text-amber-50">Accueil</NavLink>
                <NavLink to="/about" className="text-amber-50"> A propos</NavLink>
                <NavLink to="/pokemons" className="text-amber-50"> Pokémons</NavLink>
                <NavLink to="/capture" className="text-amber-50"> Capture</NavLink>
            </div>  

            {/* Bouton Burger Mobile */}
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden  text-amber-50"> {/*inverse isOpen */}
               {isOpen ? "X" : "≡"}
            </button>
            </div>
            
            {/* Menu Déroulant Mobile*/}
            {isOpen && (
                <div className="md:hidden flex flex-col gap-2 mt-3 pt-3 border-t border-slate-800">
                    <NavLink to="/" onClick = {() => setIsOpen(false)} className="text-amber-50">Accueil</NavLink>{/*inverse isOpen */}
                    <NavLink to="/about" onClick = {() => setIsOpen(false)} className="text-amber-50">A propos</NavLink>
                    <NavLink to="/pokemons" onClick = {() => setIsOpen(false)} className="text-amber-50">Pokémons</NavLink>
                    <NavLink to="/capture" onClick = {() => setIsOpen(false)} className="text-amber-50"> Capture</NavLink>
                </div>
            )}
        
        </nav>
    )
}