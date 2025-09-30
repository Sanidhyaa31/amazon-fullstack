import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios'
// import faUser from 'react-icons/faUser' 
function Login({setLogin}){
    
const [name,setName]=useState('');
const[email,setEmail]=useState('');
const[password,setPassword]=useState('');
const[phone,setPhone]=useState('');
const[user,setUser]=useState([]);

const navigate = useNavigate();
function handleSubmit(e) {
    e.preventDefault();
    //data backend tak jane k liye 
    //axios ka use karte h
    //axios do tarike se data bhejta h get and post
    //get request me url mei hi data cahla jata hai
    //post request mei data body me jata hai
    //axios.post(url,data)
    //axios.get(url)
const ans= axios.post(
'http://localhost:8000/api/register',
{
name, email,password, phone,
});
console.log("data aa gya",ans.data);
setUser(ans.data);

//save a token in local storage(token fetch from backend)
localStorage.setItem('token',ans.data.token);
alert('form submitted successfully')
}



return(

<>
<form className="m-10 p-10 border-2 border-blue-500 rounded-lg flex flex-col"
onSubmit={handleSubmit}>
<input type="text"
value={name}
onChange={(e)=>setName(e.target.value)}
className="border-2 border-blue-500 p-2 m-2"
placeholder="Enter your name"
/> 

<input type="email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="border-2 border-blue-500 p-2 m-2"
placeholder="Enter your email"
/> 

<input type="password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="border-2 border-blue-500 p-2 m-2"
placeholder="Enter your password"
/>
{/* <faUser/> */}

<input type="phone"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
className="border-2 border-blue-500 p-2 m-2"
placeholder="Enter your phone no"
/>

<input type="profilephoto"
value={profiephoto}
onChange={(e)=>setProfile(e.target.value)}
className="border-2 border-blue-500 p-2 m-2"
placeholder="Enter your profilephoto"
/>





<button className="bg-blue-500 text-white p-2 m-2 rounded-lg" type="submit">
    Submit
</button>

</form>

</>

)
}
 export default Login
