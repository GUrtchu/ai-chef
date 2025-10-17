export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  // Demo recognizer: no real ML, just a random label for now.
  const INGREDIENTS = ['Tomato', 'Egg', 'Banana', 'Potato', 'Chicken', 'Apple']
  const label = INGREDIENTS[Math.floor(Math.random() * INGREDIENTS.length)]

  const recipes = [
    { id: 1, title: `${label} Pasta`,  time: '15 min', diff: 'Easy' },
    { id: 2, title: `${label} Salad`,  time: '10 min', diff: 'Easy' },
    { id: 3, title: `${label} Soup`,   time: '25 min', diff: 'Med'  },
  ]

  return res.status(200).json({ label, recipes })
}
