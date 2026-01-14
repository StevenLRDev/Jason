import React from 'react'

const ComponentX = () => {
  return (
    <div>
      <h1>Component X</h1>
    </div>
  )
  function saludo() {
    return <h1>Hello From Component X</h1>;
  }
  function reiteracion(){
    let elementos = [];
    for (let i = 0; i < 5; i++) {
      elementos.push(<p key={i}>Elemento {i + 1}</p>);
    }
    return elementos;
    
  }
}

export {ComponentX}
