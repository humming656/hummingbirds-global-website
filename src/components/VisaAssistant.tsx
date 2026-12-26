import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Check, Copy, MessageCircle, RotateCcw, Send, X } from 'lucide-react'
import { CONTACT_EMAIL, createGmailLink } from '../lib/contact'

type Message = {
  id: number
  from: 'assistant' | 'user'
  text: string
  options?: string[]
}

type AssessmentStep = 'idle' | 'service' | 'destination' | 'timeline' | 'name' | 'email' | 'complete'

type Assessment = {
  service: string
  destination: string
  timeline: string
  name: string
  email: string
}

const emptyAssessment: Assessment = { service: '', destination: '', timeline: '', name: '', email: '' }
const baseOptions = ['Visit visa', 'Student visa', 'Work visa', 'Online process', 'Start pre-assessment']
const serviceOptions = ['Visit visa', 'Student visa', 'Work visa', 'Online file review']
const timelineOptions = ['As soon as possible', 'Within 1–3 months', 'Within 3–6 months', 'Just exploring']

const welcomeMessage: Message = {
  id: 0,
  from: 'assistant',
  text: 'Hello — I’m Hummingbirds’ automated visa assistant. I can explain our services and help prepare a case summary. I do not make final eligibility or visa decisions.',
  options: baseOptions,
}

function makeSummary(data: Assessment) {
  return [
    'HUMMINGBIRDS GLOBAL SERVICES — ONLINE PRE-ASSESSMENT',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Service: ${data.service}`,
    `Destination country: ${data.destination}`,
    `Preferred timeline: ${data.timeline}`,
  ].join('\n')
}

function generalAnswer(question: string): Pick<Message, 'text' | 'options'> {
  const text = question.toLowerCase()
  if (text.includes('guarantee') || text.includes('eligib') || text.includes('approval')) {
    return {
      text: 'No genuine consultancy can guarantee a visa decision. Eligibility and approval depend on your complete circumstances and the relevant authority. A proper case review comes before any case-specific advice.',
      options: ['Start pre-assessment', 'Document basics', 'Online process'],
    }
  }
  if (text.includes('visit') || text.includes('tourist') || text.includes('family visit')) {
    return {
      text: 'For a visit visa, the file should clearly show your purpose of travel, funding, ties and travel plan. Typical supporting documents include a passport, photographs, financial evidence, employment or business evidence, itinerary and accommodation details. Requirements vary by destination.',
      options: ['Start pre-assessment', 'Document basics', 'Online process'],
    }
  }
  if (text.includes('student') || text.includes('study') || text.includes('university')) {
    return {
      text: 'For a student visa, your admission documents, academic history, financial evidence and study plan need to tell one consistent story. Exact requirements depend on the destination and institution.',
      options: ['Start pre-assessment', 'Document basics', 'Online process'],
    }
  }
  if (text.includes('work') || text.includes('job') || text.includes('employment')) {
    return {
      text: 'For a work visa, the employment or sponsor documents must align with your own qualifications, experience and application evidence. The exact route and checklist depend on the destination and sponsor.',
      options: ['Start pre-assessment', 'Document basics', 'Online process'],
    }
  }
  if (text.includes('document') || text.includes('paperwork') || text.includes('checklist')) {
    return {
      text: 'A genuine checklist is case-specific. Start with your passport, purpose of travel, financial evidence and personal or employment documents. Do not paste passports, bank statements or other sensitive documents into this chat.',
      options: ['Start pre-assessment', 'Visit visa', 'Student visa', 'Work visa'],
    }
  }
  if (text.includes('office') || text.includes('online') || text.includes('remote') || text.includes('process')) {
    return {
      text: 'Hummingbirds is online by design. You share your goal, receive an honest initial view, prepare the file remotely and review the outstanding points before submission. No physical office visit is needed.',
      options: ['Start pre-assessment', 'Document basics', 'Visit visa'],
    }
  }
  if (text.includes('fee') || text.includes('cost') || text.includes('price') || text.includes('charge')) {
    return {
      text: 'Consultancy fees depend on the service and file complexity. The fee should be confirmed before work begins. Fee details are not listed in this website draft yet.',
      options: ['Start pre-assessment', 'Online process'],
    }
  }
  if (text.includes('time') || text.includes('long') || text.includes('duration') || text.includes('processing')) {
    return {
      text: 'Processing times vary by destination, visa category and the authority handling the application. No fixed outcome date can be guaranteed. Your planned timeline is included in the pre-assessment.',
      options: ['Start pre-assessment', 'Document basics'],
    }
  }
  if (text.includes('refus') || text.includes('reject')) {
    return {
      text: 'Share the previous refusal reasons honestly during your case review. The prior decision, current circumstances and any changes in evidence need to be considered before preparing a new file.',
      options: ['Start pre-assessment', 'Online process'],
    }
  }
  if (text.includes('contact') || text.includes('email') || text.includes('consultant') || text.includes('human')) {
    return {
      text: `You can contact Hummingbirds at ${CONTACT_EMAIL}. The pre-assessment prepares a Gmail draft addressed to this mailbox.`,
      options: ['Start pre-assessment', 'Online process'],
    }
  }
  if (text.includes('privacy') || text.includes('secure') || text.includes('data') || text.includes('safe')) {
    return {
      text: 'This chat currently runs in your browser and does not transmit messages to a server. Do not enter passport numbers, bank statements, passwords or other sensitive documents here.',
      options: ['Start pre-assessment', 'Online process'],
    }
  }
  if (text.includes('thank')) {
    return { text: 'You’re welcome. You can ask another general question or prepare an online pre-assessment.', options: baseOptions }
  }
  if (text === 'hi' || text === 'hello' || text.includes('salam')) {
    return { text: 'Hello. Which visa or process would you like to understand?', options: baseOptions }
  }
  return {
    text: 'I can help with general questions about visit, student and work visas, document preparation and the online process. For case-specific guidance, start a pre-assessment.',
    options: baseOptions,
  }
}

export default function VisaAssistant() {
  const [messages, setMessages] = useState<Message[]>([welcomeMessage])
  const [step, setStep] = useState<AssessmentStep>('idle')
  const [assessment, setAssessment] = useState<Assessment>(emptyAssessment)
  const [input, setInput] = useState('')
  const [copied, setCopied] = useState(false)
  const nextId = useRef(1)
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages])

  const addMessage = (from: Message['from'], text: string, options?: string[]) => {
    setMessages((current) => [...current, { id: nextId.current++, from, text, options }])
  }

  const startAssessment = () => {
    setStep('service')
    addMessage('assistant', 'Which service do you need?', serviceOptions)
  }

  const resetChat = () => {
    setMessages([{ ...welcomeMessage, id: nextId.current++ }])
    setAssessment(emptyAssessment)
    setStep('idle')
    setInput('')
    setCopied(false)
  }

  const copySummary = async () => {
    const summary = makeSummary(assessment)
    let success = false
    try {
      await navigator.clipboard.writeText(summary)
      success = true
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = summary
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      success = document.execCommand('copy')
      textarea.remove()
    }
    if (success) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }

  const handleText = (rawText: string) => {
    const value = rawText.trim()
    if (!value) return
    if (value === 'Copy case summary') {
      void copySummary()
      return
    }

    addMessage('user', value)

    if (value === 'Ask another question') {
      setStep('idle')
      addMessage('assistant', 'Sure — what would you like to ask?', baseOptions)
      return
    }
    if (value === 'Start pre-assessment') {
      startAssessment()
      return
    }

    if (step === 'service') {
      const validService = serviceOptions.find((option) => option === value)
      if (!validService) {
        addMessage('assistant', 'Please choose the option that best matches your case.', serviceOptions)
        return
      }
      setAssessment((current) => ({ ...current, service: validService }))
      setStep('destination')
      addMessage('assistant', 'Which destination country are you planning for?')
      return
    }
    if (step === 'destination') {
      if (value.length < 2) {
        addMessage('assistant', 'Please enter a destination country.')
        return
      }
      setAssessment((current) => ({ ...current, destination: value }))
      setStep('timeline')
      addMessage('assistant', 'When do you plan to apply or travel?', timelineOptions)
      return
    }
    if (step === 'timeline') {
      const validTimeline = timelineOptions.find((option) => option === value)
      if (!validTimeline) {
        addMessage('assistant', 'Please choose the closest timeline.', timelineOptions)
        return
      }
      setAssessment((current) => ({ ...current, timeline: validTimeline }))
      setStep('name')
      addMessage('assistant', 'What is your full name?')
      return
    }
    if (step === 'name') {
      if (value.length < 2) {
        addMessage('assistant', 'Please enter your name so it can be included in the case summary.')
        return
      }
      setAssessment((current) => ({ ...current, name: value }))
      setStep('email')
      addMessage('assistant', 'What email address should appear in your case summary?')
      return
    }
    if (step === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        addMessage('assistant', 'Please enter a valid email address, such as name@example.com.')
        return
      }
      const completed = { ...assessment, email: value }
      setAssessment(completed)
      setStep('complete')
      const summary = makeSummary(completed)
      addMessage(
        'assistant',
        `Your pre-assessment is ready:\n\n${summary}\n\nUse the Gmail button to open a pre-addressed draft to ${CONTACT_EMAIL}. Review it and press Send, or copy it for your records.`,
        ['Send with Gmail', 'Copy case summary', 'Ask another question'],
      )
      return
    }

    if (value === 'Online file review') {
      addMessage(
        'assistant',
        'An online file review looks at your current documents, gaps and inconsistencies before you apply. It is useful if you already have a file or are unsure where to begin.',
        ['Start pre-assessment', 'Document basics', 'Online process'],
      )
      return
    }
    const answer = generalAnswer(value)
    addMessage('assistant', answer.text, answer.options)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!input.trim()) return
    handleText(input)
    setInput('')
  }

  const placeholder = step === 'destination'
    ? 'Enter destination country'
    : step === 'name'
      ? 'Enter your full name'
      : step === 'email'
        ? 'Enter your email address'
        : 'Ask a visa question…'

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="assistant-launcher" type="button" aria-label="Open instant visa assistant">
          <MessageCircle size={22} aria-hidden="true" />
          <span>Instant visa answers</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="assistant-overlay" />
        <Dialog.Content className="assistant-panel">
          <div className="assistant-header">
            <img src="/brand/hummingbirds-shield.png" alt="" />
            <div className="assistant-heading">
              <Dialog.Title>Visa assistant</Dialog.Title>
              <Dialog.Description>Automated · General guidance</Dialog.Description>
            </div>
            <button className="assistant-icon-button" type="button" onClick={resetChat} aria-label="Reset chat">
              <RotateCcw size={18} />
            </button>
            <Dialog.Close asChild>
              <button className="assistant-icon-button" type="button" aria-label="Close visa assistant">
                <X size={20} />
              </button>
            </Dialog.Close>
          </div>

          <div className="assistant-messages" role="log" aria-live="polite" ref={logRef}>
            {messages.map((message, index) => (
              <div className={`assistant-message ${message.from}`} key={message.id}>
                <div className="assistant-bubble">{message.text}</div>
                {message.from === 'assistant' && index === messages.length - 1 && message.options && (
                  <div className="assistant-options">
                    {message.options.map((option) => option === 'Send with Gmail' ? (
                      <a
                        key={option}
                        href={createGmailLink(`Online visa pre-assessment — ${assessment.name}`, makeSummary(assessment))}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {option}
                      </a>
                    ) : (
                      <button type="button" key={option} onClick={() => handleText(option)}>
                        {option === 'Copy case summary' && <Copy size={15} aria-hidden="true" />}
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="assistant-footer">
            <form onSubmit={handleSubmit}>
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={placeholder}
                aria-label="Message the visa assistant"
                autoComplete="off"
                maxLength={400}
              />
              <button type="submit" aria-label="Send message" disabled={!input.trim()}>
                <Send size={19} />
              </button>
            </form>
            <p className={copied ? 'assistant-privacy copied' : 'assistant-privacy'} role="status">
              {copied ? <><Check size={13} /> Case summary copied</> : 'No sensitive documents · Browser-only chat'}
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
