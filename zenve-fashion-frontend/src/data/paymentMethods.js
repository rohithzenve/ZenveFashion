import { Banknote, CreditCard, Smartphone } from 'lucide-react'

export const paymentMethods = [
  {
    value: 'upi',
    label: 'UPI',
    description: 'Pay using any UPI app',
    icon: Smartphone,
  },
  {
    value: 'card',
    label: 'Credit or debit card',
    description: 'Visa, Mastercard and RuPay',
    icon: CreditCard,
  },
  {
    value: 'cod',
    label: 'Cash on delivery',
    description: 'Pay in cash when your order arrives',
    icon: Banknote,
  },
]