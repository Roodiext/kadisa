'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import CheckoutModal from '@/components/checkout/CheckoutModal';
import SuccessModal from '@/components/checkout/SuccessModal';
import Footer from '@/components/layout/Footer';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useState } from 'react';

interface CartItemType {
  id: string | number;
  name: string;
  price: number;
  discount?: number;
  quantity: number;
  image?: string;
}

interface OrderType {
  code: string;
  createdAt: string;
  items: CartItemType[];
  total: number;
  paymentMethod: string;
  pickupTime: string;
}

type ConfirmPayload = { paymentMethod: string; pickupTime: string; total: number };

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useLocalStorage('kantin-cart', []) as [CartItemType[], (value: CartItemType[]) => void];
  const [orders, setOrders] = useLocalStorage('kantin-orders', []) as [OrderType[], (value: OrderType[]) => void];
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderCode, setOrderCode] = useState('');
  
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleConfirmOrder = (payload: ConfirmPayload) => {
    const code = 'K' + Math.random().toString(36).substr(2, 6).toUpperCase();
    
    const order: OrderType = {
      code,
      createdAt: new Date().toLocaleString('id-ID'),
      items: cart,
      total: payload.total,
      paymentMethod: payload.paymentMethod,
      pickupTime: payload.pickupTime,
    };

    setOrders([...orders, order]);
    setCart([]);
    setOrderCode(code);
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={cartCount} onCartClick={() => router.push('/')} />
      <main className="flex-1">
        {!showSuccess ? (
          <CheckoutModal
            cart={cart}
            onClose={() => router.back()}
            onConfirm={handleConfirmOrder}
          />
        ) : (
          <SuccessModal
            orderCode={orderCode}
            onClose={() => router.push('/orders')}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}