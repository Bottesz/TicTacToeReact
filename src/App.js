import { useState } from "react"
import './App.css';
import Jatekter from './components/Jatekter';

function App() {
  /*const lista=["O","X","","X","","X","","X",""];*/
  //állapot kezelés reacttal useState hook, statekkel kezeljuk az allapotot

  const [lista, setLista] = useState(["", "", "", "", "", "", "", "", ""])
  //useState hoog egy függvény, aminek értéke egy kételemű lista
  //a lista első elemenek az értéke a változó, második pedig
  //a változót beállító függvény
  //a változó értékét mindig csak beállító függvénnyel lehet megváltoztatni.


  const [allapot,setAllapot] = useState("X")
  const [lepes,setLepes] = useState(1)
  function katt(index) {
   
    // a statek változtatása
    // 1. elmentem az aktiuális állapotot
    // 2. módosítom a mentett változót
    // 3. frissitem a statet az uj ertekkel

   

    const sl = [...lista];
    sl[index] = allapot;
    let sa = allapot;
    if (sa == "X") {
      setAllapot("O")
    } else {
      setAllapot("X")
    }


    setLista([...sl])
    let sv=lepes
    sv++;
    setLepes(sv)
    
  }

  
  return (
    <div className="App">
      <header className="App-header">
        <h1>Tictactoe</h1>
      </header>
      <article>
        <Jatekter lista={lista} katt={katt} />
        {/*irasd ki, hogy hanyadik lepesnel jarunk es hogy ki kovetkezik!*/}
        <p>{`A ${lepes} lépésnél tartunk`}</p>
        <p>{`Következik: ${allapot}`}</p>
      </article>
    </div>
  );
}

export default App;
