import { useState, type FormEvent } from "react"

export const Registro = () => {

const [nombre, setNombre] = useState('')
const [correo, setCorreo] = useState('')
const [contraseña, setContraseña] = useState('')
const [rol, setRol] = useState('')
const adminPassword = '042320'
const [password, setPassword] = useState('')

const API_URL = import.meta.env.VITE_API_URL

const registro = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if(password !== adminPassword){
        alert('No se puede registrar como Admin verifique la contraseña e intente de nuevo')

        return
    }

    try {
        const respuesta = await fetch(`${API_URL}/registro`, {
            method: 'POST',
            headers: {
                'Content-Type':'application/json'
            },
            body: JSON.stringify({
                nombre,
                correo,
                contraseña,
                rol
            })
        })
        const data = await respuesta.json()

        if(!respuesta.ok){
            throw new Error(data.message || 'Error al registrar')
        }

        alert('Registro exitoso')

        window.location.href = 'portafolioadmin.netlify.app'
    } catch (error) {
        alert(error)
        console.error(error)
    }
}

    return (
        <>
        <h1>Registro</h1>

        <form onSubmit={registro}>

            <label>Nombre
                <input type="text" placeholder="Nombre Completo" onChange={(e) => setNombre(e.target.value)}/>
            </label>
            <label>Correo
                <input type="email" placeholder="Correo" onChange={(e) => setCorreo(e.target.value)}/>
            </label>
            <label>Contraseña
                <input type="password" placeholder="Contraseña" onChange={(e) => setContraseña(e.target.value)}/>
            </label>
            <label>Rol
                <select name="rol" id="rol" onChange={(e) => setRol(e.target.value)}>
                    <option value="">Seleccione un rol</option>
                    <option value="user">Usuario</option>
                    <option value="admin">Admin</option>
                </select>
            </label>
            {rol === 'admin' && (
                <>
                <label>
                    <input type="text" placeholder="Escriba la contraseña del admin" onChange={(e) => setPassword(e.target.value)}/>
                </label>
                </>
            )}
            <button type="submit">Registrar</button>
        </form>

        </>
    )
}