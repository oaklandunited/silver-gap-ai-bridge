import * as React from 'npm:react@18.3.1'
import { Html, Head, Body, Container, Preview, Heading, Text, Button, Link } from 'npm:@react-email/components@0.0.22'
import { BrandHeader, BrandFooter, emailStyles } from '../email-brand/frame.tsx'
import type { TemplateEntry } from './registry.ts'
const GUIDE_URL = `${Deno.env.get('SUPABASE_URL')}/storage/v1/object/public/public-assets/AI_Starter_Kit_The_Silver_Gap.pdf`
const StarterKitReceipt = ({ name = 'there' }: { name?: string }) => <Html lang="en" dir="ltr">
  <Head /><Preview>Your free AI Starter Kit is ready — keep this download link.</Preview>
  <Body style={emailStyles.main}><Container style={emailStyles.container}>
    <BrandHeader /><Heading style={emailStyles.heading}>Your AI Starter Kit is ready</Heading>
    <Text style={emailStyles.text}>Hi {name}, thanks for requesting your free guide. This email confirms your signup and gives you a link you can return to anytime. No payment was taken.</Text>
    <Button href={GUIDE_URL} style={emailStyles.button}>Download your AI Starter Kit</Button>
    <Text style={{ ...emailStyles.text, marginTop: '24px' }}>Inside your 12-page guide: 10 practical workflows, privacy do’s and don’ts, the Context + Task + Format formula, copy-ready prompts, a review checklist, and a seven-day practice plan.</Text>
    <Text style={emailStyles.text}>Start with one small task and fictional information. Your experience and judgment remain the most important part.</Text>
    <Text style={emailStyles.footer}>If the button does not work, <Link href={GUIDE_URL}>open the guide here</Link>. Questions about your download? Reply to this email.</Text>
    <BrandFooter />
  </Container></Body>
</Html>
export const template = { component: StarterKitReceipt, subject: 'Your AI Starter Kit — The Silver Gap', displayName: 'AI Starter Kit signup confirmation', previewData: { name: 'Gregg' } } satisfies TemplateEntry
