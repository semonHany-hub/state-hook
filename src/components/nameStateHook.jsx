import React, {useState} from 'react'

function NameStateHook() {
    let [name, setName]=useState({firstName:"semon", lastName:"hany"});

  return (
    <>
        <form>
        <input type="text" placeholder="firstName" onChange={(e)=>setName(prevName=>({...prevName, firstName: e.target.value}))}/>
        <input type="text" placeholder="lastName" onChange={(e)=>setName(prevName=>({...prevName, lastName: e.target.value}))}/>
        </form>

        <h3>
            {name.firstName}.{name.lastName}
        </h3>
    </>
  )
}

export default NameStateHook
