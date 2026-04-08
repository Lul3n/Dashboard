import React from 'react';

// Declaración de los parámetros de entrada, opcional, se puede omitir si no existen propiedades
interface Props { }

const MiComponente:React.FC<Props> = (props:Props) => {
  // Declaración del estado y variables del componente

  // Implementación del comportamiento, handlers y funciones complementarias

  // Render  
  return ( 
    //Devolver siempre un codigo de TSX, puede ser un div, <> o un React.Fragment 
    <> 
      <h1>Hola, mundo!</h1> 
      <p>Este es un componente de React con JSX/TSX.</p> 
    </> 
  ); 
} 

// No olvidar exportar la función para que pueda se utilizada como un componente fuera del módulo
export default MiComponente;