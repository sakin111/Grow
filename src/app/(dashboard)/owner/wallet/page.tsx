'use client'

import { Suspense, useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useSearchParams } from 'next/navigation'
import { Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { billingApi } from '@/lib/apiService'
import { WalletBalance } from '@/components/billing/WalletBalance'
import { CreditPackageCard } from '@/components/billing/CreditPackageCard'
import { PurchaseHistory } from '@/components/billing/PurchaseHistory'
import { EmptyState } from '@/components/shared/EmptyState'
import type { Wallet } from '@/types'

function WalletContent() {
  const queryClient = useQueryClient()
  const searchParams = useSearchParams()

  // Refresh wallet data after returning from Stripe Checkout
  useEffect(() => {
    const checkoutStatus = searchParams.get('checkout')
    if (checkoutStatus === 'success' || checkoutStatus === 'cancel') {
      void queryClient.invalidateQueries({ queryKey: ['wallet'] })
    }
  }, [searchParams, queryClient])

  const {
    data: wallet,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['wallet'],
    queryFn: async () => {
      const res = await billingApi.getWallet()
      return res.data.data as Wallet
    },
  })

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (isError || !wallet) {
    return (
      <div className="max-w-4xl mx-auto py-8 px-4">
        <EmptyState
          title="Could not load wallet"
          description="Something went wrong while loading your credit balance. Please try again."
          action={{ label: 'Retry', onClick: () => void refetch() }}
        />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <Link
          href="/owner/dashboard"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Credit Wallet</h1>
        <p className="text-muted-foreground mt-1">
          Purchase credits to book mentoring sessions.
        </p>
      </div>

      {/* Balance */}
      <WalletBalance balance={wallet.balance} />

      {/* Credit Packages */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Buy Credits</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <CreditPackageCard credits="100" price="$10.00" />
          <CreditPackageCard credits="500" price="$40.00" highlight />
        </div>
      </section>

      {/* Purchase History */}
      <PurchaseHistory purchases={wallet.purchases} />
    </div>
  )
}

export default function WalletPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      }
    >
      <WalletContent />
    </Suspense>
  )
}
