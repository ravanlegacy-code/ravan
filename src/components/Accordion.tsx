'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Accordion({
  items,
}: {
  items: { title: string; content: string }[]
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-raven-border">
      {items.map((item, index) => (
        <div key={index}>
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between py-4 text-sm font-medium text-raven-text hover:text-raven-gold transition-colors duration-300"
          >
            {item.title}
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${
                openIndex === index ? 'rotate-180' : ''
              }`}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              openIndex === index ? 'max-h-96 pb-4' : 'max-h-0'
            }`}
          >
            <p className="text-sm text-raven-text-muted leading-relaxed">
              {item.content}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
