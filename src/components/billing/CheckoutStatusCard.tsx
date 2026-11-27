'use client'

import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import Link from 'next/link'
import { CheckCircle2, AlertCircle, XCircle, ArrowLeft } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export type CheckoutStatus = 'success' | 'cancel' | 'failure'

interface CheckoutStatusCardProps {
  status: CheckoutStatus
}

const STATUS_CONFIG: Record<
  CheckoutStatus,
  {
    icon: typeof CheckCircle2
    iconClassName: string
    badgeClassName: string
    title: string
    description: string
    primaryLabel: string
    secondaryLabel: string
    secondaryHref: string
  }
> = {
  success: {
    icon: CheckCircle2,
    iconClassName: 'text-emerald-600 dark:text-emerald-400',
    badgeClassName: 'bg-emerald-500/10',
    title: 'Payment Successful',
    description:
      'Your credits have been added to your wallet. You can now use them to book mentoring sessions.',
    primaryLabel: 'Back to Wallet',
    secondaryLabel: 'Browse Mentors',
    secondaryHref: '/mentors',
  },
  cancel: {
    icon: AlertCircle,
    iconClassName: 'text-amber-600 dark:text-amber-400',
    badgeClassName: 'bg-amber-500/10',
    title: 'Checkout Cancelled',
    description:
      'Your payment was cancelled and no charges were made. You can return to your wallet to try again anytime.',
    primaryLabel: 'Return to Wallet',
    secondaryLabel: 'Back to Dashboard',
    secondaryHref: '/owner/dashboard',
  },
  failure: {
    icon: XCircle,
    iconClassName: 'text-destructive',
    badgeClassName: 'bg-destructive/10',
    title: 'Payment Failed',
    description:
      'We could not complete your payment. Please check your payment method or try purchasing again.',
    primaryLabel: 'Try Again',
    secondaryLabel: 'Back to Dashboard',
    secondaryHref: '/owner/dashboard',
  },
}

/**
 * Displays the result of a Stripe credit checkout flow (success, cancel, or failure).
 */
export function CheckoutStatusCard({ status }: CheckoutStatusCardProps) {
  const queryClient = useQueryClient()
  const config = STATUS_CONFIG[status]
  const Icon = config.icon

  useEffect(() => {
    if (status === 'success') {
      void queryClient.invalidateQueries({ queryKey: ['wallet'] })
    }
  }, [status, queryClient])

  return (
    <div className="mx-auto max-w-lg py-12 px-4">
      <Card className="text-center">
        <CardHeader className="items-center space-y-3 pb-2">
          <div
            className={cn(
              'mx-auto flex h-14 w-14 items-center justify-center rounded-full',
              config.badgeClassName
            )}
          >
            <Icon className={cn('h-7 w-7', config.iconClassName)} />
          </div>
          <CardTitle className="text-2xl font-bold">{config.title}</CardTitle>
          <CardDescription className="text-sm">{config.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-center">
          <Link href="/owner/wallet" className={buttonVariants({ variant: 'default' })}>
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            {config.primaryLabel}
          </Link>
          <Link
            href={config.secondaryHref}
            className={buttonVariants({ variant: 'outline' })}
          >
            {config.secondaryLabel}
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
