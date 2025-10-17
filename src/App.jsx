import { useState } from 'react'
import './index.css'

export default function App() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [ingredient, setIngredient] = useState(null)
  const [recipes, setRecipes] = useState([])

  const onPick = (f) => {
    setFile(f)
    setPreview(f ? URL.createObjectURL(f) : null)
    setIngredient(null)
    setRecipes([])
  }

  const recognize = () => {
    if (!file) return
    setLoading(true)

    // simple fake recognizer for now
    const ING = ['Tomato', 'Egg', 'Banana', 'Potato', 'Chicken', 'Apple']
    const label = ING[Math.floor(Math.random() * ING.length)]
    const demoRecipes = [
      { id: 1, title: `${label} Bowl`, time: '15 min' },
      { id: 2, title: `${label} Wrap`, time: '20 min' },
      { id: 3, title: `${label} Salad`, time: '10 min' },
    ]

    setTimeout(() => {
      setIngredient(label)
      setRecipes(demoRecipes)
      setLoading(false)
    }, 800)
  }

  return (
    <main>
      <div className="container">
        <h1>AI Chef</h1>
        <p>Upload a photo and get instant recipe ideas</p>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => onPick(e.target.files?.[0] || null)}
        />

        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{ width: '100%', borderRadius: '8px', marginTop: '10px' }}
          />
        )}

        <button disabled={!file || loading} onClick={recognize}>
          {loading ? 'Recognizing…' : 'Recognize & Get Recipes'}
        </button>

        {ingredient && (
          <>
            <h2 style={{ textAlign: 'center', marginTop: '20px' }}>
              Recipes for <span style={{ color: '#a3e635' }}>{ingredient}</span>
            </h2>
            {recipes.map((r) => (
              <div key={r.id} className="recipe-card">
                <strong>{r.title}</strong>
                <small> {r.time}</small>
              </div>
            ))}
          </>
        )}
      </div>
    </main>
  )
}
