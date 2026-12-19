import Confetti from './confetti'
import { Suspense } from 'react'

async function PublishedContentsTotal() {
  let totalContents = null

  try {
    const response = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new&page=1',
      { next: { revalidate: 300 } },
    )

    if (response.ok) {
      const total = response.headers.get('x-pagination-total-rows')
      const parsedTotal = total === null ? NaN : Number(total)
      totalContents = Number.isFinite(parsedTotal) ? parsedTotal : null
    }
  } catch {
    // Mantém o conteúdo principal disponível se a API estiver fora do ar.
  }

  return (
    <p className="count" aria-live="polite">
      <span className="count-label">
        Total de conteúdos publicados no TabNews
      </span>
      <strong className="count-value">
        {typeof totalContents === 'number'
          ? totalContents.toLocaleString('pt-BR')
          : 'Indisponível no momento'}
      </strong>
    </p>
  )
}

function ContentsCountFallback() {
  return (
    <p className="count" aria-live="polite">
      <span className="count-label">
        Total de conteúdos publicados no TabNews
      </span>
      <strong className="count-value">Carregando…</strong>
    </p>
  )
}

export default function Home() {
  return (
    <main className="page">
      <Confetti />
      <section className="card" aria-labelledby="titulo">
        <p className="eyebrow">Falha intencional na home</p>
        <h1 id="titulo">TabNews em reconstrução</h1>
        <p className="message">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>

        <Suspense fallback={<ContentsCountFallback />}>
          <PublishedContentsTotal />
        </Suspense>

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
