import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { createClient } from 'npm:@supabase/supabase-js@2'
import { starterKitSignupSchema } from './validation.ts'
import { sendTemplateEmail } from '../_shared/transactional-email-templates/send-email.ts'
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  if (Number(req.headers.get('content-length') ?? 0) > 4096) return json({ error: 'Request too large' }, 413)
  let input: unknown
  try { input = await req.json() } catch { return json({ error: 'Invalid request' }, 400) }
  const parsed = starterKitSignupSchema.safeParse(input)
  if (!parsed.success) return json({ error: 'Please enter a name and valid email address.' }, 400)
  const { name, email, submissionId, website } = parsed.data
  if (website) return json({ ok: true, emailSent: false })
  const url = Deno.env.get('SUPABASE_URL')
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!url || !key) return json({ error: 'Signup is temporarily unavailable.' }, 503)
  const db = createClient(url, key)
  const { data: existing, error: lookupError } = await db.from('leads').select('email, name').eq('id', submissionId).maybeSingle()
  if (lookupError) return json({ error: 'We could not save your signup. Please try again.' }, 503)
  if (existing && (existing.email !== email || existing.name !== name)) return json({ error: 'Please refresh the page and try again.' }, 409)
  if (!existing) {
    const { error } = await db.from('leads').insert({ id: submissionId, name, email, source: 'ai_starter_kit' })
    if (error) return json({ error: 'We could not save your signup. Please try again.' }, 503)
  }
  try {
    const result = await sendTemplateEmail('starter-kit-receipt', email, { templateData: { name }, replyTo: 'info@thesilvergap.com', idempotencyKey: `starter-kit-receipt-${submissionId}` })
    return json({ ok: true, emailSent: result.sent })
  } catch (error) {
    console.error('starter-kit receipt failed:', error instanceof Error ? error.name : 'Email error')
    return json({ ok: true, emailSent: false })
  }
})
