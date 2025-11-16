import { useState } from 'react'
import './App.css'
import { useStore } from './store'

function App() {
  const { names, addName, deleteName } = useStore()
  const [input, setInput] = useState('')

  return (
    <>
      <h1>Список имён</h1>

      <input
        placeholder='введите имя'
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        onClick={() => {
          if (input.trim() !== '') {
            addName(input)
            setInput('')   // очищаем input
          }
        }}
      >
        Добавить
      </button>

      <ul>
        {names.map((name, index) => (
          <li key={index}>
            {name}
            <button onClick={() => deleteName(index)}>удалить</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App

