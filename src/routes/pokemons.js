const express = require('express')
const router = express.Router()
const { randomInt } = require('crypto')
const pokemons = require('../data/pokemons')
const verifierId = require('../middlewares/verifierid')
const { chargerpokemon } = require('../middlewares/charger')
const db = require('../config/database')

// Renvoie la liste des pokemons en format JSON
router.get('/', async (req, res) => {
    const type = req.query.type

    if (type) {
        const [result] = await db.execute("SELECT * FROM pokemons WHERE type = ?", [type])
        return res.json(result)
    }

    // pokemons ) [lignes, colonnes]
    const [pokemons] = await db.execute("SELECT * FROM pokemons") 
    res.json(pokemons)
})

// Ajoute un pokemon
router.post('/', (req, res) => {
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
router.get('/aleatoire', (req, res) => {
    const Index = randomInt(pokemons.length)
    
    res.json(pokemons[Index])
})

// Renvoie un pokemon en fonction de son id
router.get('/:id', verifierId, chargerpokemon, (req, res) => {
    const pokemon = pokemons.find(p => p.id === req.id)

    if (!pokemon) {
        return res.status(404).json({ error: 'Pokemon introuvable' })
    }
    res.json(pokemon)
})

// modifie un pokemon
router.put('/:id', verifierId, (req, res) => {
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
router.delete('/:id', verifierId, (req, res) => {
    const index = pokemons.findIndex(p => p.id === req.id)

    if (index === -1) {
        return res.status(404).json({ error: 'Pokemon introuvable' })
    }

    pokemons.splice(index, 1)
    res.status(204).json()
})




module.exports = router