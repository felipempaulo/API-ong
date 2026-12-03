
import { useEffect, useState } from 'react'
import { listarCampanhas } from '../../api.js'
import './campanhas.css'

function Campanhas() {
  const [campanhas, setCampanhas] = useState([])
  const [busca, setBusca] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarCampanhas() {
      try {
        const dados = await listarCampanhas()
        setCampanhas(dados)
      } catch {
        setErro('Não foi possível carregar as campanhas.')
      } finally {
        setCarregando(false)
      }
    }

    carregarCampanhas()
  }, [])

  const campanhasFiltradas = campanhas.filter((campanha) =>
    campanha.titulo.toLowerCase().includes(busca.toLowerCase()) ||
    campanha.objetivo.toLowerCase().includes(busca.toLowerCase())
  )

  if (carregando) {
    return <p>Carregando campanhas...</p>
  }

  if (erro) {
    return <p>{erro}</p>
  }

  return (
    <section className="campanhas" id="campanhas">

      <div className="campanhas-titulo">
        <div>
          <span className="campanhas-subtitulo">
            Faça parte de uma mudança
          </span>
          <h2>Campanhas em destaque</h2>
        </div>
      </div>

      <input
        type="text"
        placeholder="Pesquisar campanhas..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <div className="campanhas-lista">

        {campanhasFiltradas.length === 0 ? (
          <p>Nenhuma campanha encontrada.</p>
        ) : (
          campanhasFiltradas.map((campanha) => {
            const porcentagem = campanha.meta > 0
              ? Math.min(
                  (campanha.arrecadado / campanha.meta) * 100,
                  100
                )
              : 0

            return (
              <article className="campanha-card" key={campanha.id}>

                <div className="campanha-conteudo">

                  <h3>{campanha.titulo}</h3>

                  <p>{campanha.objetivo}</p>

                  <div className="campanha-progresso">
                    <div className="progresso-barra">
                      <div
                        className="progresso-preenchido"
                        style={{ width: `${porcentagem}%` }}
                      ></div>
                    </div>

                    <span>{Math.round(porcentagem)}%</span>
                  </div>

                  <div className="campanha-valores">
                    <span>
                      ♥ R$ {campanha.arrecadado.toLocaleString('pt-BR')}
                    </span>

                    <span>
                      Meta: R$ {campanha.meta.toLocaleString('pt-BR')}
                    </span>
                  </div>

                  <a href="#doar" className="campanha-botao">
                    ♥ Doar agora
                  </a>

                </div>
              </article>
            )
          })
        )}

      </div>

    </section>
  )
}

export default Campanhas
