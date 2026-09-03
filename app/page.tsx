import HomeClient from "../components/HomeClient.tsx";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <HomeClient />
      <footer className="mx-auto mt-auto w-full max-w-md px-4 pb-6 text-center text-xs text-gray-400">
        <p>Data: OpenStreetMap přispěvatelé (ODbL).</p>
      </footer>
    </main>
  );
}
