import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function Envelope({ opening }) {
  return <div className={'post' + (opening ? ' opening' : '')} aria-hidden="true">
    <span className="spark one">✦</span><span className="spark two">✧</span>
    <span className="spark three">♡</span><span className="spark four">✦</span>
    <div className="envelope"><div className="paper">♡</div><div className="pocket" /><div className="flap" /><div className="seal">♥</div></div>
  </div>
}

function App() {
  const [page, setPage] = useState('cover')
  const [opening, setOpening] = useState(false)
  const heading = useRef(null)
  const timer = useRef(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    if (page !== 'cover') heading.current?.focus()
  }, [page])

  function openLetter() {
    setOpening(true)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(() => {
      setPage('letter')
      setOpening(false)
    }, reducedMotion ? 0 : 670)
  }

  const again = page === 'again'
  return <main>
    <header><span className="monogram" aria-hidden="true">K</span> For Keerthana <span className="header-heart" aria-hidden="true">♡</span></header>
    <section key={page} className={'card ' + page} aria-labelledby="title">
      {page === 'cover' && <>
        <Envelope opening={opening} />
        <p className="eyebrow">A letter for you</p>
        <h1 id="title" ref={heading} tabIndex={-1}>I’m sorry,<br /><em>Keerthana.</em></h1>
        <p className="intro">There’s something I want to say to you.</p>
        <button disabled={opening} onClick={openLetter}>Open my letter <span aria-hidden="true">↗</span></button>
      </>}
      {page === 'letter' && <>
        <p className="eyebrow">From me to you</p>
        <h1 id="title" ref={heading} tabIndex={-1}>Dear <em>Keerthana,</em></h1>
        <div className="letter-copy">
          <p>I’m sorry for what I did and for hurting you. I should have thought about how my actions would make you feel. You deserved more care from me.</p>
          <p>Even if I do all this, you might still be angry with me. I get that. I’m sorry for my actions, and you can take all the time you need.</p>
          <p className="promise">I promise I won’t leave any holes in our bond. Even if I make one, I’ll try my best to cover it fasttt. ♡</p>
          <p>I’ll listen when you’re ready to talk and own up when I mess up. You mean a lot to me, Keerthana, and I want my actions to show it.</p>
        </div>
        <button onClick={() => setPage('question')}>One little question <span aria-hidden="true">↗</span></button>
      </>}
      {(page === 'question' || again) && <>
        <div className="symbol" aria-hidden="true">{again ? '🥺' : '♡'}</div>
        <h1 id="title" ref={heading} tabIndex={-1}>{again ? <>Are you sure you’re <em>not angry? 😭</em></> : <>Are you still <em>angry</em> with me?</>}</h1>
        <div className="answers">
          <button onClick={() => setPage('thanks')}>{again ? 'Yes, I’m sure 💗' : 'Yes, I’m still angry'}</button>
          <button className="secondary" onClick={() => setPage(again ? 'thanks' : 'again')}>{again ? 'Still a little angry' : 'No, I’m not'}</button>
        </div>
      </>}
      {page === 'thanks' && <>
        <div className="symbol" aria-hidden="true">♥</div>
        <h1 id="title" ref={heading} tabIndex={-1}>Thank <em>you.</em></h1>
        <p className="intro">Thank you for reading this and telling me how you feel. I’ll show you I meant what I said. 💗</p>
        <button className="secondary" onClick={() => setPage('cover')}>Back to the envelope</button>
      </>}
    </section>
    <footer>Made with love</footer>
  </main>
}

createRoot(document.getElementById('root')).render(<App />)
