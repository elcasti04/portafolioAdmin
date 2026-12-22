
import { useState, useEffect, type FormEvent } from 'react'
import '../style/dashboard.css'

export const Dashboard = () => {

    const API_URL = import.meta.env.VITE_API_URL

    interface Opinion {
        id: number;
        userName: string;
        calificacion: number;
        cuerpo: string;
    }

    interface Users {
        id: number;
        nombre: string;
        correo: string;
        rol: string;
    }

    interface Proyectos {
        id: number;
        nombre: string;
        descripcion: string;
        img: string;
        enlace: string;
        tipo: string;
    }

    interface NewProject {
        nombre: string;
        descripcion: string;
        img: string;
        enlace: string;
        tipo: string;
    }

    interface Certificados {
        id: number;
        nombre: string;
        enlace: string;
    }

    interface NewCertificados {
        nombre: string;
        enlace: string;
    }

    interface Vistas {
        id: number;
        pagina: string;
        visitanteId: string;
        dispositivo: string;
        referencia: string;
        createdAt: string;
    }

    const [data, setData] = useState<Opinion[]>([])
    const [usuarios, setUsuarios] = useState<Users[]>([])
    const [proyectos, setProyectos] = useState<Proyectos[]>([])
    const [vistas, setVistas] = useState<Vistas[]>([])
    const [certificados, setCertificados] = useState<Certificados[]>([])

    const [newProject, setNewProject] = useState<NewProject>({
        nombre: '',
        descripcion: '',
        img: '',
        enlace: '',
        tipo: 'personal'
    })

    const [newCertificado, setnewCertificado] = useState<NewCertificados>({
        nombre: '',
        enlace: ''
    })

    const visitantesUnicos = new Set(
        vistas.map(vista => vista.visitanteId)
    ).size

    const vistasEscritorio = vistas.filter(
        vista => vista.dispositivo === 'Escritorio'
    ).length

    const visitasMovil = vistas.filter(
        vista => vista.dispositivo === 'Móvil'
    ).length

    const token = localStorage.getItem('token')

    // ==========================================
    // OBTENER INFORMACIÓN
    // ==========================================

    useEffect(() => {

        const opiniones = async () => {
            try {
                const res = await fetch(`${API_URL}/opiniones`)

                if (!res.ok) {
                    throw new Error('Error al obtener opiniones')
                }

                const datos = await res.json()
                setData(datos)

            } catch (error) {
                console.error(error)
            }
        }

        const getProyectos = async () => {
            try {
                const res = await fetch(`${API_URL}/proyectos`)

                if (!res.ok) {
                    throw new Error('Error al obtener proyectos')
                }

                const datos = await res.json()
                setProyectos(datos)

            } catch (error) {
                console.error(error)
            }
        }

        const getAllUsers = async () => {
            try {
                const res = await fetch(`${API_URL}/usuario`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                })

                const datos = await res.json()

                if (!res.ok) {
                    throw new Error(datos.message || 'Error al obtener los usuarios')
                }

                setUsuarios(datos)

            } catch (error) {
                console.error(error)
            }
        }

        const getAllCertificados = async () => {
            try {
                const res = await fetch(`${API_URL}/certificados`)

                if (!res.ok) {
                    throw new Error('Error al obtener certificados')
                }

                const datos = await res.json()
                setCertificados(datos)

            } catch (error) {
                console.error(error)
            }
        }

        const getVistas = async () => {
            try {
                const res = await fetch(`${API_URL}/vistas`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                })

                const datos = await res.json()

                if (!res.ok) {
                    throw new Error(datos.message || 'Error al obtener las vistas')
                }

                setVistas(datos)

            } catch (error) {
                console.error(error)
            }
        }

        opiniones()
        getProyectos()
        getAllUsers()
        getAllCertificados()
        getVistas()

    }, [API_URL, token])

    // ==========================================
    // ELIMINAR OPINIÓN
    // ==========================================

    const deletedOpinion = async (id: number) => {
        try {
            const res = await fetch(`${API_URL}/opiniones/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })

            if (!res.ok) {
                throw new Error('No se pudo eliminar la opinión')
            }

            setData(prevData =>
                prevData.filter(opinion => opinion.id !== id)
            )

            alert('Opinión eliminada correctamente')

        } catch (error) {
            console.error(error)
            alert('Error al eliminar la opinión')
        }
    }

    // ==========================================
    // ELIMINAR USUARIO
    // ==========================================

    const deletedUser = async (id: number) => {
        try {
            const res = await fetch(`${API_URL}/usuario/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })

            if (!res.ok) {
                throw new Error('No se pudo eliminar el usuario')
            }

            setUsuarios(prevUsuarios =>
                prevUsuarios.filter(usuario => usuario.id !== id)
            )

            alert('Usuario eliminado correctamente')

        } catch (error) {
            console.error(error)
            alert('Error al eliminar el usuario')
        }
    }

    // ==========================================
    // CREAR PROYECTO
    // ==========================================

    const createProject = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            const res = await fetch(`${API_URL}/proyectos`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newProject)
            })

            const datos = await res.json()

            if (!res.ok) {
                throw new Error(datos.message || 'Error al crear el proyecto')
            }

            setProyectos(prevProjects => [
                ...prevProjects,
                datos
            ])

            setNewProject({
                nombre: '',
                descripcion: '',
                img: '',
                enlace: '',
                tipo: 'personal'
            })

            alert('Proyecto creado correctamente')

        } catch (error) {
            console.error(error)
            alert('Error al crear el proyecto: ' + error)
        }
    }

    // ==========================================
    // ELIMINAR PROYECTO
    // ==========================================

    const deletedProject = async (id: number) => {
        try {
            const res = await fetch(`${API_URL}/proyectos/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })

            if (!res.ok) {
                throw new Error('No se pudo eliminar el proyecto')
            }

            setProyectos(prevProyectos =>
                prevProyectos.filter(proyecto => proyecto.id !== id)
            )

            alert('Proyecto eliminado correctamente')

        } catch (error) {
            console.error(error)
            alert('Error al eliminar el proyecto')
        }
    }

    // ==========================================
    // ELIMINAR CERTIFICADO
    // ==========================================

    const deletedCertificado = async (id: number) => {
        try {
            const res = await fetch(`${API_URL}/certificados/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })

            if (!res.ok) {
                throw new Error('No se pudo eliminar el certificado')
            }

            setCertificados(prevCertificados =>
                prevCertificados.filter(certificado => certificado.id !== id)
            )

            alert('Certificado eliminado correctamente')

        } catch (error) {
            console.error(error)
            alert('Error al eliminar el certificado')
        }
    }

    // ==========================================
    // CREAR CERTIFICADO
    // ==========================================

    const createCertificado = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            const res = await fetch(`${API_URL}/certificados`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newCertificado)
            })

            const datos = await res.json()

            if (!res.ok) {
                throw new Error(datos.message || 'Error al crear el certificado')
            }

            setCertificados(prevCertificados => [
                ...prevCertificados,
                datos
            ])

            setnewCertificado({
                nombre: '',
                enlace: ''
            })

            alert('Certificado subido correctamente')

        } catch (error) {
            console.error(error)
            alert('Error al subir el certificado: ' + error)
        }
    }

    // ==========================================
    // INTERFAZ
    // ==========================================

    return (
        <>
            <main className='dashboard'>

                <h1>Dashboard</h1>

                {/* USUARIOS */}

                <section className='usuarios'>

                    {usuarios.length === 0 ? (
                        <h2>No hay usuarios disponibles</h2>
                    ) : (
                        <>
                            <h2>Usuarios</h2>

                            <ul>
                                {usuarios.map(usuario => (
                                    <li key={usuario.id}>

                                        <p>Nombre: {usuario.nombre}</p>
                                        <p>Correo: {usuario.correo}</p>
                                        <p>Rol: {usuario.rol}</p>

                                        {usuario.correo !== 'andresppemma@gmail.com' && (
                                            <button
                                                type="button"
                                                onClick={() => deletedUser(usuario.id)}
                                            >
                                                Borrar
                                            </button>
                                        )}

                                    </li>
                                ))}
                            </ul>
                        </>
                    )}

                </section>

                {/* OPINIONES */}

                <section className='opiniones'>

                    {data.length === 0 ? (
                        <h2>No hay opiniones disponibles</h2>
                    ) : (
                        <>
                            <h2>Opiniones</h2>

                            <ul>
                                {data.map(opinion => (
                                    <li key={opinion.id}>

                                        <legend>
                                            <p>
                                                Nombre:
                                                <span>{opinion.userName}</span>
                                            </p>

                                            <p>
                                                Calificación:
                                                <span>
                                                    {'⭐'.repeat(Number(opinion.calificacion))}
                                                </span>
                                            </p>

                                            <p>
                                                Opinión:
                                                <span>{opinion.cuerpo}</span>
                                            </p>
                                        </legend>

                                        <button
                                            type="button"
                                            onClick={() => deletedOpinion(opinion.id)}
                                        >
                                            Borrar
                                        </button>

                                    </li>
                                ))}
                            </ul>
                        </>
                    )}

                </section>

                {/* PROYECTOS */}

                <section className='proyectos'>

                    <div className='izq'>

                        <h2>Proyectos</h2>

                        {proyectos.length === 0 ? (
                            <p>❌ No hay proyectos disponibles</p>
                        ) : (
                            <ul>
                                {proyectos.map(proyecto => (
                                    <li key={proyecto.id}>

                                        <p>Proyecto: {proyecto.nombre}</p>
                                        <p>{proyecto.descripcion}</p>
                                        <p>{proyecto.tipo}</p>

                                        <a
                                            href={proyecto.enlace}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Ver Proyecto
                                        </a>

                                        <p>Enlace: {proyecto.enlace}</p>

                                        <br />

                                        <button
                                            type="button"
                                            onClick={() => deletedProject(proyecto.id)}
                                        >
                                            Borrar
                                        </button>

                                    </li>
                                ))}
                            </ul>
                        )}

                    </div>

                    <div className='der'>

                        <h2>Crear Proyecto</h2>

                        <form onSubmit={createProject}>

                            <label>
                                Nombre

                                <input
                                    type="text"
                                    placeholder='nombre del proyecto'
                                    value={newProject.nombre}
                                    onChange={e =>
                                        setNewProject({
                                            ...newProject,
                                            nombre: e.target.value
                                        })
                                    }
                                />
                            </label>

                            <label>
                                Descripción

                                <input
                                    type="text"
                                    placeholder='descripción del proyecto'
                                    value={newProject.descripcion}
                                    onChange={e =>
                                        setNewProject({
                                            ...newProject,
                                            descripcion: e.target.value
                                        })
                                    }
                                />
                            </label>

                            <label>
                                Tipo

                                <select
                                    value={newProject.tipo}
                                    onChange={e =>
                                        setNewProject({
                                            ...newProject,
                                            tipo: e.target.value
                                        })
                                    }
                                >
                                    <option value="personal">Personal</option>
                                    <option value="laboral">Profesional</option>
                                </select>
                            </label>

                            <label>
                                Enlace

                                <input
                                    type="text"
                                    placeholder='enlace al proyecto'
                                    value={newProject.enlace}
                                    onChange={e =>
                                        setNewProject({
                                            ...newProject,
                                            enlace: e.target.value
                                        })
                                    }
                                />
                            </label>

                            <label>
                                Imagen

                                <input
                                    type="text"
                                    placeholder='enlace a la imagen'
                                    value={newProject.img}
                                    onChange={e =>
                                        setNewProject({
                                            ...newProject,
                                            img: e.target.value
                                        })
                                    }
                                />
                            </label>

                            <button type="submit">
                                Crear Proyecto
                            </button>

                        </form>

                    </div>

                </section>

                {/* CERTIFICADOS */}

                <section className='certificados'>

                    <div className='izq'>

                        <h2>Certificados</h2>

                        <ul>

                            {certificados.length === 0 ? (
                                <p>No hay certificados que mostrar</p>
                            ) : (
                                certificados.map(certificado => (
                                    <li key={certificado.id}>

                                        <p>Certificado: {certificado.nombre}</p>

                                        <a
                                            href={certificado.enlace}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Ver certificado
                                        </a>

                                        <button
                                            type="button"
                                            onClick={() => deletedCertificado(certificado.id)}
                                        >
                                            Borrar
                                        </button>

                                    </li>
                                ))
                            )}

                        </ul>

                    </div>

                    <div className='der'>

                        <h2>Agregar certificado</h2>

                        <form onSubmit={createCertificado}>

                            <label>
                                Nombre

                                <input
                                    type="text"
                                    placeholder='nombre del certificado'
                                    value={newCertificado.nombre}
                                    onChange={e =>
                                        setnewCertificado({
                                            ...newCertificado,
                                            nombre: e.target.value
                                        })
                                    }
                                />
                            </label>

                            <label>
                                Enlace

                                <input
                                    type="text"
                                    placeholder='enlace al certificado'
                                    value={newCertificado.enlace}
                                    onChange={e =>
                                        setnewCertificado({
                                            ...newCertificado,
                                            enlace: e.target.value
                                        })
                                    }
                                />
                            </label>

                            <button type="submit">
                                Subir certificado
                            </button>

                        </form>

                    </div>

                </section>

                {/* ESTADÍSTICAS */}

                <section className='visitas'>

                    <h2>Estadísticas del portafolio</h2>

                    <div className="estadisticas-resumen">

                        <article>
                            <h3>Visitas totales</h3>
                            <p>{vistas.length}</p>
                        </article>

                        <article>
                            <h3>Visitantes únicos</h3>
                            <p>{visitantesUnicos}</p>
                        </article>

                        <article>
                            <h3>Desde escritorio</h3>
                            <p>{vistasEscritorio}</p>
                        </article>

                        <article>
                            <h3>Desde móviles</h3>
                            <p>{visitasMovil}</p>
                        </article>

                    </div>

                    <div>

                        <h3>Historial de visitas</h3>

                        <p>Total de vistas: {vistas.length}</p>

                        <ul>

                            {vistas.length === 0 ? (
                                <p>No hay Vistas Registradas aún</p>
                            ) : (
                                vistas.map(vista => (
                                    <li key={vista.id}>

                                        <p>Pagina: {vista.pagina}</p>
                                        <p>Referencia: {vista.referencia}</p>
                                        <p>Id: {vista.visitanteId}</p>

                                        <p>
                                            Dispositivo: {vista.dispositivo || 'Directa'}
                                        </p>

                                        <hr />

                                        <p>
                                            Fecha: {
                                                new Date(vista.createdAt).toLocaleString('es-CO')
                                            }
                                        </p>

                                    </li>
                                ))
                            )}

                        </ul>

                    </div>

                </section>

            </main>
        </>
    )
}
