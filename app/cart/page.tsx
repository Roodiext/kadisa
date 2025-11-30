'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import CartModal from '@/components/cart/CartModal';
import Footer from '@/components/layout/Footer';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface CartItemType {
  id: string | number;
  name: string;
  price: number;
  discount?: number;
  quantity: number;
  image?: string;
}

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useLocalStorage('kantin-cart', []) as [CartItemType[], (value: CartItemType[]) => void];
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleUpdateQuantity = (id: string | number, quantity: number) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const handleCheckout = () => {
    router.push('/checkout');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={cartCount} onCartClick={() => router.push('/')} />
      <main className="flex-1">
        <CartModal
          cart={cart}
          onClose={() => router.back()}
          onCheckout={handleCheckout}
          onUpdateQuantity={handleUpdateQuantity}
        />
      </main>
      <Footer />
    </div>
  );
}