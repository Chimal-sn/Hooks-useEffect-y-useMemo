import { useState, useEffect, useMemo } from 'react';

function App() {
    const [tareas, setTareas] = useState([]);
    const [nuevaTarea, setNuevaTarea] = useState('');
    const [tareasFiltradas, setTareasFiltradas] = useState([]);
    const [duracion, setDuracion] = useState('');
    const [filtro, setFiltro] = useState('');

    // Cálculo de tiempo total optimizado con useMemo
    const calcularTiempoTotal = useMemo(() => {
        console.log("Calculando tiempo total...");
        return tareas.reduce((total, tarea) => total + tarea.duracion, 0);
    }, [tareas]); // Solo se recalcula cuando cambian las tareas

    // Efecto secundario: Actualizar el título del documento cada vez que cambia el total
    useEffect(() => {
        document.title = `Total: ${calcularTiempoTotal} minutos`;
    }, [calcularTiempoTotal]);  // Se ejecuta cada vez que el tiempo total cambia

    // Función para agregar una nueva tarea
    const agregarTarea = () => {
        if (nuevaTarea && duracion) {
            const nuevaTareaObj = {
                nombre: nuevaTarea,
                duracion: parseInt(duracion)
            };
            setTareas([...tareas, nuevaTareaObj]);
            setTareasFiltradas([...tareas, nuevaTareaObj]);
            setNuevaTarea('');
            setDuracion('');
        }
    };

    const filtrarTareas = () => {
        if (filtro) {
            setTareasFiltradas(tareas.filter(tarea => tarea.nombre.toLowerCase().includes(filtro.toLowerCase())));
        } else {
            setTareasFiltradas(tareas);
        }

    }

    return (
        <div className='contador'>
            <h1>Contador de Tareas</h1>
            <div className='contador__form'>
                <input
                    type="text"
                    value={nuevaTarea}
                    onChange={(e) => setNuevaTarea(e.target.value)}
                    placeholder="Nombre de la tarea"
                />
                <input
                    type="number"
                    value={duracion}
                    onChange={(e) => setDuracion(e.target.value)}
                    placeholder="Duración en minutos"
                />
                <button onClick={agregarTarea}>Agregar tarea</button>
            </div>

            <div className='contador__filtro'>
                <input
                    type="text"
                    value={filtro}
                    onChange={(e) => setFiltro(e.target.value)}
                    placeholder="Buscar tarea"
                />
                <button onClick={filtrarTareas}>Filtrar</button>
            </div>

            <h2>Tareas</h2>
            <ul>
                {tareasFiltradas.map((tarea, index) => (
                    <li key={index}>{tarea.nombre}: {tarea.duracion} minutos</li>
                ))}
            </ul>

            <h3>Total de tiempo: {calcularTiempoTotal} minutos</h3>
        </div>
    );
}

export default App;