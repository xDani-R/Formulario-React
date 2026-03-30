import './App.css'
import Formulario from './Formulario'
import Alert from './Alerta'
import { useState } from 'react'

function App() {

  const [alertMensaje, setAlert] = useState(
    {mensaje:"", type:""}
  )

  const updateMessage = (msg, tp) => {
    setAlert({mensaje:msg, type:tp})
  }

  return (
    <>
      <Formulario setMensaje={updateMessage} />
      <Alert mensaje={alertMensaje.mensaje}  type={alertMensaje.type}/>
    </>
  )
}

export default App
