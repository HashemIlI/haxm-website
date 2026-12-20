/* eslint-disable @next/next/no-img-element */
'use client'

import { FileText, Send } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'

type Knowledge = { question: string; keywords: string; answer: string; source: string }
type Message = { role: 'user' | 'bot'; text: string; source?: string }

type Props = {
  companyName: string
  greeting: string
  placeholder: string
  fallback: string
  knowledge: Knowledge[]
  labels: { send: string; typing: string; source: string; input: string; log: string; sources: string }
}

/** Light Arabic normalisation so "الاسترجاع" matches "استرجاع", "أ/إ/آ" match "ا", etc. */
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const score = (query: string, item: Knowledge) => {
  const q = normalize(query)
  const words = q.split(' ').map((w) => w.replace(/^ال/, ''))
  const keys = item.keywords
    .split(/[,،]/)
    .map((k) => normalize(k).replace(/^ال/, ''))
    .filter(Boolean)
  let total = 0
  for (const k of keys) {
    if (q.includes(k)) total += 2
    else if (words.some((w) => w.length > 2 && (k.includes(w) || w.includes(k)))) total += 1
  }
  if (normalize(item.question) === q) total += 5
  return total
}

export const DemoChat = ({ companyName, greeting, placeholder, fallback, knowledge, labels }: Props) => {
  const [messages, setMessages] = useState<Message[]>(greeting ? [{ role: 'bot', text: greeting }] : [])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [activeSource, setActiveSource] = useState<string | null>(null)
  const sources = Array.from(new Set(knowledge.map((k) => k.source).filter(Boolean)))
  const listRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  // Keep the newest message in view (without animation for visitors who turn off motion).
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({ top: list.scrollHeight, behavior: reduce ? 'auto' : 'smooth' })
  }, [messages, typing])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const ask = (text: string) => {
    const question = text.trim()
    if (!question || typing) return
    setMessages((m) => [...m, { role: 'user', text: question }])
    setInput('')
    setTyping(true)
    const best = knowledge
      .map((k) => ({ k, s: score(question, k) }))
      .sort((a, b) => b.s - a.s)[0]
    const reply: Message = best && best.s > 0 ? { role: 'bot', text: best.k.answer, source: best.k.source } : { role: 'bot', text: fallback }
    timer.current = window.setTimeout(() => {
      setMessages((m) => [...m, reply])
      setActiveSource(reply.source ?? null)
      setTyping(false)
    }, 700)
  }

  return (
    <div className="chat">
      <div className="chat__header">
        <span className="console__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <img src="/haxm-mark-on-light.svg" alt="" width={18} height={18} />
        <span>{companyName}</span>
      </div>
      <div className="chat__layout">
      {sources.length ? (
        <aside className="chat__sources" aria-label={labels.sources}>
          <p className="chat__sources-title">{labels.sources}</p>
          <ul>
            {sources.map((s) => (
              <li key={s} className={s === activeSource ? 'is-active' : undefined}>
                <FileText size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
      <div className="chat__main">
      {/* Only the conversation is a live region, so new answers are read out but chips and the input are not. */}
      <div className="chat__messages" ref={listRef} role="log" aria-live="polite" aria-label={labels.log}>
        {messages.map((m, i) => (
          <div key={i} className={`chat__msg chat__msg--${m.role}`}>
            <p>{m.text}</p>
            {m.source ? (
              <span className="chat__source">
                {labels.source}: {m.source}
              </span>
            ) : null}
          </div>
        ))}
        {typing ? <div className="chat__msg chat__msg--bot chat__typing">{labels.typing}</div> : null}
      </div>
      {knowledge.length ? (
        <div className="chat__chips">
          {knowledge.slice(0, 4).map((k, i) => (
            <button key={`${i}-${k.question}`} type="button" className="chip" onClick={() => ask(k.question)} disabled={typing}>
              {k.question}
            </button>
          ))}
        </div>
      ) : null}
      <form
        className="chat__form"
        onSubmit={(e) => {
          e.preventDefault()
          ask(input)
        }}
      >
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={placeholder} aria-label={placeholder || labels.input} maxLength={300} />
        <button type="submit" className="btn btn--primary btn--icon" aria-label={labels.send} disabled={typing || !input.trim()}>
          <Send size={18} className="flip-rtl" aria-hidden="true" />
        </button>
      </form>
      </div>
      </div>
    </div>
  )
}
