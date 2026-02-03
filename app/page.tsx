import { redirect } from "next/navigation";

export default function HomePage() {

  return redirect("/dashboard/main");

  return (
    <h1>Hola Mundo</h1>
  );
}
