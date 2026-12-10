const express = require('express')
const { randomInt } = require('crypto')

// appel de la fonction express() pour une instance de notre application 
// La création de app represente notre serveur web 
const app = express()

// Indique sur qeull port le serveur doit écouter les requêtes envoyees pas les clients
const PORT = 3000

// Définition d'un tableau de pokemons
const pokemons = [
    { id: 1, name: 'Pikachu', type: 'Electrik' },
    { id: 2, name: 'Bulbizarre', type: 'Plante' },
    { id: 3, name: 'Salameche', type: 'Feu' }
]

// Affiche chaque requetre reçue dans le terminal
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`)
    next()
})

// Definit la route GET '/'
app.get('/', (req, res) => {
    // le corps de la fonction
    res.send('Hello, Express')
})

// Renvoie la liste des pokemons en format JSON
app.get('/api/pokemons', (req, res) => {
    const type = req.query.type

    if (type) {
        const result = pokemons.filter(p => p.type === type)
        return res.json(result)
    }
    res.json(pokemons)
})

// Renvoie un pokemon choisi aléatoirement
app.get('/api/pokemons/aleatoire', (req, res) => {
    const Index = randomInt(pokemons.length)
    
    res.json(pokemons[Index])
})

// Renvoie un pokemon en fonction de son id
app.get('/api/pokemons/:id', (req, res) => {
    const id = Number(req.params.id)

    if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'l\'ID doit être un nombre' })
    }
    const pokemon = pokemons.find(p => p.id === id)

    if (!pokemon) {
        return res.status(404).json({ error: 'Pokemon introuvable' })
    }
    res.json(pokemon)
})

app.use((req, res) => {
    res.status(404).json({ error: 'Route introuvable' })
})

// DEMARRE LE SERVEUR
app.listen(PORT, () => {
    console.log(`serveur démarré sur http://localhost:${PORT}`)
})