# 🛠️ E3-M7 Ejercicio: Gestor de Tareas CRUD

Probar usando

> > pnpm exec node tareas-db.js

Agregar .env para agregar las credenciales de supabase

## Objetivo

Desarrollar funciones para manipular registros en una base de datos PostgreSQL (Supabase). Se implementan operaciones de **Crear (INSERT)**, **Actualizar (UPDATE)** y **Borrar (DELETE)** usando consultas parametrizadas y manejo seguro de credenciales.

---

## Prerrequisitos

- Tener tu conexión a la base de datos configurada (pool).
- Tener una tabla `tareas` creada en tu base de datos.

Ejecuta en tu base de datos:

```sql
CREATE TABLE tareas (
   id SERIAL PRIMARY KEY,
   titulo VARCHAR(255) NOT NULL,
   descripcion TEXT,
   completada BOOLEAN DEFAULT FALSE
);
INSERT INTO tareas (titulo, descripcion) VALUES
('Aprender Node.js', 'Completar los ejercicios de la guía.');
```

---

## Instrucciones

Crea un archivo (`app.js` o `tareas-db.js`) que contenga tu pool de conexión y las tres funciones asíncronas que se describen a continuación.

### 1. Función `insertarTarea`

Esta función recibirá los datos de una nueva tarea y la agregará a la tabla.

- **Definición:**
    ```js
    async function insertarTarea(titulo, descripcion) {
        /* ... */
    }
    ```
- **Consulta SQL:**
    ```sql
    INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2);
    ```
- **Verificación:**
    - Usa `resultado.rowCount` para confirmar la inserción.
    - Mensaje ejemplo: `Tarea "${titulo}" insertada con éxito. Filas afectadas: ${resultado.rowCount}.`

### 2. Función `actualizarTarea`

Modifica una tarea existente, identificada por su id.

- **Definición:**
    ```js
    async function actualizarTarea(id, nuevoTitulo, nuevaDescripcion) {
        /* ... */
    }
    ```
- **Consulta SQL:**
    ```sql
    UPDATE tareas SET titulo = $1, descripcion = $2 WHERE id = $3;
    ```
- **Verificación:**
    - Usa `resultado.rowCount` para confirmar la actualización.
    - Mensaje ejemplo: `Tarea con ID ${id} actualizada. Filas afectadas: ${resultado.rowCount}.`

### 3. Función `eliminarTarea`

Elimina una tarea de la base de datos, identificada por su id.

- **Definición:**
    ```js
    async function eliminarTarea(id) {
        /* ... */
    }
    ```
- **Consulta SQL:**
    ```sql
    DELETE FROM tareas WHERE id = $1;
    ```
- **Verificación:**
    - Usa `resultado.rowCount` para confirmar la eliminación.
    - Mensaje ejemplo: `Tarea con ID ${id} eliminada. Filas afectadas: ${resultado.rowCount}.`

---

## Ejemplo de ejecución de las funciones

Puedes probar tu trabajo llamando a estas funciones desde tu script principal:

```js
async function main() {
    await insertarTarea('Nueva Tarea', 'Descripción de la nueva tarea.');
    await actualizarTarea(1, 'Aprender PostgreSQL', 'Completar todos los ejercicios de la guía de base de datos.');
    await eliminarTarea(2); // Asumiendo que insertaste una tarea que ahora tiene el id 2
}

main();
```

---

## Conceptos a aplicar

- **INSERT INTO:** Añadir nuevos registros (filas) a una tabla.
- **UPDATE:** Modificar registros existentes en una tabla, usualmente con WHERE.
- **DELETE FROM:** Eliminar registros de una tabla, también con WHERE.
- **result.rowCount:** Propiedad clave del objeto de respuesta del driver pg para confirmar el efecto de la operación.

---

## Entrega

El trabajo deberá ser entregado a través de un repositorio público en GitHub. **No incluyas tus credenciales de conexión en el código.** Por favor, comparte únicamente el enlace a dicho repositorio. 📤
