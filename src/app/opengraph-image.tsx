import { ImageResponse } from 'next/og'

export const alt = 'Vero Gusto — rodízio de pizza para eventos em Brasília'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#fbf6ee', color: '#231a15', padding: '72px', fontFamily: 'serif', borderLeft: '28px solid #c2361f' }}>
      <div style={{ display: 'flex', fontSize: 30, letterSpacing: 6, color: '#c2361f', fontFamily: 'sans-serif', fontWeight: 700 }}>VERO GUSTO</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 82, lineHeight: 1.02, maxWidth: 1000 }}>Rodízio de pizza para eventos em Brasília</div>
        <div style={{ display: 'flex', fontSize: 32, marginTop: 30, color: '#6b5d53', fontFamily: 'sans-serif' }}>Forno, pizzaiolo e garçons no local · DF e Entorno</div>
      </div>
      <div style={{ display: 'flex', fontSize: 24, color: '#2e5a3a', fontFamily: 'sans-serif', fontWeight: 700 }}>verogusto.com.br</div>
    </div>, size,
  )
}
