import "./App.css"
import {useState} from 'react'


function App() {

  const [count,setCount]=useState(0)
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  const [formData,setFormData]=useState({
    email:"",
    password:""
  })
  const handleEmail=(event)=>{
    setEmail(event.target.value)
  }
  const handlePassword=(event)=>{
    setPassword(event.target.value)
  }

  const handleIncrement=()=>{
    setCount(count+1)
   //setCount((prevCount)=>prevCount+1)
    console.log(count)
  }
   //onClick
   const handleChange=(event)=>{
    setFormData({
      ...formData,
      [event.target.name]:event.target.value

    })
    //console.log(event.target.name)
    //console.log(event.target.value)
   }
   const handleSubmit=()=>{
    event.preventDefault();
    alert(`Email:${formData.email} \n Password:${formData.password}\n"You are logged in"`)

   }
  const handleClick=(name)=>{
    alert("hello "+name);

    console.log("Login successfully")
    //alert("YOu clicked the button")
  }
  return (
   <div>
  
    
    <form onSubmit={handleSubmit}>
      <input type="email" name="email" placeholder="enter your email" onChange={handleChange}></input>
    <input type="password" name="password" placeholder="enter your password" onChange={handlePassword}></input>
    <button onClick={()=>handleClick("charitha")}>Login</button>


    </form>
  
    <p>{count}</p>
    <button onClick={()=>handleIncrement(count)}>Increment</button>
        </div>
      )

}
export default App
