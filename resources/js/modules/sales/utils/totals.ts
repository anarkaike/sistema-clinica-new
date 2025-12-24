import type { SaleItem } from '@modules/sale_items/domain/model'
import type { Transaction } from '@modules/transactions/domain/model'

export function computeItemsTotal(items: Array<Partial<SaleItem>>): number {
  return (items || []).reduce((acc, it: any) => {
    const total = it?.total_price ?? (Number(it?.quantity || 0) * Number(it?.unit_price || 0))
    return acc + Number(total || 0)
  }, 0)
}

export function computePaymentsTotal(transactions: Array<Partial<Transaction>>): number {
  return (transactions || []).reduce((acc, t: any) => acc + Number(t?.amount || 0), 0)
}

export function computeFinalAmount(itemsTotal: number, discountAmount: number): number {
  return Number(itemsTotal || 0) - Number(discountAmount || 0)
}

export function computeBalance(finalAmount: number, paymentsTotal: number): number {
  return Number(finalAmount || 0) - Number(paymentsTotal || 0)
}

