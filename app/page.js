import Confetti from './confetti'

async function getPublishedContentsTotal() {
  try {
    const response = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new&page=1',
      { cache: 'no-store' }
    )

    if (!response.ok) return null

    const total = response.headers.get('x-pagination-total-rows')
    return total ? Number(total) : null
  } catch {
    return null
  }
}

export default async function Home() {
  const totalContents = await getPublishedContentsTotal()

  return (
    <main className="page">
      <Confetti />
      <section className="card" aria-labelledby="titulo">
        <p className="eyebrow">Em construção</p>
        <h1 id="titulo">TabNews em reconstrução</h1>
        <p className="message">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir conteúdos
          com valor concreto
        </p>

        <p className="count" aria-live="polite">
          <span className="count-label">Total de conteúdos publicados no TabNews</span>
          <strong className="count-value">
            {typeof totalContents === 'number'
              ? totalContents.toLocaleString('pt-BR')
              : 'Indisponível no momento'}
          </strong>
        </p>

        <a
          className="link"
          href="https://www.tabnews.com.br/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visitar o TabNews oficial
        </a>
      </section>
    </main>
  )
}
