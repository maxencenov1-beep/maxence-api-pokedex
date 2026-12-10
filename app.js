const express = require('express')
const { randomInt } = require('crypto')
const morgan = require('morgan')

// appel de la fonction express() pour une instance de notre application 
// La création de app represente notre serveur web 
const app = express()

// Indique sur qeull port le serveur doit écouter les requêtes envoyees pas les clients
const PORT = 3000

// Définition d'un tableau de pokemons
const pokemons = [
    { id: 1, nom: 'Pikachu', type: 'Electrik' },
    { id: 2, nom: 'Bulbizarre', type: 'Plante' },
    { id: 3, nom: 'Salameche', type: 'Feu' }
]

// Affiche chaque requetre reçue dans le terminal
app.use(morgan('dev'))
app.use(express.json())

const verifierId = (req, res, next) => {
    const id = Number(req.params.id)

    if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'l\'ID doit être un nombre' })
    }
    
    req.id = id
    next()
}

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

// Ajoute un pokemon
app.post('/api/pokemons', (req, res) => {
    const nom = req.body.nom
    const type = req.body.type

    if (!nom || !type) {
        res.status(400).json({ error: 'Le nom et le type sont requis' })
    }

    let idMax = 0
    for (const pokemon of pokemons) {
        if (pokemon.id > idMax) {
            idMax = pokemon.id
        }
    }
    
    const nouveauPokemon = {id: idMax + 1, nom: nom, type: type}
    pokemons.push(nouveauPokemon)

    res.status(201).json(nouveauPokemon)
})

// Renvoie un pokemon choisi aléatoirement
app.get('/api/pokemons/aleatoire', (req, res) => {
    const Index = randomInt(pokemons.length)
    
    res.json(pokemons[Index])
})

// Renvoie un pokemon en fonction de son id
app.get('/api/pokemons/:id', verifierId, (req, res) => {
    const pokemon = pokemons.find(p => p.id === req.id)

    if (!pokemon) {
        return res.status(404).json({ error: 'Pokemon introuvable' })
    }
    res.json(pokemon)
})

// modifie un pokemon
app.put('/api/pokemons/:id', verifierId, (req, res) => {
    const pokemon = pokemons.find(p => p.id === req.id)

    if (!pokemon) {
        return res.status(404).json({ error: 'Pokemon introuvable' })
    }

    const nom = req.body.nom
    const type = req.body.type

    if (!nom || !type) {
        return res.status(400).json({ error: 'Le nom et le type sont requis' })
    }

    pokemon.nom = nom
    pokemon.type = type

    res.json(pokemon)
})

// supprime un pokemon
app.delete('/api/pokemons/:id', verifierId, (req, res) => {
    const index = pokemons.findIndex(p => p.id === req.id)

    if (index === -1) {
        return res.status(404).json({ error: 'Pokemon introuvable' })
    }

    pokemons.splice(index, 1)
    res.status(204).json()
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