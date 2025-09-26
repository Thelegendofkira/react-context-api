import { Authcontext } from "./AuthSystem";
import { useContext } from "react";
export default function AppBar({username:propusername,isloggedin:proploggedin,logout:proplogout}){
    const contextvalue=useContext(Authcontext);
    const displayusername=contextvalue?.username??propusername;

    const displayisloogedin=contextvalue?.isloggedin??proploggedin ;

    const handlelogout=contextvalue?.logout??proplogout;
    return(
        <div style={
            {
            backgroundColor: '#3f98b5',
            color:"white",padding:"16px",
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center"
            }
        }>
            <h1 style={{fontSize:"20px",fontWeight:"bold"}}>Auth System Demo</h1>
            {displayisloogedin ?(
                <div>
                    <span>Welcome {displayusername}</span>
                    <button onClick={handlelogout} style={{
                        backgroundColor:"white",
                        color:'#3f51b5',
                        border:"none",
                        padding:"8px 16px",
                        borderRadius:"4px",
                        cursor:"pointer"

                    }}>Logout</button>
                </div>
            ):(<span>Not logged in</span>)}
        </div>
    )

}