import { useCallback, useEffect, useState,useRef } from "react"

function App() {
  
  let [length,setLength]  = useState(8)
  let [number,setNumber] = useState(false)
  let [spChar,setSpChar] = useState(false)
  let [password,setPassword] = useState("")
 
//use Ref hook


  let passwordgenerator = useCallback(()=>{
    let pass = ""
    let strg = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(number){
      strg+="0123456789"
    }
    if(spChar){
      strg+="!@#$%^&*()_+[]{}|;:,.<>?/"
    }
    for(let i=1;i <=length;i++){
      let char= Math.floor(Math.random() * strg.length + 1)
      pass+= strg.charAt(char)
    }
    setPassword(pass)
  },[length,number,spChar,setPassword]
    ,[length,number,spChar])
  useEffect(()=>{
    passwordgenerator()
  },[length,number,spChar,passwordgenerator])
 
  const passwordRef = useRef(null)
  let copypasswordToclipboard = useCallback(()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,50)
    window.navigator.clipboard.writeText(password)
  },[password])
  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700"><h1 className="text-white text-center my-4 ">Password Generator</h1> 
       <div className="flex shadow rounded-lg overflow-hidden mb-10"><input 
       className="outline-none w-full py-1 px-3"
       type="text"
       value={password}
       placeholder="Password"
       readOnly
       ref={passwordRef}       />
       <button className="bg-blue-800 text-white px-3 py-0.5 shrink-0 " onClick={copypasswordToclipboard}>Copy</button>
       </div>
      <div className="flex text-sm gap-x-2">
      <div className="flex items-center gap-x-1">
        <label >Length: {length}</label>
       <input 
      className="cursor-pointer"
      type="range" 
      min={8}
      max={50}
      value={length}
      onChange={(e)=>{setLength(e.target.value)}}
      /> 
      
      
      <input 
      className="cursor-pointer"
      defaultChecked={number}
      type="checkbox"
      onChange={()=>{
        setNumber((pre)=> !pre)
      }}
      /> 
      <label >Numbers</label>
      <input 
      className="cursor-pointer"
      defaultChecked={spChar}
      type="checkbox"
      onChange={()=>{
        setSpChar((prev)=> !prev)
      }}
      /> 
      <label >Special char</label>
      </div>
      </div>
      </div>
    </>
  )
}

export default App
