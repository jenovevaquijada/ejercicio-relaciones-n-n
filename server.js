const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const sequelize = new Sequelize('cine_db', 'postgres', 'm0ch1', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false
});

const Pelicula = sequelize.define('Pelicula', {
    titulo: { type: DataTypes.STRING(150), allowNull: false },
    anio: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: 'peliculas', timestamps: false });

const Actor = sequelize.define('Actor', {
    nombre: { type: DataTypes.STRING(120), allowNull: false },
    fecha_nacimiento: { type: DataTypes.DATEONLY, allowNull: false }
}, { tableName: 'actores', timestamps: false });

const PeliculasActores = sequelize.define('PeliculasActores', {}, {
    tableName: 'peliculas_actores', timestamps: false
});

Pelicula.belongsToMany(Actor, { through: PeliculasActores, foreignKey: 'pelicula_id' });
Actor.belongsToMany(Pelicula, { through: PeliculasActores, foreignKey: 'actor_id' });

app.get('/peliculas', async (req, res) => {
    const rows = await Pelicula.findAll({ 
        include: { model: Actor, through: { attributes: [] } } 
    });
    res.json(rows);
});

app.post('/peliculas', async (req, res) => {
    const nueva = await Pelicula.create(req.body);
    res.json(nueva);
});

app.get('/actores', async (req, res) => {
    const rows = await Actor.findAll({ 
        include: { model: Pelicula, through: { attributes: [] } } 
    });
    res.json(rows);
});

app.post('/actores', async (req, res) => {
    const nuevo = await Actor.create(req.body);
    res.json(nuevo);
});

app.post('/asignar-actor', async (req, res) => {
    const { pelicula_id, actor_id } = req.body;
    try {
        await sequelize.transaction(async (t) => {
            await PeliculasActores.create({ 
                pelicula_id, 
                actor_id 
            }, { transaction: t });
        });
        res.json({ ok: true, mensaje: "Actor asignado correctamente" });
    } catch (error) {
        res.status(400).json({ ok: false, mensaje: "Error o asignación duplicada" });
    }
});

(async () => {
    await sequelize.sync({ alter: true });
    app.listen(3000, () => console.log('🎬 Cine API en http://localhost:3000'));
})();