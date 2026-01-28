import React, {useState} from 'react'

function ArrayStateHook() {
    let [digits, setDigits]= useState([]);

  return (
    <table border="1" align="center">
      <thead>
        <tr>
            <th>ID</th>
            <th>Value</th>
        </tr>
      </thead>

      <tbody>
        {digits.length?
         digits.map(digit=>(<tr key={digit.id}>
            <td>{digit.id}</td>
            <td>{digit.value}</td>
         </tr>)):
         null
        }
      </tbody>
      <tfoot>
        <tr>
            <td colSpan="2">
                <button onClick={()=>setDigits([...digits, {id:digits.length, value:Math.floor(Math.random()*10)+1}])}>Add Digit</button>
            </td>
        </tr>
      </tfoot>
    </table>
  )
}

export default ArrayStateHook
