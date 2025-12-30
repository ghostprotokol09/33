import { useState } from 'react'
import { login } from './Api/Login'

function App() {
  const [msg, setMsg] = useState('')

  const handleSave = async () => {
    try {
      await login()
      setMsg('сохранено')
      setTimeout(() => setMsg(''), 3000)
    } catch {
      setMsg('ошибка')
      setTimeout(() => setMsg(''), 3000)
    }
  }

  return (
    <div>
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Пароль" />
      <button onClick={handleSave}>Сохранить</button>
      {msg && <p>{msg}</p>}
    </div>
  )
}

export default App
