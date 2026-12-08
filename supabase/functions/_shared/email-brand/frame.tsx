import * as React from 'npm:react@18.3.1'
import { Section, Text, Link, Hr } from 'npm:@react-email/components@0.0.22'

export const emailStyles = {
  main: { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: '#1d2530' },
  container: { margin: '0 auto', padding: '32px 24px', maxWidth: '580px' },
  heading: { fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '28px', lineHeight: '1.3', color: '#1d2530', margin: '24px 0 20px' },
  text: { fontSize: '18px', lineHeight: '1.6', color: '#364454', margin: '0 0 20px' },
  button: { backgroundColor: '#344354', color: '#ffffff', borderBottom: '4px solid #ff5000', fontSize: '18px', fontWeight: '700' as const, borderRadius: '4px', padding: '16px 24px', textDecoration: 'none' },
  footer: { fontSize: '16px', lineHeight: '1.6', color: '#526170', margin: '24px 0 0' },
}

export const BrandHeader = () => <Section style={{ borderBottom: '3px solid #ff5000', paddingBottom: '20px' }}>
  <Text style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '30px', fontWeight: '700', color: '#1d2530', margin: '0 0 8px', letterSpacing: '-0.03em' }}>The Silver <span style={{ color: '#ff5000' }}>Gap</span></Text>
  <Text style={{ fontSize: '16px', color: '#526170', margin: '0', lineHeight: '1.5' }}>Practical AI. Your experience, amplified.</Text>
</Section>

export const BrandFooter = () => <Section>
  <Hr style={{ borderColor: '#dce1e6', margin: '28px 0 20px' }} />
  <Text style={{ ...emailStyles.footer, margin: '0' }}>The Silver Gap · Privacy-first AI training<br />
    <Link href="https://thesilvergap.com" style={{ color: '#344354' }}>thesilvergap.com</Link><br />
    <Link href="mailto:info@thesilvergap.com" style={{ color: '#344354' }}>info@thesilvergap.com</Link><br />
    <Link href="tel:+15619165554" style={{ color: '#344354' }}>(561) 916-5554</Link>
  </Text>
</Section>
