export interface Word {
  id: string
  emoji: string
  english: string
  translations: Record<string, string>
}

export interface World {
  id: string
  name: string
  icon: string
  color: string
  words: Word[]
}

export const WORLDS: World[] = [
  {
    id: 'animals',
    name: 'Animals',
    icon: '🐶',
    color: 'from-amber-300 to-orange-400',
    words: [
      { id: 'dog', emoji: '🐶', english: 'dog', translations: { es: 'perro', fr: 'chien' } },
      { id: 'cat', emoji: '🐱', english: 'cat', translations: { es: 'gato', fr: 'chat' } },
      { id: 'bird', emoji: '🐦', english: 'bird', translations: { es: 'pájaro', fr: 'oiseau' } },
      { id: 'fish', emoji: '🐟', english: 'fish', translations: { es: 'pez', fr: 'poisson' } },
      { id: 'lion', emoji: '🦁', english: 'lion', translations: { es: 'león', fr: 'lion' } },
      { id: 'elephant', emoji: '🐘', english: 'elephant', translations: { es: 'elefante', fr: 'éléphant' } },
    ],
  },
  {
    id: 'colors',
    name: 'Colors',
    icon: '🎨',
    color: 'from-pink-300 to-fuchsia-400',
    words: [
      { id: 'red', emoji: '🔴', english: 'red', translations: { es: 'rojo', fr: 'rouge' } },
      { id: 'blue', emoji: '🔵', english: 'blue', translations: { es: 'azul', fr: 'bleu' } },
      { id: 'yellow', emoji: '🟡', english: 'yellow', translations: { es: 'amarillo', fr: 'jaune' } },
      { id: 'green', emoji: '🟢', english: 'green', translations: { es: 'verde', fr: 'vert' } },
      { id: 'orange', emoji: '🟠', english: 'orange', translations: { es: 'naranja', fr: 'orange' } },
      { id: 'purple', emoji: '🟣', english: 'purple', translations: { es: 'morado', fr: 'violet' } },
    ],
  },
  {
    id: 'numbers',
    name: 'Numbers',
    icon: '🔢',
    color: 'from-sky-300 to-blue-400',
    words: [
      { id: 'one', emoji: '1️⃣', english: 'one', translations: { es: 'uno', fr: 'un' } },
      { id: 'two', emoji: '2️⃣', english: 'two', translations: { es: 'dos', fr: 'deux' } },
      { id: 'three', emoji: '3️⃣', english: 'three', translations: { es: 'tres', fr: 'trois' } },
      { id: 'four', emoji: '4️⃣', english: 'four', translations: { es: 'cuatro', fr: 'quatre' } },
      { id: 'five', emoji: '5️⃣', english: 'five', translations: { es: 'cinco', fr: 'cinq' } },
      { id: 'six', emoji: '6️⃣', english: 'six', translations: { es: 'seis', fr: 'six' } },
    ],
  },
  {
    id: 'food',
    name: 'Food',
    icon: '🍎',
    color: 'from-lime-300 to-green-400',
    words: [
      { id: 'apple', emoji: '🍎', english: 'apple', translations: { es: 'manzana', fr: 'pomme' } },
      { id: 'banana', emoji: '🍌', english: 'banana', translations: { es: 'plátano', fr: 'banane' } },
      { id: 'bread', emoji: '🍞', english: 'bread', translations: { es: 'pan', fr: 'pain' } },
      { id: 'milk', emoji: '🥛', english: 'milk', translations: { es: 'leche', fr: 'lait' } },
      { id: 'egg', emoji: '🥚', english: 'egg', translations: { es: 'huevo', fr: 'œuf' } },
      { id: 'cheese', emoji: '🧀', english: 'cheese', translations: { es: 'queso', fr: 'fromage' } },
    ],
  },
  {
    id: 'family',
    name: 'Family',
    icon: '👨‍👩‍👧',
    color: 'from-violet-300 to-purple-400',
    words: [
      { id: 'mom', emoji: '👩', english: 'mom', translations: { es: 'mamá', fr: 'maman' } },
      { id: 'dad', emoji: '👨', english: 'dad', translations: { es: 'papá', fr: 'papa' } },
      { id: 'sister', emoji: '👧', english: 'sister', translations: { es: 'hermana', fr: 'sœur' } },
      { id: 'brother', emoji: '👦', english: 'brother', translations: { es: 'hermano', fr: 'frère' } },
      { id: 'baby', emoji: '👶', english: 'baby', translations: { es: 'bebé', fr: 'bébé' } },
      { id: 'grandma', emoji: '👵', english: 'grandma', translations: { es: 'abuela', fr: 'grand-mère' } },
    ],
  },
]

export function getWord(worldId: string, wordId: string): Word | undefined {
  return WORLDS.find((w) => w.id === worldId)?.words.find((w) => w.id === wordId)
}
