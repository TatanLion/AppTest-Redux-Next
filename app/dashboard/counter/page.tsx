import CartCounter from "@/shopping-cart/components/CartCounter";

export const metadata = {
  title: 'Shopping Cart Counter',
  description: "A page with a simple counter"
}

export default function CounterPage() {

  return (
    <div className="flex flex-col items-center justify-center w-full h-screen">
      <span>Productos del Carrito</span>
      <CartCounter value={20} />
    </div>
  )
}
