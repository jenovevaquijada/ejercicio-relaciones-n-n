# 🎬 Sistema de Gestión de Cine - Sequelize N:N & Transacciones

Este proyecto implementa una base de datos de cine utilizando **Node.js, Express y Sequelize**, modelando una relación compleja de **Muchos a Muchos (N:N)** entre Películas y Actores mediante una tabla intermedia y garantizando la integridad de las asignaciones con **Transacciones**.

## 🌟 Características Destacadas

- **Relación Muchos a Muchos:** Implementación de asociaciones mediante una tabla puente (`peliculas_actores`), permitiendo que una película tenga múltiples actores y un actor participe en múltiples películas.
- **Transacciones de Sequelize:** El proceso de asignación de actores a películas se realiza dentro de un bloque `sequelize.transaction`, asegurando que el vínculo se cree de forma segura y consistente.
- **Eager Loading:** Uso de `include` para obtener datos relacionados en una sola consulta, permitiendo visualizar la lista de actores al consultar películas y viceversa.
- **Normalización de Datos:** Nombres de tablas y columnas configurados en `snake_case` para mejores prácticas en PostgreSQL.

## 🛠️ Tecnologías

- **Backend:** Node.js, Express.
- **ORM:** Sequelize (PostgreSQL).
- **Frontend:** HTML5, JavaScript Moderno (Fetch API).

## ⚙️ Instalación y Uso

1. **Base de Datos:**
   - Crear una base de datos llamada `cine_db` en PostgreSQL.
   
2. **Dependencias:**
   - Ejecutar: `npm install express sequelize pg pg-hstore cors`.

3. **Ejecución:**
   - Iniciar con: `npm start` o `node server.js`.
   - La tabla se sincronizará automáticamente gracias a `sequelize.sync()`.

## 📁 Endpoints de la API

- `GET /peliculas`: Lista películas con sus actores asociados.
- `GET /actores`: Lista actores con su filmografía.
- `POST /asignar-actor`: Realiza el vínculo transaccional entre un actor y una película.

---

## 👩🏻‍💻 Autora
Jenoveva Quijada
