'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-white">
      <h2 className="text-4xl font-bold mb-4">Algo deu errado!</h2>
      <p className="text-gray-600 mb-8">Pedimos desculpas pelo transtorno. Nossa equipe já foi notificada.</p>
      <button
        onClick={() => reset()}
        className="bg-primary text-black px-8 py-3 rounded-full font-bold hover:brightness-110 transition-all"
      >
        Tentar novamente
      </button>
    </div>
  );
}
