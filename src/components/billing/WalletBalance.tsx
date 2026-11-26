'use client'

import { Wallet } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface WalletBalanceProps {
  balance: number
}

export function WalletBalance({ balance }: WalletBalanceProps) {
  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-background">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Wallet className="h-4 w-4" />
          Credit Balance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold tracking-tight">{balance}</div>
        <p className="mt-1 text-sm text-muted-foreground">credits available</p>
      </CardContent>
    </Card>
  )
}
