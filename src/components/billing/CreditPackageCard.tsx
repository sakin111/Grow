'use client'

import { useState } from 'react'
import { isAxiosError } from 'axios'
import { Loader2, Coins } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { billingApi } from '@/lib/apiService'
import type { CreditPackage } from '@/types'

interface CreditPackageCardProps {
  credits: CreditPackage
  price: string
  highlight?: boolean
}

export function CreditPackageCard({ credits, price, highlight = false }: CreditPackageCardProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handlePurchase = async () => {
    setIsLoading(true)
    try {
      const res = await billingApi.createCheckout(credits)
      const checkoutUrl = res.data?.data?.url || res.data?.url
      if (typeof checkoutUrl === 'string' && checkoutUrl) {
        window.location.href = checkoutUrl
      } else {
        toast.error('Could not get checkout URL. Please try again.')
      }
    } catch (error: unknown) {
      const message = isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined
      toast.error(message || 'Failed to start checkout')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className={highlight ? 'border-primary shadow-md' : ''}>
      <CardHeader className="pb-3 text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <Coins className="h-6 w-6 text-primary" />
          {credits} Credits
        </CardTitle>
        {highlight && (
          <span className="mx-auto mt-1 w-fit rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
            Best Value
          </span>
        )}
      </CardHeader>
      <CardContent className="space-y-4 text-center">
        <p className="text-3xl font-bold">{price}</p>
        <p className="text-sm text-muted-foreground">
          Use credits to book mentoring sessions
        </p>
        <Button
          className="w-full"
          onClick={handlePurchase}
          disabled={isLoading}
        >
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Buy {credits} Credits
        </Button>
      </CardContent>
    </Card>
  )
}
