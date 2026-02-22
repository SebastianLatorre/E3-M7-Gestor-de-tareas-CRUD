require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
    host: process.env.PGHOST,
    port: process.env.PGPORT,
    database: process.env.PGDATABASE,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
});

async function insertarTarea(titulo, descripcion) {
    const consulta = 'INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2)';
    const valores = [titulo, descripcion];
    try {
        const resultado = await pool.query(consulta, valores);
        console.log(`Tarea "${titulo}" insertada con éxito. Filas afectadas: ${resultado.rowCount}.`);
    } catch (error) {
        console.error('Error al insertar tarea:', error.message);
    }
}

async function actualizarTarea(id, nuevoTitulo, nuevaDescripcion) {
    const consulta = 'UPDATE tareas SET titulo = $1, descripcion = $2 WHERE id = $3';
    const valores = [nuevoTitulo, nuevaDescripcion, id];
    try {
        const resultado = await pool.query(consulta, valores);
        console.log(`Tarea con ID ${id} actualizada. Filas afectadas: ${resultado.rowCount}.`);
    } catch (error) {
        console.error('Error al actualizar tarea:', error.message);
    }
}

async function eliminarTarea(id) {
    const consulta = 'DELETE FROM tareas WHERE id = $1';
    const valores = [id];
    try {
        const resultado = await pool.query(consulta, valores);
        console.log(`Tarea con ID ${id} eliminada. Filas afectadas: ${resultado.rowCount}.`);
    } catch (error) {
        console.error('Error al eliminar tarea:', error.message);
    }
}

async function listarTareas() {
    const consulta = 'SELECT * FROM tareas ORDER BY id';
    try {
        const resultado = await pool.query(consulta);
        console.log('Lista de tareas:');
        resultado.rows.forEach((tarea) => {
            console.log(`ID: ${tarea.id} | Título: ${tarea.titulo} | Descripción: ${tarea.descripcion} | Completada: ${tarea.completada}`);
        });
    } catch (error) {
        console.error('Error al listar tareas:', error.message);
    }
}

async function main() {
    await insertarTarea('Nueva Tarea', 'Descripción de la nueva tarea.');
    await actualizarTarea(1, 'Aprender PostgreSQL en el BootCamp', 'Completar todos los ejercicios de la guía de base de datos :)).');
    await eliminarTarea(8);
    await listarTareas();
    await pool.end();
}

main(); // Para probar ejecutar en consola >> pnpm exec node tareas-db.js
