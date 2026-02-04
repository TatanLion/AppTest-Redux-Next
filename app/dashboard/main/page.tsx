import { WidgetsGrid } from '@/components/dashboard/WidgetsGrid';

export const metadata = {
  title: "Dashboard - Main",
  description: "Dashboard main page",
}

const MainPage = () => {
  return (
    <div className="text-black p-4">
      <h1 className="mt-2 text-3xl">Dashboard</h1>
      <span className="text-xl">Información general</span>
      <WidgetsGrid />
    </div>
  )
}

export default MainPage