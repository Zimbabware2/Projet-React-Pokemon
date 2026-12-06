const BadgePokemon = ({nom, niveau = 1}: {nom: string; niveau ?: number})=>{
    return(
        <div className="p-4 bg-slate-800 text-white rounded-x1 border border-slate-700">
            <h3 className="text-lg font-bold text-yellow-400">{nom}</h3>
            <div className="text-sum text-slate-300">Niveau : {niveau !== undefined ? (
                <p className="text-sm text-slate-300">Niveau : {niveau}</p>
            ) : (
            <p className="text-sm text-slate-500 italic">Niveau inconnu</p>
            )}
            </div>
        </div>
    );
}

export default BadgePokemon;