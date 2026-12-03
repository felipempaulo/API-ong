const API_URL = 'http://localhost:3000'

export async function requisicaoApi(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    ...opcoes,
    headers: {
      ...(opcoes.body ? { 'Content-Type': 'application/json' } : {}),
      ...opcoes.headers,
    },
  })

  if (!resposta.ok) {
    throw new Error(`Erro na requisição: ${resposta.status}`)
  }

  if (resposta.status === 204) {
    return null
  }

  return resposta.json()
}

export function listarCampanhas() {
  return requisicaoApi('/campanhas')
}
