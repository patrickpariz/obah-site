'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const FOTO_CAPA = '/capa-reserva.jpg'

const INGRESSOS = 'https://ingressos.obahoficial.com.br'
const WHATSAPP = '5521993753021'
const INSTAGRAM = 'obahginkeria'
const ENDERECO = 'R. Francisco Portela, 2534 - Centro, São Gonçalo - RJ, 24435-005'

const LINK_RESERVAS = `${INGRESSOS}/reservas`
const LINK_WHATSAPP = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá! Vim pela bio do Instagram do Obah.')}`
const LINK_INSTAGRAM = `https://instagram.com/${INSTAGRAM}`
const LINK_MAPA = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ENDERECO)}`

// Mesmo estilo do /reservas (classes com prefixo b- para não colidir com o resto do site)
const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Manrope:wght@400;500;600;700&display=swap');
.b-root{
  --bg:#f7f4ee; --ink:#1f2a27; --mute:#5b6662; --line:#ddd6c7; --card:#fffdf9;
  --yel:#f4c542; --yelD:#e2ae1c; --yelS:#d9a915; --gold:#c99a10; --green:#23403a;
  --fh:'Outfit',sans-serif; --fb:'Manrope',sans-serif;
  font-family:var(--fb);background:var(--bg);color:var(--ink);
  display:flex;flex-direction:column;min-height:100vh;
}
.b-root *,.b-root *::before,.b-root *::after{box-sizing:border-box;margin:0;padding:0;}
.b-wrap{width:100%;max-width:520px;margin:0 auto;}
.b-cover{width:100%;height:230px;background:linear-gradient(160deg,#f6d77a 0%,#e9b84a 100%);background-size:cover;background-position:center;position:relative;}
.b-avatar{position:absolute;left:24px;bottom:-34px;width:68px;height:68px;border-radius:50%;background:var(--green) center/cover no-repeat;border:3px solid var(--bg);display:flex;align-items:center;justify-content:center;font-family:var(--fh);font-weight:700;font-size:20px;color:var(--yel);}
.b-hero{padding:52px 24px 0;}
.b-kicker{font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);font-weight:700;}
.b-h1{margin-top:8px;font-family:var(--fh);font-weight:600;font-size:36px;letter-spacing:-0.02em;line-height:1.05;text-wrap:balance;}
.b-sub{margin-top:12px;font-size:15px;line-height:1.55;color:var(--mute);max-width:320px;}
.b-page{padding:28px 24px 40px;display:flex;flex-direction:column;gap:12px;}
.b-btn{display:flex;align-items:center;justify-content:center;gap:8px;padding:19px;font-family:var(--fb);font-size:13px;letter-spacing:0.16em;text-transform:uppercase;font-weight:700;border:none;cursor:pointer;border-radius:4px;width:100%;text-decoration:none;}
.b-btn-main{background:var(--yel);color:var(--ink);box-shadow:0 3px 0 var(--yelS);}
.b-btn-outline{background:transparent;border:1px solid var(--ink);color:var(--ink);}
.b-btn-whatsapp{background:var(--green);color:var(--bg);}
.b-ajuda{font-size:13px;line-height:1.5;color:var(--mute);}
.b-ajuda-c{text-align:center;}
.b-eventos{display:flex;flex-direction:column;gap:8px;margin-top:-2px;margin-bottom:6px;}
.b-evento{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:4px;padding:10px;text-decoration:none;color:var(--ink);}
.b-evento:active{border-color:var(--yelD);}
.b-evento-img{width:56px;height:56px;border-radius:4px;object-fit:cover;flex:none;display:block;}
.b-evento-vazio{width:56px;height:56px;border-radius:4px;background:#efe9dc;display:flex;align-items:center;justify-content:center;font-size:22px;flex:none;}
.b-evento-info{flex:1;min-width:0;}
.b-evento-nome{font-family:var(--fh);font-weight:600;font-size:17px;line-height:1.2;margin-top:3px;}
.b-sinal{font-family:var(--fb);font-weight:700;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:var(--gold);white-space:nowrap;}
.b-footer{margin-top:auto;padding:24px;background:var(--green);text-align:center;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:var(--yel);}
`

function formatarData(iso) {
  if (!iso) return ''
  const [a, m, d] = iso.split('-').map(Number)
  const dt = new Date(a, m - 1, d)
  const dia = dt.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')
  const mes = dt.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')
  return `${dia} ${String(d).padStart(2, '0')} ${mes}`
}

function formatarHora(t) {
  if (!t) return ''
  const hm = t.slice(0, 5)
  return hm.endsWith(':00') ? `${hm.slice(0, 2)}h` : hm
}

function dataHora(ev) {
  return `${formatarData(ev.date)}${ev.time ? ` · ${formatarHora(ev.time)}` : ''}`
}

export default function Bio() {
  const [eventos, setEventos] = useState([])
  const [loading, setLoading] = useState(true)
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    async function carregar() {
      try {
        const hoje = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' })
        const { data } = await supabase
          .from('events')
          .select('*')
          .eq('status', 'active')
          .order('date', { ascending: true })
          .limit(30)
        const futuros = (data || [])
          .filter(e => e.slug && (e.end_date || e.date) >= hoje)
          .slice(0, 6)
        setEventos(futuros)
      } catch (_) {
        setEventos([])
      }
      setLoading(false)
    }
    carregar()
  }, [])

  const temEventos = eventos.length > 0
  const proximo = eventos[0]

  return (
    <div className="b-root">
      <style>{STYLE}</style>

      <div className="b-wrap">
        <div className="b-cover" style={{ backgroundImage: `url(${FOTO_CAPA})` }}>
          <div className="b-avatar">obah!</div>
        </div>

        <div className="b-hero">
          <div className="b-kicker">Bar &amp; Ginkeria · São Gonçalo</div>
          <h1 className="b-h1">Bem-vindo ao Obah!</h1>
          <p className="b-sub">Ingressos, reservas, cardápio e tudo o que você precisa em um só lugar.</p>
        </div>

        <div className="b-page">

          {loading && (
            <button type="button" className="b-btn b-btn-main" disabled style={{ opacity: 0.55, cursor: 'default' }}>
              Ingressos
            </button>
          )}

          {!loading && temEventos && (
            <>
              <button
                type="button"
                className="b-btn b-btn-main"
                onClick={() => setAberto(a => !a)}
                aria-expanded={aberto}
              >
                Ingressos {aberto ? '−' : '+'}
              </button>

              {!aberto && (
                <p className="b-ajuda">Próximo: {proximo.name} · {dataHora(proximo)}</p>
              )}

              {aberto && (
                <div className="b-eventos">
                  {eventos.map(ev => (
                    <a key={ev.id} href={`${INGRESSOS}/eventos/${ev.slug}`} className="b-evento">
                      {(ev.image_url || ev.hero_image_url)
                        ? <img className="b-evento-img" src={ev.image_url || ev.hero_image_url} alt={ev.name} loading="lazy" />
                        : <div className="b-evento-vazio">{ev.emoji || '🎟️'}</div>
                      }
                      <div className="b-evento-info">
                        <div className="b-kicker">{dataHora(ev)}</div>
                        <div className="b-evento-nome">{ev.name}</div>
                      </div>
                      <span className="b-sinal">Comprar →</span>
                    </a>
                  ))}
                </div>
              )}
            </>
          )}

          {!loading && !temEventos && (
            <a href={INGRESSOS} className="b-btn b-btn-main" target="_blank" rel="noopener noreferrer">
              Ingressos
            </a>
          )}

          <a href={LINK_RESERVAS} className="b-btn b-btn-outline" target="_blank" rel="noopener noreferrer">Reservar mesa</a>
          <a href="/cardapio" className="b-btn b-btn-outline">Cardápio</a>
          <a href={LINK_WHATSAPP} className="b-btn b-btn-whatsapp" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={LINK_INSTAGRAM} className="b-btn b-btn-outline" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={LINK_MAPA} className="b-btn b-btn-outline" target="_blank" rel="noopener noreferrer">Como chegar</a>

          <p className="b-ajuda b-ajuda-c" style={{ marginTop: '14px' }}>
            R. Francisco Portela, 2534 · Centro, São Gonçalo
          </p>
          <p className="b-ajuda b-ajuda-c" style={{ fontSize: '12px' }}>
            Preços sujeitos a alteração sem aviso prévio.<br />
            Venda e consumo de bebidas alcoólicas proibidos para menores de 18 anos. Beba com moderação.
          </p>
        </div>
      </div>

      <footer className="b-footer">Obah! Bar &amp; Ginkeria</footer>
    </div>
  )
}