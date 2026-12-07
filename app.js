const express = require('express')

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

// Definit la route GET '/'
app.get('/', (req, res) => {
    // le corps de la fonction
    res.send('Hello, Express')
})

// Renvoie la liste des pokemons en format JSON
app.get('/api/pokemons', (req, res) => {
    res.json(pokemon)
})

// Renvoie un pokemon en fonction de son id
app.get('/api/pokemons/:id', (req, res) => {
    const id = Number(req.params.id)
    const pokemon = pokemons.find(p => p.id === id)
    res.json(pokemon)
})

// DEMARRE LE SERVEUR
app.listen(PORT, () => {
    console.log(`serveur démarré sur http://localhost:${PORT}`)
})