import {useState} from 'react';
import BoutonAction from './BoutonAction';

export default function ParentCallBack(){
    // 1. Le Parent gère l'état
    const [score, setScore] = useState<number>(0);

    // 2 . Le parent définit l'action à exécuter
    const augmenterScore = () => {
        setScore(score + 10);
    };

    return (
        <div className="p-8 bg-slate-900 text-white space-y-4">
            <p className = "text-2xl font-bold text-white">Score actuel : {score}</p>

            {/* 3. Le parent transmet la fonction 'augmenterScore' à l'Enfant via la prop 'onClickAction' */}

            <BoutonAction
            libelle="+10 Points"
            onClick = {augmenterScore}>

            </BoutonAction>
        </div>
    );
}