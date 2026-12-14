'use client'

import { useReveal } from '@/app/hooks/useReveal'

const LINK_WHATSAPP = `https://wa.me/5521993753021?text=${encodeURIComponent('Olá! Vim pelo site do Obah.')}`

export default function Contato() {
  useReveal()

  return (
    <section id="contato" style={{ padding: '100px 40px', background: '#F2EBD9' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '60px', alignItems: 'start' }}>
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#F5A623', marginBottom: '16px', display: 'block' }}>Onde estamos</span>
              <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, color: '#2E2B26', letterSpacing: '-1px' }}>
                Vem pro <em style={{ color: '#F5A623', fontWeight: 400 }}>Obah!</em>
              </h2>
            </div>
            <div>
              <span style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#F5A623', marginBottom: '8px', display: 'block' }}>Endereço</span>
              <p style={{ fontSize: '16px', fontWeight: 300, color: '#2E2B26', lineHeight: 1.6 }}>
                R. Francisco Portela, 2534 — Centro<br />
                São Gonçalo, RJ — CEP 24435-005
              </p>
            </div>
            <div>
              <span style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#F5A623', marginBottom: '12px', display: 'block' }}>Horário</span>
              {[
                { dia: 'Segunda a quinta', hora: null },
                { dia: 'Sexta', hora: 'Confira nossas redes' },
                { dia: 'Sábado', hora: 'Confira nossas redes' },
                { dia: 'Domingo', hora: 'Confira nossas redes' },
              ].map(item => (
                <div key={item.dia} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#4A4540', padding: '8px 0', borderBottom: '1px solid rgba(46,43,38,0.08)' }}>
                  <span>{item.dia}</span>
                  {item.hora
                    ? <span style={{ color: '#8C8278' }}>{item.hora}</span>
                    : <span style={{ color: '#8C8278', fontStyle: 'italic' }}>Fechado</span>
                  }
                </div>
              ))}
            </div>
            <div>
              <span style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#F5A623', marginBottom: '12px', display: 'block' }}>Redes sociais</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a href="https://instagram.com/obahginkeria" target="_blank" style={{ fontSize: '16px', fontWeight: 300, color: '#2E2B26', textDecoration: 'none' }}>@obahginkeria</a>
                <a href="https://wa.me/5521993753021" target="_blank" style={{ fontSize: '16px', fontWeight: 300, color: '#2E2B26', textDecoration: 'none' }}>(21) 99375-3021</a>
              </div>
            </div>
            <div>
              <span style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#F5A623', marginBottom: '12px', display: 'block' }}>Diferenciais</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['Mesas externas', 'Ótimos coquetéis', 'Música ao vivo'].map(item => (
                  <span key={item} style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C8841A', border: '1px solid #F5A623', padding: '6px 14px', borderRadius: '1px' }}>{item}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal reveal-delay-1">
            <span style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#F5A623', marginBottom: '16px', display: 'block' }}>Fale conosco</span>
            <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '28px', fontWeight: 700, color: '#2E2B26', marginBottom: '16px' }}>
              Chama no <em style={{ color: '#F5A623', fontWeight: 400 }}>WhatsApp</em>
            </h3>
            <p style={{ fontSize: '15px', fontWeight: 300, color: '#4A4540', lineHeight: 1.7, marginBottom: '24px' }}>
              Dúvidas sobre eventos, reservas ou aniversários? Fale direto com a gente. Respondemos por lá.
            </p>
            <a href={LINK_WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ display: 'block', textAlign: 'center', background: '#F5A623', color: '#fff', padding: '14px 28px', fontSize: '13px', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none', borderRadius: '2px' }}>
              Chamar no WhatsApp
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}