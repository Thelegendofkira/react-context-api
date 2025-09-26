import React from "react";
import { useState,createContext,useContext } from "react";
import Login from "./Login";
import AppBar from "./AppBar";
import Home from "./Home";
 export const Authcontext=createContext(undefined);

 export function AuthSystem(){
    const [username,setusername]=useState('');
    const [isloggedin,setisloggedin]=useState(false);
    const [usecontextapi,setusecontextapi]=useState(false);

    function login(username){
        setusername(username);
        setisloggedin(true);
    }
    function logout(){
        setusername('');
        setisloggedin(false);
    }

    const contextvalue=usecontextapi ?{username,isloggedin,login,logout}:undefined;
    return(
        <Authcontext.Provider value={contextvalue}>
            <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}}>
                <AppBar username={username} isloggedin={isloggedin} logout={logout}/>
                <div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",backgroundColor: '#f0f0f0'}}>
                    <div style={{fontSize:"16px",height:"40px",paddingTop:"auto"}}>
                        <input id="use-context-api" type="checkbox" checked={usecontextapi} onChange={(e)=>setusecontextapi(e.target.checked)} />
                        <label htmlFor="use-context-api" >Use Context Api{usecontextapi?"on":"off"}</label>
                    </div>
                </div>
                <main>
                    {isloggedin ?( <Home/> ):(<Login login={login}/>)}
                </main>
            </div>
        </Authcontext.Provider>
    )

 }