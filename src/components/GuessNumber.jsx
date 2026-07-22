import { useState } from "react";

function GuessNumber() {
    const [userGuess, setUserGuess]= useState('');
    const [result, setResult] = useState('');
    function handleClick() {
        let randomNum = Math.floor(Math.random() * 3) + 1;
        if (Number(userGuess)===randomNum){
            setResult(`You win! The random number was ${randomNum}`);
        }
        else{
            setResult(`You lose! The random number was ${randomNum}`);
        }
    }
    return (
    <div className="Guess-number">
        <h2>Guess a number between 1 and 3</h2>
        <input type="number" min="1" max="3"
         value={userGuess} onChange={(e)=>setUserGuess(e.target.value)} />
      <button onClick={handleClick}>Guess</button>
      <p>{result}</p>
    </div>
  );
}

export default GuessNumber;
