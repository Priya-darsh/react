import React, {useState} from "react";
import '../index.css';

const Formtask = ({closeForm}) => {
const handleSubmit =(e) =>{
    e.preventDefault();
    setShowMsg(true);
    setTimeout(()=>{
        setShowMsg(false);
    },2500);
}
return (
    <div className="popup">
        <p className="hider" onClick={closeForm}>X</p>
        <form onSubmit={handleSubmit}>

            <label> User name</label>
            <input type="text" name="User name" required />
            <br/>
            <label>password</label>
            <input type="password" name="password" required /> <br/>
            <button> Submit</button>
        </form>
        {showMsg &&(
            <div className="msg-box">
                <p>Login Successfully</p>
                </div>
        )}
    </div>
)
}
export default Formtask()