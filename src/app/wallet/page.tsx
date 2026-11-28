import { redirect } from 'next/navigation'

interface WalletRedirectPageProps {
  searchParams: Promise<{
    purchase?: string
    checkout?: string
    status?: string
  }>
}

/**
 * Handles Stripe checkout redirects targeting `/wallet?purchase=...` and
 * forwards them to the corresponding `/owner/wallet` route.
 */
export default async function WalletRedirectPage({
  searchParams,
}: WalletRedirectPageProps) {
  const params = await searchParams
  const outcome = (
    params.purchase ||
    params.checkout ||
    params.status ||
    ''
  ).toLowerCase()

  if (outcome === 'success') {
    redirect('/owner/wallet/success')
  }
  if (outcome === 'cancel' || outcome === 'cancelled' || outcome === 'canceled') {
    redirect('/owner/wallet/cancel')
  }
  if (outcome === 'failure' || outcome === 'failed' || outcome === 'error') {
    redirect('/owner/wallet/failure')
  }

  redirect('/owner/wallet')
}
