'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Ban, CheckCircle2, Coins, Loader2, XCircle } from 'lucide-react'
import { billingApi } from '@/lib/apiService'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { Wallet } from '@/types'

export type CheckoutStatus = 'success' | 'cancel' | 'failure'

interface CheckoutStatusCardProps {
  status: CheckoutStatus
}

const STATUS_CONFIG: Record<
  CheckoutStatus,
  {
    title: string
    description: string
    icon: typeof CheckCircle2
    iconClassName: string
    badgeClassName: string
    primaryLabel: string
    primaryHref: string
    secondaryLabel: string
    secondaryHref: string
  }
> = {
  success: {
    title: 'Payment Successful',
    description: 'Thank you for your purchase. Your credits are ready to use for mentoring sessions.',
    icon: CheckCircle2,
    iconClassName: 'text-emerald-600',
    badgeClassName: 'bg-emerald-500/10',
    primaryLabel: 'View Credit Wallet',
    primaryHref: '/owner/wallet',
    secondaryLabel: 'Browse Mentors',
    secondaryHref: '/mentors',
  },
  cancel: {
    title: 'Payment Cancelled',
    description: 'Your checkout session was cancelled. No charges were made to your account.',
    icon: Ban,
    iconClassName: 'text-amber-600',
    badgeClassName: 'bg-amber-500/10',
    primaryLabel: 'Return to Wallet',
    primaryHref: '/owner/wallet',
    secondaryLabel: 'Back to Dashboard',
    secondaryHref: '/owner/dashboard',
  },
  failure: {
    title: 'Payment Failed',
    description: 'We could not complete your credit purchase. Please check your payment details and try again.',
    icon: XCircle,
    iconClassName: 'text-destructive',
    badgeClassName: 'bg-destructive/10',
    primaryLabel: 'Try Again',
    primaryHref: '/owner/wallet',
    secondaryLabel: 'Back to Dashboard',
    secondaryHref: '/owner/dashboard',
  },
}

export function CheckoutStatusCard({ status }: CheckoutStatusCardProps) {
  const queryClient = useQueryClient()
  const config = STATUS_CONFIG[status]
  const Icon = config.icon

  useEffect(() => {
    void queryClient.invalidateQueries({ queryKey: ['wallet'] })
  }, [queryClient])

  const { data: wallet, isLoading } = useQuery({
    queryKey: ['wallet'],
    queryFn: async () => {
      const res = await billingApi.getWallet()
      return res.data.data as Wallet
    },
    enabled: status === 'success',
  })

  return (
    <div className="max-w-lg mx-auto py-12 px-4">
      <Card className="text-center">
        <CardHeader className="space-y-4 pb-4">
          <div
            className={cn(
              'mx-auto flex h-16 w-16 items-center justify-center rounded-full',
              config.badgeClassName
            )}
          >
            <Icon className={cn('h-9 w-9', config.iconClassName)} />
          </div>
          <CardTitle className="text-2xl">{config.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">{config.description}</p>

          {status === 'success' && (
            <div className="rounded-lg border bg-muted/30 p-4">
              {isLoading ? (
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Refreshing your credit balance...
                </div>
              ) : wallet ? (
                <div className="flex items-center justify-center gap-2 text-lg font-semibold">
                  <Coins className="h-5 w-5 text-primary" />
                  <span>Current Balance: {wallet.balance} credits</span>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Your balance will update in your wallet momentarily.
                </p>
              )}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link href={config.primaryHref} className={cn(buttonVariants(), 'w-full sm:w-auto')}>
            {config.primaryLabel}
          </Link>
          <Link
            href={config.secondaryHref}
            className={cn(buttonVariants({ variant: 'outline' }), 'w-full sm:w-auto')}
          >
            {config.secondaryLabel}
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
