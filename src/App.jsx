import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Button from './components/Button.jsx';
import GuessNumber from './components/GuessNumber.jsx'
import RegisterForm from './components/RegisterForm.jsx'
import Counter from './components/Counter.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='App'>
      <RegisterForm />
      <Button />
      <GuessNumber />
      <Counter />
    </div>
  )
}

export default App
