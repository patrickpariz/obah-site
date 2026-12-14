'use client'

import { useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// Ordem das seções. Categorias que não estiverem aqui aparecem no fim, automaticamente.
const ORDEM = [
  'Petiscos',
  'Cerveja',
  'Bebidas',
  'Drinks',
  'Drinks Exclusivos',
  'Combos',
]

// Distância do topo onde a seção "ativa" é considerada (navbar 72px + barra de atalhos)
const OFFSET = 140

function idDe(cat) {
  return 'cat-' + cat.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-')
}

export default function Cardapio() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [ativa, setAtiva] = useState('')
  const barraRef = useRef(null)
  const travado = useRef(false)
  const [detalhe, setDetalhe] = useState(null)

  useEffect(() => {
    async function fetchItems() {
      const { data } = await supabase
        .from('menu_items')
        .select('*')
        .eq('active', true)
        .order('order', { ascending: true })
      setItems(data || [])
      setLoading(false)
    }
    fetchItems()
  }, [])

  const presentes = [...new Set(items.map(i => i.category).filter(Boolean))]
  const categorias = [
    ...ORDEM.filter(c => presentes.includes(c)),
    ...presentes.filter(c => !ORDEM.includes(c)),
  ]
  const chave = categorias.join('|')

  // Destaca o atalho da seção que está na tela
  useEffect(() => {
    if (categorias.length === 0) return
    function onScroll() {
      if (travado.current) return
      let atual = categorias[0]
      for (const cat of categorias) {
        const el = document.getElementById(idDe(cat))
        if (el && el.getBoundingClientRect().top <= OFFSET + 10) atual = cat
      }
      const fimDaPagina = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (fimDaPagina) atual = categorias[categorias.length - 1]
      setAtiva(atual)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [chave])

  // Mantém o atalho ativo visível na barra (no celular a barra rola para o lado)
  useEffect(() => {
    const barra = barraRef.current
    if (!barra || !ativa) return
    const btn = Array.from(barra.children).find(b => b.dataset.cat === ativa)
    if (btn) {
      barra.scrollTo({ left: btn.offsetLeft - barra.clientWidth / 2 + btn.clientWidth / 2, behavior: 'smooth' })
    }
  }, [ativa])

  useEffect(() => {
    if (!detalhe) return
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(e) { if (e.key === 'Escape') setDetalhe(null) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = anterior
      window.removeEventListener('keydown', onKey)
    }
  }, [detalhe])

  function irPara(cat) {
    const el = document.getElementById(idDe(cat))
    if (!el) return
    setAtiva(cat)
    travado.current = true
    const y = el.getBoundingClientRect().top + window.scrollY - OFFSET
    window.scrollTo({ top: y, behavior: 'smooth' })
    setTimeout(() => { travado.current = false }, 800)
  }

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '72px', minHeight: '100vh', background: '#FBF7EF' }}>

        <div style={{ background: '#2E2B26', padding: '60px 40px 40px' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <span style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(245,166,35,0.8)', display: 'block', marginBottom: '12px' }}>
              Obah! Bar & Ginkeria
            </span>
            <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 700, color: '#fff', letterSpacing: '-2px', lineHeight: 1 }}>
              Nosso <em style={{ color: '#F5A623', fontWeight: 400 }}>cardápio</em>
            </h1>
          </div>
        </div>

        {categorias.length > 0 && (
          <div style={{ background: '#fff', borderBottom: '1px solid rgba(46,43,38,0.08)', position: 'sticky', top: '72px', zIndex: 50 }}>
            <div
              ref={barraRef}
              style={{ position: 'relative', maxWidth: '1100px', margin: '0 auto', padding: '0 20px', display: 'flex', gap: '0', overflowX: 'auto' }}
            >
              {categorias.map(cat => (
                <button
                  key={cat}
                  data-cat={cat}
                  onClick={() => irPara(cat)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: '16px 18px', fontSize: '13px', fontWeight: 500,
                    letterSpacing: '0.06em', textTransform: 'uppercase',
                    color: ativa === cat ? '#F5A623' : '#8C8278',
                    borderBottom: ativa === cat ? '2px solid #F5A623' : '2px solid transparent',
                    whiteSpace: 'nowrap', transition: 'all 0.2s',
                    fontFamily: 'inherit'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '16px 40px 48px' }}>
          {loading && (
            <p style={{ textAlign: 'center', color: '#8C8278', padding: '60px 0' }}>Carregando cardapio...</p>
          )}

          {!loading && items.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 24px', color: '#8C8278' }}>
              <div style={{ fontSize: '40px', marginBottom: '12px' }}>🍽️</div>
              <p style={{ fontSize: '16px' }}>Cardápio em atualização. Volte em breve!</p>
            </div>
          )}

          {!loading && categorias.map(cat => {
            const lista = items.filter(item => item.category === cat)
            return (
              <section key={cat} id={idDe(cat)} style={{ paddingTop: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '14px', paddingBottom: '10px', borderBottom: '2px solid #F5A623' }}>
                  <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700, color: '#2E2B26', letterSpacing: '-1px', lineHeight: 1 }}>
                    {cat}
                  </h2>
                  <span style={{ fontSize: '12px', color: '#8C8278' }}>
                    {lista.length} {lista.length === 1 ? 'item' : 'itens'}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '10px' }}>
                  {lista.map(item => (
                    <div key={item.id} onClick={() => setDetalhe(item)} style={{ display: 'flex', gap: '12px', alignItems: 'center', background: '#fff', borderRadius: '8px', padding: '10px', border: '1px solid rgba(46,43,38,0.08)', cursor: 'pointer' }}>
                      {item.image_url
                        ? <img src={item.image_url} alt={item.name} loading="lazy" decoding="async" style={{ width: '76px', height: '76px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0, display: 'block' }} />
                        : <div style={{ width: '76px', height: '76px', background: '#F2EBD9', borderRadius: '6px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px' }}>🍽️</div>
                      }
                      <div style={{ flex: 1, minWidth: 0 }}>
                        {item.badge && (
                          <span style={{ display: 'inline-block', background: '#F5A623', color: '#2E2B26', fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '2px 7px', borderRadius: '3px', marginBottom: '4px' }}>
                            {item.badge}
                          </span>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px' }}>
                          <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '15px', fontWeight: 700, color: '#2E2B26', lineHeight: 1.25 }}>
                            {item.name}
                          </h3>
                          <span style={{ fontSize: '15px', fontWeight: 700, color: '#F5A623', whiteSpace: 'nowrap' }}>
                            R$ {Number(item.price).toFixed(2).replace('.', ',')}
                          </span>
                        </div>
                        {item.description && (
                          <p style={{ fontSize: '12px', color: '#8C8278', lineHeight: 1.45, marginTop: '4px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )
          })}
        </div>

        {!loading && items.length > 0 && (
          <p style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 40px 40px', fontSize: '12px', color: '#8C8278', lineHeight: 1.6, textAlign: 'center' }}>
             Preços sujeitos a alteração sem aviso prévio.
            <br />
            Venda e consumo de bebidas alcoólicas proibidos para menores de 18 anos. Beba com moderação.
          </p>
        )}

        {detalhe && (
          <div
            onClick={() => setDetalhe(null)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(30,28,24,0.82)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
          >
            <div
              onClick={e => e.stopPropagation()}
              style={{ background: '#fff', borderRadius: '10px', maxWidth: '460px', width: '100%', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}
            >
              <button
                onClick={() => setDetalhe(null)}
                aria-label="Fechar"
                style={{ position: 'absolute', top: '10px', right: '10px', width: '34px', height: '34px', borderRadius: '50%', border: 'none', background: 'rgba(30,28,24,0.7)', color: '#fff', fontSize: '18px', cursor: 'pointer', lineHeight: 1 }}
              >
                ×
              </button>
              {detalhe.image_url && (
                <img src={detalhe.image_url} alt={detalhe.name} style={{ width: '100%', maxHeight: '55vh', objectFit: 'cover', display: 'block', borderRadius: '10px 10px 0 0' }} />
              )}
              <div style={{ padding: '18px 20px 22px' }}>
                {detalhe.badge && (
                  <span style={{ display: 'inline-block', background: '#F5A623', color: '#2E2B26', fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '2px 7px', borderRadius: '3px', marginBottom: '8px' }}>
                    {detalhe.badge}
                  </span>
                )}
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '22px', fontWeight: 700, color: '#2E2B26', lineHeight: 1.2, marginBottom: '8px' }}>
                  {detalhe.name}
                </h3>
                {detalhe.description && (
                  <p style={{ fontSize: '14px', color: '#8C8278', lineHeight: 1.6, marginBottom: '14px' }}>
                    {detalhe.description}
                  </p>
                )}
                <p style={{ fontSize: '22px', fontWeight: 700, color: '#F5A623' }}>
                  R$ {Number(detalhe.price).toFixed(2).replace('.', ',')}
                </p>
              </div>
            </div>
          </div>
        )}

      </main>
      <Footer />
    </>
  )
}