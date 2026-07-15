import { useState } from 'react'
import './App.css'

function TopBread() {
return <div className="top-bread">Top Bread</div>;
}

function Tomato() {
return <div className="tomato">Tomato</div>;
}

function Meat() {
return <div className="meat">Meat</div>;
}

function Lettuce() {
return <div className="lettuce">Lettuce</div>;
}

function BaseBread() {
return <div className="base-bread">Base Bread</div>;
}

function App() {
  const [showTomato, setShowTomato] = useState(true);
  const [showMeat, setShowMeat] = useState(true);
  const [showLettuce, setShowLettuce] = useState(true);
 

  return (
    <div>
      <h2>ACA Burger</h2>

      <label>
        <input
        type= "checkbox"
        checked={showTomato}
        onChange={() => setShowTomato(!showTomato)}
        />
        Tomato
      </label>

       <label>
        <input
        type= "checkbox"
        checked={showMeat}
        onChange={() => setShowMeat(!showMeat)}
        />
        Meat
      </label>

      <label>
        <input
        type= "checkbox"
        checked={showLettuce}
        onChange={() => setShowLettuce(!showLettuce)}
        />
        Lettuce
      </label>

      <div className='burger'>
        <TopBread />
        {showTomato && <Tomato />}
        {showMeat && <Meat />}
        {showLettuce && <Lettuce />}
        <BaseBread />
      </div>

    </div>
  );

}

export default App;
