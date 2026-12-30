import Image from 'next/image'
import dynamic from 'next/dynamic'
import { Component, useEffect, useState, type ReactNode } from 'react'

const Avatar3D = dynamic(() => import('./Avatar3D'), { ssr: false })

class ModelBoundary extends Component<{ children: ReactNode; onFailure: () => void }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error) { console.error(error); this.props.onFailure() }
  render() { return this.state.failed ? null : this.props.children }
}

type Mode = 'loading' | 'live' | 'failed' | 'unsupported'

export default function HeroCharacter() {
  const [mode, setMode] = useState<Mode>('loading')
  useEffect(() => {
    if (mode !== 'loading') return
    const timer = setTimeout(() => setMode('failed'), 30000)
    return () => clearTimeout(timer)
  }, [mode])

  function fallback() {
    setMode(document.createElement('canvas').getContext('webgl2') ? 'failed' : 'unsupported')
  }

  return (
    <div className={mode === 'live' ? 'scene live' : 'scene'}>
      {mode === 'failed' || mode === 'unsupported' ? (
        <button className="model-retry" type="button" onClick={() => setMode('loading')}>
          {mode === 'unsupported' ? 'WebGL 2 indisponível' : 'Falha ao carregar o 3D'} · Tentar novamente
        </button>
      ) : (
        <>
          <div className="shadow-contact" />
          <ModelBoundary onFailure={fallback}>
            <Avatar3D onReady={() => setMode('live')} onFailure={fallback} />
          </ModelBoundary>
          <Image className="marks" src="/images/accent-marks.png" alt=""
            width={1312} height={1199} sizes="12vw" loading="eager" />
        </>
      )}
    </div>
  )
}
