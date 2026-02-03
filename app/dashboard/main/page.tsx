import { SimpleWidget } from "@/components"

const MainPage = () => {
  return (
    <div className="text-black p-4">
      <h1 className="mt-2 text-3xl">Dashboard</h1>
      <span className="text-xl">Información general</span>
      <div className="flex flex-wrap p-2 items-center justify-center mt-4">
        <SimpleWidget />
      </div>
    </div>
  )
}

export default MainPage