import Counter from "./counter";
import Batsman from "./Batsman";
import "./App.css";

function App() {
  function handleClick() {
    alert("I am Clicked");
  }

  const handleClick3 = () => {
    alert("I am Most Preferred Clicked Method");
  };

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <h3>Vite + React</h3>

      <Batsman></Batsman>
      <Counter></Counter>

      {/* <button onclick='handleClick()'>Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>
      <button
        onClick={function handleClick2() {
          alert("I am Clicked 02"); //---Not Preferred This Method
        }}
      >
        Click Me 2
      </button>
      <button onClick={handleClick3}>Click Me 3</button>
      <button onClick={() => alert("I am Clicked 4")}>Click Me 4</button>
      <button onClick={() => handleAdd5(10)}>Click Me 5</button>
    </>
  );
}

export default App;
