import { useEffect, useState, type FormEvent } from 'react'
import './App.css'
import { useNavigate } from 'react-router-dom'

function App() {
  const [correo, setCorreo] = useState('')
  const [contraseña, setContraseña] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    
  }) 

  const iniciarSesion = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
    try {
      const respuesta = await fetch('https://portafolio-back-k94u.onrender.com/login', {
        method: 'POST',
        headers: {
          'Content-Type' : 'application/json'
        },
        body: JSON.stringify({
          correo,
          contraseña
        })
      })
      const datos = await respuesta.json()

      if(!respuesta.ok){
        throw new Error(datos.mensaje || 'Error al iniciar sesion')
      }

      if(respuesta.ok){
        localStorage.setItem('token', datos.token)
      }

      navigate('/dashboard')
      
      
    } catch (error) {
      console.error(error)
    }
  }


  return (
    <>
    <main>
      <form onSubmit={iniciarSesion}>
        <h1>Iniciar Sesion</h1>
      <label>Correo
        <input type="email" placeholder='Correo' value={correo} onChange={(e) => setCorreo(e.target.value)}/>
      </label>


      <label>Contraseña
        <input type="password" placeholder='Contraseña' value={contraseña} onChange={(e) => setContraseña(e.target.value)}/>
      </label>

      <button type='submit'>
        Iniciar Sesion
      </button>
     </form>
    </main>
    </>
  )
}

export default App
