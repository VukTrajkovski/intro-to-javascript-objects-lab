// ========== Setup from lab ==========
const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
}

const pokemon = [
  { number: 1, name: "Bulbasaur", type: "grass", hp: 45, starter: true },
  { number: 2, name: "Ivysaur", type: "grass", hp: 60, starter: false },
  { number: 4, name: "Charmander", type: "fire", hp: 39, starter: true },
  { number: 5, name: "Charmeleon", type: "fire", hp: 58, starter: false },
  { number: 7, name: "Squirtle", type: "water", hp: 44, starter: true },
  { number: 8, name: "Wartortle", type: "water", hp: 59, starter: false },
  { number: 25, name: "Pikachu", type: "electric", hp: 35, starter: true },
  { number: 26, name: "Raichu", type: "electric", hp: 60, starter: false },
  { number: 59, name: "Arcanine", type: "fire", hp: 90, starter: false },
  { number: 10, name: "Caterpie", type: "bug", hp: 45, starter: false },
  { number: 11, name: "Metapod", type: "bug", hp: 50, starter: false },
  { number: 12, name: "Butterfree", type: "bug", hp: 60, starter: false },
  { number: 15, name: "Beedrill", type: "bug", hp: 65, starter: false },
  { number: 20, name: "Raticate", type: "normal", hp: 55, starter: false }
]

// ========== Exercise 3 ==========
game.difficulty = "Medium"

// ========== Exercise 4 ==========
const starter = pokemon.find(p => p.starter === true)
if (starter) {
  game.party.push(starter)
}

// ========== Exercise 5 ==========
const additional = pokemon.slice(10, 13)  // pick three Pokémon: Metapod, Butterfree, Beedrill
additional.forEach(p => game.party.push(p))

// ========== Exercise 6 ==========
game.gyms.forEach(gym => {
  if (gym.difficulty < 3) {
    gym.completed = true
  }
})

// ========== Exercise 7 ==========
function evolvePokemon(pokemonObj) {
  if (pokemonObj.number === 1) return pokemon.find(p => p.number === 2)
  if (pokemonObj.number === 4) return pokemon.find(p => p.number === 5)
  if (pokemonObj.number === 7) return pokemon.find(p => p.number === 8)
  if (pokemonObj.number === 25) return pokemon.find(p => p.number === 26)
  return pokemonObj
}

const indexStarter = game.party.findIndex(p => p.starter === true)
if (indexStarter >= 0) {
  const evolved = evolvePokemon(game.party[indexStarter])
  game.party.splice(indexStarter, 1, evolved)
}

// ========== Exercise 8 ==========
game.party.forEach(p => {
  console.log(p.name)
})

// ========== Exercise 9 ==========
pokemon
  .filter(p => p.starter === true)
  .forEach(p => console.log(p.name))

// ========== Exercise 10 ==========
game.catchPokemon = function(pokemonObj) {
  this.party.push(pokemonObj)
}

// Example of calling it:
game.catchPokemon(pokemon[20])  // Raticate added to party

// ========== Exercise 11 ==========
game.catchPokemon = function(pokemonObj) {
  this.party.push(pokemonObj)
  const pokeballItem = this.items.find(item => item.name === "pokeball")
  if (pokeballItem && pokeballItem.quantity > 0) {
    pokeballItem.quantity -= 1
  }
}

// Call it again:
game.catchPokemon(pokemon[15])  // Beedrill added to party and pokeball reduced
console.log(game.items)

// ========== Exercise 12 ==========
game.gyms.forEach(gym => {
  if (gym.difficulty < 6) {
    gym.completed = true
  }
})

// ========== Exercise 13 ==========
game.gymStatus = function() {
  const gymTally = { completed: 0, incomplete: 0 }
  this.gyms.forEach(gym => {
    if (gym.completed) gymTally.completed += 1
    else gymTally.incomplete += 1
  })
  console.log(gymTally)
}

// ========== Exercise 14 ==========
game.partyCount = function() {
  return this.party.length
}

// ========== Exercise 15 ==========
game.gyms.forEach(gym => {
  if (gym.difficulty < 8) {
    gym.completed = true
  }
})

// ========== Exercise 16 ==========
console.log(game)
