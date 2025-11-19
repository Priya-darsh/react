import { useState } from "react";  
import './index.css';
import Card from './Components/card';
import Counter from './Componets/counter';
import pharmacy from './assets/img/pharmacy.webg'
function App(){
    const [count,Setcount]=useState(0);
    const [name,setName]=useState('Hello');
    const [email,setEmail]=useState('enter email');
    const cardDetails = {
        title:"Medicine",
        description:"img elements must have an prop, either with meaningful text, or an empty string",
        src:pharmacy,
    }
    const handledbChange=(e)=>{
        console.log(e.target.value)
        const{value}=e.target;
        setEmail(value);
    }
    const handleClick = ()=>{
        console.log(e.target.value);
        const{value}=e.target;
        setName(value);
    }
    return{
        <div>
        <p>{email}</p>
        <input placeholder='name..' value={email}onChange={(e)=>setEmail(e.target.value)}/>
        <input placeholder='name..' value={email}onChange={(e)=>setEmail(e.target.value)}/>
        <button onClick={handleClick}>{name}</button>
        <Counter/>
        {
            /*<Card myCard={cardDetails}/>
            <card myCard={cardDetail}/>*/
        }
        </div>
        );
    }
    export default App;

    }
}