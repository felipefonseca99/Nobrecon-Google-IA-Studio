import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-white">
      <h2 className="text-4xl font-bold mb-4">404 - Página não encontrada</h2>
      <p className="text-gray-600 mb-8">Desculpe, não conseguimos encontrar a página que você está procurando.</p>
      <Link 
        href="/"
        className="bg-primary text-black px-8 py-3 rounded-full font-bold hover:brightness-110 transition-all"
      >
        Voltar para a Home
      </Link>
    </div>
  );
}
