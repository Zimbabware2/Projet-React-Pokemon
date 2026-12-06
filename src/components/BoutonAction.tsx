type BoutonActionProps = {
    libelle: string;
    onClick : () => void; // void : Type d'une fonction qui ne retourne rien

};

export default function BoutonAction({libelle, onClick} : BoutonActionProps)
{
    return (
        <button
        onClick={onClick}
        className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded lg: font-medium cursor-pointer transition-colors">
        {libelle}
        </button>
    );
}
