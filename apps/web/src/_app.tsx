import { CartProvider } from './state/cart';
import App from './App';

export default function RootApp() {
  return (
    <CartProvider>
      <App />
    </CartProvider>
  );
}

