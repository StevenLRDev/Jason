import React, { useState } from 'react'

const Primercomponente = () => {
    const [nombre, setNombre] = useState("Jason");
    let web="www.jason.com";
    let cursos=[
        {nombre:"ReactJS", duracion:"7 meses"},
        {nombre:"Angular", duracion:"4 meses"},
        {nombre:"VueJS", duracion:"2 meses"},
    ];

    const cambiarnombre=(nuevoNombre)=>{
        setNombre(nuevoNombre);
        console.log(nuevoNombre);
    }

    const resetNombre = () => {
        setNombre("Steve");
    }

  return (

    
    <div>
      <input className="nameInput" type="text" onChange={e=> cambiarnombre(e.target.value)} placeholder="Escribe tu nombre"/>
      <button className="btn_class" onClick={e=> cambiarnombre("Carlos")}>Change to Carlos</button>

      <button className="btn_class" onClick={e=> cambiarnombre("")}>Change Name</button>
      <button className="btn_class" onClick={resetNombre}>Reset Name</button>
      <h1>Primer component Brou</h1>
        <p>Este es mi primer componente en ReactJS</p>
        <p>Mi Nombre es {nombre}</p>
        <p>Mi web es: {web}</p>
        <h2>Listado de cursos</h2>
        <ul>
            {cursos.map((curso, index)=>(
                <li key={index}>{curso.nombre} - Duracion: {curso.duracion}</li>
            ))}
            </ul>

            
    </div>
   

  )
}

export {Primercomponente};
