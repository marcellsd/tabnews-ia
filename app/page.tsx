import ConfettiAnimation from "./confetti-animation";

const TABNEWS_API_URL =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1";

async function getPublishedContentsCount() {
  try {
    const response = await fetch(TABNEWS_API_URL, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`TabNews API respondeu com status ${response.status}`);
    }

    const total = Number(response.headers.get("x-pagination-total-rows"));

    if (!Number.isFinite(total)) {
      throw new Error("A API do TabNews não retornou o total de conteúdos");
    }

    return total;
  } catch (error) {
    console.error("Não foi possível carregar o total de conteúdos do TabNews", error);
    return null;
  }
}

export default async function Home() {
  const contentsCount = await getPublishedContentsCount();

  return (
    <>
      <ConfettiAnimation />
      <main>
        <p className="eyebrow">Em construção</p>
        <h1>Estamos reconstruindo o TabNews</h1>
        <p className="description">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>
        <p className="contents-count">
          {contentsCount === null
            ? "Total de conteúdos indisponível no momento."
            : `${contentsCount.toLocaleString("pt-BR")} conteúdos publicados no TabNews`}
        </p>
        <a
          className="official-link"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noreferrer"
        >
          Visite o site oficial
        </a>
      </main>
    </>
  );
}
