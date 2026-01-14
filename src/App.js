import logo from './logo.svg';
import './App.css';
import React from 'react';
import {Primercomponente} from './components/Primercomponente';
import {Segundocomponente} from './components/Segundocomponente';
import {ComponentX} from './components/ComponentX';


function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit all the content then press <code>Ctrl + S</code> to reload.
        </p>
        <h1>
          Welcome to JRS React Template! A huge world of possibilities awaits you.
        </h1>
        <p>
          <Primercomponente>
            
          </Primercomponente>
        </p>

        <div>
          <Segundocomponente>
            
          </Segundocomponente>
        </div>
        <div>
          <ComponentX>
            
          </ComponentX>
        </div>

        <div>
          <saludo></saludo>
        </div>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
