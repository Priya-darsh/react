import { useState } from 'react';


function Statehandling() {

    const [count, setCount] = useState(0);
    const [psw, setPsw] = useState('');

    const [input, setInput] = useState({
        name: 'hello ',
        email: 'enter email'
    })

    const { name, email } = input;
    const handleClick = () => {
        setCount((prev) => prev + 1)
    }
    const handleInputChange = (e) => {
        setInput((prev) => ({ ...prev, [e.target.name]: e.target.value }))
        console.log(input);
    }
    return (
        <div>
            <input type='text' value={psw} onChange={(e) => setPsw(e.target.value)} />
            <p>password: {psw}</p>

            <input placeholder='name..' value={input.name} name="name" onChange={handleInputChange} />

            <input placeholder='email..' value={input.email} name="email" onChange={handleInputChange} />
            <button onClick={handleClick}>{name}</button>
            <button onClick={handleClick}>{email}</button>

        </div>
    );
}

export default Statehandling;