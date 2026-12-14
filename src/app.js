require('dotenv').config()
const express = require('express')
const { randomInt } = require('crypto')
const morgan = require('morgan')
const pokemons = require('./data/pokemons')
const verifierId = require('./middlewares/verifierid')
const { chargerpokemon } = require('./middlewares/charger')
const routerPokemons = require('./routes/pokemons')


// appel de la fonction express() pour une instance de notre application 
// La création de app represente notre serveur web 
const app = express()

// Indique sur qeull port le serveur doit écouter les requêtes envoyees pas les clients
const PORT = 3000

// Affiche chaque requetre reçue dans le terminal
app.use(morgan('dev'))
app.use(express.json())
app.use("/api/pokemons", routerPokemons)

// Definit la route GET '/'
app.get('/', (req, res) => {
    // le corps de la fonction
    res.send('Hello, Express')
})

app.get('/api/test-erreur', (req, res) => {
    throw new Error('Erreur de test')
})

app.use((req, res) => {
    res.status(404).json({ error: 'Route introuvable' })
})

// gerer toutes les erreurs survenyes dans les routes
app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({ error: 'Erreur interne du serveur' })
})

// DEMARRE LE SERVEUR
app.listen(PORT, () => {
    console.log(`serveur démarré sur http://localhost:${PORT}`)
})