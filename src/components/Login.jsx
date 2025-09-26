import React,{useState,useContext} from 'react';
import { Authcontext } from './AuthSystem';

export default function Login({login:proplogin}){
    const [username,setusername]=useState('');
    const contextvalue=useContext(Authcontext);

    const handlelogin=()=>{
        if(contextvalue?.login){
            contextvalue.login(username);
        }
        else if(proplogin){
            proplogin(username);
        }
        setusername('');
    };
    return(
        <div style={{display:"flex",flexDirection:"column",gap:'16px',maxWidth:"300px",margin:"0 auto"}}>
            <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
                <label htmlFor="username" style={{fontSize:"16px",fontWeight:"bold"}}>username</label>
                <input type="text" id="username" value={username} onChange={(e)=>{setusername(e.target.value)}} placeholder='Enter username' style={{padding:"8x",borderRadius:"4px",border:"1px solid #ccc"}}/>
            </div>
            <button onClick={handlelogin}
            style={{
                backgroundColor:'#3f98b5',
                color:"white",
                border:"1px solid black",
                padding:"8px 16px",
                borderRadius:"4px",
                cursor:'pointer'
            }}> 
                Login
            </button>
        </div>
    )
}