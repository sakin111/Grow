'use client'

import { format } from 'date-fns'
import { Receipt } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { CreditPurchase } from '@/types'

interface PurchaseHistoryProps {
  purchases: CreditPurchase[]
}

function formatCurrency(cents: number, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(cents / 100)
}

export function PurchaseHistory({ purchases }: PurchaseHistoryProps) {
  if (purchases.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Purchase History</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-4">
            No purchases yet. Buy credits to book mentor sessions.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Receipt className="h-5 w-5 text-muted-foreground" />
          Purchase History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Credits</th>
                <th className="pb-3 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {purchases.map((purchase, index) => (
                <tr key={purchase.id ?? index} className="text-sm">
                  <td className="py-3">
                    {format(new Date(purchase.createdAt), 'MMM d, yyyy · h:mm a')}
                  </td>
                  <td className="py-3 font-medium">
                    +{purchase.creditAmount} credits
                  </td>
                  <td className="py-3 text-right text-muted-foreground">
                    {formatCurrency(purchase.grossAmountCents, purchase.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
