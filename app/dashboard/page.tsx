import { SectionCards } from '@/components/section-cards'


export default function page() {
  return (
    <main className="">
      <div className='py-8 px-8'>
        <h1 className="text-2xl font-bold text-gray-900">Boa tarde, Otavia 👋</h1>
      <p className="text-gray-500 mt-1">Você está interessado no papel de Gerente de programas </p>
      </div>

      <section>
        <SectionCards/>
      </section>

      {/* O seu conteúdo aqui */}
    </main>
  )
}
