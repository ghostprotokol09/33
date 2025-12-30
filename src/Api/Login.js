export const login = async () => {
  const res = await fetch('https://reqres.in/api/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': 'reqres-free-v1'
    },
    body: JSON.stringify({
      email: 'eve.holt@reqres.in',
      password: 'cityslicka'
    })
  })

  const data = await res.json()

  if (!res.ok) throw new Error(data.error)

  localStorage.setItem('token', data.token)
  return data.token
}
