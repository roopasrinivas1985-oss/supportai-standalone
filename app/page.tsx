'use client'

import { FormEvent, useState } from 'react'
import { ArrowRight, Check, ChevronDown, CircleHelp, Headphones, Menu, Send, Sparkles, X } from 'lucide-react'

const starterPrompts = ['How does pricing work?', 'Can I try it first?', 'Show me the inbox']

export default function Page() {
  const [menu, setMenu] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi, I’m Nova. I can help you explore SupportAI or answer questions about your support workflow.' },
    { from: 'user', text: 'What can SupportAI do for my team?' },
    { from: 'bot', text: 'SupportAI answers repeat questions, routes tricky conversations, and gives your team the context to respond beautifully — 24/7.' },
  ])

  function sendMessage(event?: FormEvent) {
    event?.preventDefault()
    const value = input.trim()
    if (!value) return
    setMessages((current) => [...current, { from: 'user', text: value }, { from: 'bot', text: 'Great question. Nova would connect that answer to your knowledge base and keep a human in the loop when it matters.' }])
    setInput('')
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="#top" className="flex items-center gap-3 font-mono text-sm font-bold tracking-tight"><span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>supportai</a>
        <div className={`${menu ? 'flex' : 'hidden'} absolute left-6 right-6 top-20 z-10 flex-col gap-5 rounded-2xl border border-border bg-card p-5 shadow-xl md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          <a href="#product" className="text-sm text-muted-foreground hover:text-foreground">Product</a><a href="#how" className="text-sm text-muted-foreground hover:text-foreground">How it works</a><a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</a><a href="#demo" className="rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground">Book a demo</a>
        </div>
        <button onClick={() => setMenu(!menu)} className="rounded-lg p-2 md:hidden" aria-label="Toggle navigation">{menu ? <X className="size-5" /> : <Menu className="size-5" />}</button>
      </nav>

      <section id="top" className="mx-auto grid max-w-7xl items-center gap-16 px-6 pb-20 pt-12 lg:grid-cols-[1fr_0.9fr] lg:px-10 lg:pb-32 lg:pt-20">
        <div className="max-w-2xl"><p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground"><span className="size-2 rounded-full bg-accent" />AI support, with a human touch</p><h1 className="text-balance font-serif text-5xl leading-[0.98] tracking-[-0.04em] sm:text-7xl">Support that feels <em className="text-primary">personal.</em></h1><p className="mt-7 max-w-lg text-pretty text-lg leading-8 text-muted-foreground">SupportAI handles the everyday so your team can focus on the conversations that make customers stay.</p><div className="mt-9 flex flex-wrap items-center gap-4"><a href="#demo" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground">See SupportAI in action <ArrowRight className="size-4" /></a><a href="#how" className="text-sm font-semibold underline decoration-border underline-offset-4">How it works</a></div><div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground"><span className="flex items-center gap-2"><Check className="size-4 text-primary" />No credit card</span><span className="flex items-center gap-2"><Check className="size-4 text-primary" />Setup in minutes</span></div></div>
        <div id="demo" className="relative"><div className="absolute -right-8 -top-8 size-24 rounded-full bg-accent/30 blur-2xl" /><div className="relative rounded-[2rem] border border-border bg-card p-3 shadow-[0_24px_80px_-24px_hsl(var(--primary)/.3)]"><div className="rounded-[1.5rem] bg-secondary p-5"><div className="flex items-center justify-between border-b border-border pb-4"><div className="flex items-center gap-3"><div className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Headphones className="size-5" /></div><div><p className="text-sm font-semibold">SupportAI</p><p className="flex items-center gap-1 text-xs text-muted-foreground"><span className="size-1.5 rounded-full bg-accent" />Nova is online</p></div></div><CircleHelp className="size-5 text-muted-foreground" /></div><div className="flex min-h-80 flex-col gap-3 py-5">{messages.map((message, index) => <div key={index} className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.from === 'user' ? 'self-end rounded-br-sm bg-primary text-primary-foreground' : 'rounded-bl-sm bg-card text-card-foreground'}`}>{message.text}</div>)}</div><div className="flex flex-wrap gap-2 pb-3">{starterPrompts.map((prompt) => <button key={prompt} onClick={() => { setInput(prompt) }} className="rounded-full border border-border bg-card px-3 py-2 text-xs text-muted-foreground hover:text-foreground">{prompt}</button>)}</div><form onSubmit={sendMessage} className="flex items-center gap-2 rounded-xl border border-border bg-card p-2"><input aria-label="Ask Nova a question" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask Nova anything..." className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-muted-foreground" /><button aria-label="Send message" className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><Send className="size-4" /></button></form></div></div><p className="mt-4 text-center font-mono text-[11px] text-muted-foreground">Interactive demo · answers are illustrative</p></div>
      </section>

      <section id="product" className="border-y border-border bg-card"><div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-3 lg:px-10"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Built for better</p><h2 className="mt-3 font-serif text-3xl tracking-tight">Less inbox.<br />More impact.</h2></div>{[['01', 'Resolve instantly', 'Give customers clear answers from the moment they ask.'], ['02', 'Know the context', 'Every handoff arrives with the full story, not a blank screen.'], ['03', 'Improve continuously', 'See what people need and turn every question into insight.']].map(([number, title, body]) => <div key={number} className="border-t border-border pt-5"><span className="font-mono text-xs text-primary">{number}</span><h3 className="mt-8 text-lg font-semibold">{title}</h3><p className="mt-2 leading-7 text-muted-foreground">{body}</p></div>)}</div></section>

      <section id="how" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28"><div className="max-w-xl"><p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">A calmer way to support</p><h2 className="mt-4 text-balance font-serif text-4xl tracking-tight sm:text-5xl">Your best support teammate doesn&apos;t need a desk.</h2></div><div className="mt-12 grid gap-4 md:grid-cols-2"><div className="rounded-3xl bg-primary p-8 text-primary-foreground md:p-10"><Sparkles className="size-6" /><h3 className="mt-16 font-serif text-3xl">Answers in your voice.</h3><p className="mt-4 max-w-sm leading-7 opacity-80">Train Nova on your docs, tone, and product — then let it deliver helpful answers that sound like your team.</p></div><div className="rounded-3xl border border-border bg-secondary p-8 md:p-10"><div className="flex items-center justify-between"><span className="font-mono text-xs text-muted-foreground">LIVE INSIGHTS</span><span className="rounded-full bg-card px-3 py-1 text-xs">This week</span></div><p className="mt-16 font-serif text-6xl tracking-tight">38<span className="text-3xl">%</span></p><p className="mt-2 text-sm text-muted-foreground">fewer repeat questions for teams like yours</p><div className="mt-8 h-2 overflow-hidden rounded-full bg-card"><div className="h-full w-[72%] rounded-full bg-accent" /></div></div></div></section>

      <section id="pricing" className="bg-secondary px-6 py-20 text-center"><p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Start simply</p><h2 className="mx-auto mt-4 max-w-xl text-balance font-serif text-4xl tracking-tight">Ready to make support feel human again?</h2><a href="mailto:hello@supportai.example" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground">Talk to our team <ArrowRight className="size-4" /></a></section>
      <footer className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-10"><span className="font-mono font-bold text-foreground">supportai</span><span>Support, made more human.</span><span>© 2026 SupportAI</span></footer>
    </main>
  )
}

