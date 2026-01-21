import { useState } from "react";

import Header from "./components/Header"
import { Input } from "./components/Input"
import { Result } from "./components/Result"

const userInputs = {
  initialInvestment: 10000,
  annualInvestment: 500,
  expectedReturn: 5.5,
  duration: 2,
}

function App() {
  const [userInput, setUserInput] = useState(userInputs);

  function handleChange(inputIndicator, newValue) {
    setUserInput((prev) => {
      const updatedValues = {
        ...prev,
        [inputIndicator]: +newValue,
      }
      return updatedValues;
    })
  }

  return (
    <>
      <Header />
      <Input
        onChange={handleChange}
        userInput={userInput}
      />
      {userInput.duration > 0 &&
      <Result userValue={userInput}/>
      }
      {userInput.duration <=0 &&
        <p className="center">Please enter a valid duration!!!</p>
      }
    </>
  )
}

export default App
