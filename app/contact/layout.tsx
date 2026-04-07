import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | Jeans Planet JP',
  description: 'Get in touch with Jeans Planet JP for inquiries about our denim collection.',
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
