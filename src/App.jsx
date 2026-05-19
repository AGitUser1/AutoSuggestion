import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css';
import AutoSuggestion from './components/AutoSuggestion';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <h1>Hello from react app</h1> */}
    <AutoSuggestion/>
     </>
  )
}

export default App
