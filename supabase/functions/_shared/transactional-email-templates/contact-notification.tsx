/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'
import { BrandHeader, BrandFooter, emailStyles } from '../email-brand/frame.tsx'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface ContactNotificationProps {
  name?: string
  email?: string
  message?: string
}

const ContactNotificationEmail = ({
  name = 'A website visitor',
  email = 'Not provided',
  message = '',
}: ContactNotificationProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New contact inquiry from {name} on The Silver Gap</Preview>
    <Body style={main}>
      <Container style={container}>
        <BrandHeader />
        <Heading style={heading}>New contact inquiry</Heading>
        <Text style={metaText}>
          <strong>Name:</strong> {name}
        </Text>
        <Text style={metaText}>
          <strong>Email:</strong> {email}
        </Text>
        <Hr style={divider} />
        <Section style={messageBox}>
          <Text style={messageLabel}>Message</Text>
          <Text style={messageText}>{message || '(No message provided)'}</Text>
        </Section>
        <Text style={footerNote}>
          Reply directly to this email to respond to {name}.
        </Text>
        <BrandFooter />
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: ContactNotificationEmail,
  subject: (data: Record<string, any>) =>
    data?.name
      ? `New contact inquiry from ${data.name}`
      : 'New contact inquiry — The Silver Gap',
  displayName: 'Contact form notification',
  to: 'info@thesilvergap.com',
  previewData: {
    name: 'Jane Doe',
    email: 'jane@example.com',
    message:
      'I would like to learn more about your ChatGPT Mastery workshop for my team.',
  },
} satisfies TemplateEntry

const main = {
  backgroundColor: '#ffffff',
  fontFamily: "'DM Sans', Arial, sans-serif",
  color: '#171d26',
}

const container = {
  margin: '0 auto',
  padding: '28px 24px',
  maxWidth: '580px',
}

const eyebrow = {
  fontSize: '12px',
  fontWeight: '700' as const,
  letterSpacing: '0.08em',
  color: '#f47825',
  margin: '0 0 8px',
}

const heading = {
  ...emailStyles.heading,
  fontSize: '24px',
  fontWeight: '700' as const,
  color: '#171d26',
  margin: '0 0 20px',
  lineHeight: '1.3',
}

const metaText = {
  fontSize: '18px',
  lineHeight: '1.5',
  color: '#171d26',
  margin: '0 0 6px',
}

const divider = {
  borderColor: '#e2e8f0',
  margin: '20px 0',
}

const messageBox = {
  backgroundColor: '#faf7f5',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  padding: '16px 18px',
}

const messageLabel = {
  fontSize: '12px',
  fontWeight: '700' as const,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.06em',
  color: '#64748b',
  margin: '0 0 8px',
}

const messageText = {
  fontSize: '18px',
  lineHeight: '1.6',
  color: '#171d26',
  margin: '0',
  whiteSpace: 'pre-wrap' as const,
}

const footerNote = {
  fontSize: '16px',
  color: '#64748b',
  margin: '20px 0 0',
}