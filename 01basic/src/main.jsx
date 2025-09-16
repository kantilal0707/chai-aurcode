
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import React from 'react'
/*function MyApp () {
    return (
        <div>
            <h1>Hello World</h1>
            <p>This is my first React App</p>   
        </div>
    )
}
const ReactElement =  ReactDOM.createRoot(
    'a',
    {href:'https://google.com', target:"_blank"},
    'click me to visit google'
)
    

const anotherElement =(
    <a href="https://goole.com">visit google</a>
)*/
createRoot(document.getElementById('root')).render(
 
   <App/>
  
)
