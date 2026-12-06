import './Button.css'

const MsgAlerte = () =>{
    alert('Bienvenue sur mon portfolio')
}
const Btn = ()=>{
    return (
        <button onClick={MsgAlerte}> Cliquer pour découvrir mon protfolio</button>
    )
};
export default Btn;