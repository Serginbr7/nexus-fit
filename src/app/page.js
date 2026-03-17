import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-zinc-950/80 to-zinc-950" />
          {/* Background decoration */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 px-6 text-center max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-orange-500 uppercase bg-orange-500/10 border border-orange-500/20 rounded-full">
            A melhor academia de Franca
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-tight">
            TREINE COM <br />
            <span className="text-orange-500">INTENSIDADE</span>
          </h1>
          <p className="mt-8 text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Ambiente climatizado, máquinas de última geração e os melhores profissionais para você alcançar sua melhor versão.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#planos" className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg shadow-orange-500/20">
              Ver Planos
            </Link>
            <Link href="#aulas" className="w-full sm:w-auto px-8 py-4 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl border border-zinc-800 transition-all">
              Conhecer Aulas
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Diferenciais (Features) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="p-8 bg-zinc-900/30 border border-zinc-800/50 rounded-3xl">
            <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Alta Performance</h3>
            <p className="text-zinc-500 leading-relaxed">Equipamentos importados e tecnologia de ponta para otimizar cada repetição do seu treino.</p>
          </div>
          <div className="p-8 bg-zinc-900/30 border border-zinc-800/50 rounded-3xl">
            <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Horário Flexível</h3>
            <p className="text-zinc-500 leading-relaxed">Aberta das 05h às 23h para que você nunca perca um treino, não importa quão corrida seja sua rotina.</p>
          </div>
          <div className="p-8 bg-zinc-900/30 border border-zinc-800/50 rounded-3xl">
            <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Comunidade</h3>
            <p className="text-zinc-500 leading-relaxed">Um ambiente motivador onde todos buscam o mesmo objetivo: superação constante.</p>
          </div>
        </div>
      </section>

      {/* 3. Seção de Planos */}
      <section id="planos" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">ESCOLHA SEU <span className="text-orange-500">PLANO</span></h2>
          <p className="mt-4 text-zinc-500">Temos a opção ideal para o seu objetivo e bolso.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Card Plano Bronze */}
          <div className="group relative bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-orange-500/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-zinc-400 group-hover:text-white transition-colors">Bronze</h3>
            <div className="flex items-baseline gap-1 mt-4">
              <span className="text-4xl font-black text-white">R$ 99</span>
              <span className="text-zinc-500 font-medium">/mês</span>
            </div>
            <p className="mt-4 text-zinc-500 text-sm">Ideal para quem foca no essencial da musculação.</p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <div className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Acesso à musculação
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <div className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Treino em qualquer horário
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-600">
                <div className="h-1.5 w-1.5 rounded-full bg-zinc-800" /> Sem acesso a aulas extras
              </li>
            </ul>
            <button className="w-full mt-8 bg-zinc-800 py-3 rounded-xl font-bold text-white hover:bg-orange-500 transition-colors">Começar Agora</button>
          </div>

          {/* Card Plano Prata - DESTAQUE */}
          <div className="relative bg-orange-500 p-8 rounded-3xl transform md:scale-110 z-10 shadow-2xl shadow-orange-500/20">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-orange-600 text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest">Mais Procurado</div>
            <h3 className="text-xl font-bold text-orange-950">Prata</h3>
            <div className="flex items-baseline gap-1 mt-4">
              <span className="text-4xl font-black text-white">R$ 149</span>
              <span className="text-orange-900 font-medium">/mês</span>
            </div>
            <p className="mt-4 text-orange-900 text-sm font-medium">O melhor custo-benefício. Acesso total e suporte VIP.</p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-3 text-sm text-white font-medium">
                <div className="h-1.5 w-1.5 rounded-full bg-white" /> Tudo do plano Bronze
              </li>
              <li className="flex items-center gap-3 text-sm text-white font-medium">
                <div className="h-1.5 w-1.5 rounded-full bg-white" /> Aulas de Cross e Funcional
              </li>
              <li className="flex items-center gap-3 text-sm text-white font-medium">
                <div className="h-1.5 w-1.5 rounded-full bg-white" /> Avaliação física mensal
              </li>
            </ul>
            <button className="w-full mt-8 bg-white py-3 rounded-xl font-bold text-orange-600 hover:bg-zinc-100 transition-colors">Escolher Prata</button>
          </div>

          {/* Card Plano Black */}
          <div className="group relative bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-zinc-400 transition-all duration-300">
            <h3 className="text-xl font-bold text-zinc-500 group-hover:text-white transition-colors">Black</h3>
            <div className="flex items-baseline gap-1 mt-4">
              <span className="text-4xl font-black text-white">R$ 199</span>
              <span className="text-zinc-500 font-medium">/mês</span>
            </div>
            <p className="mt-4 text-zinc-500 text-sm">A experiência completa para quem busca o topo.</p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <div className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Tudo do plano Prata
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <div className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Acesso a todas as unidades
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <div className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Leve um convidado 5x/mês
              </li>
            </ul>
            <button className="w-full mt-8 bg-white py-3 rounded-xl font-bold text-black hover:bg-zinc-200 transition-colors">Seja Black</button>
          </div>
        </div>
      </section>

      {/* 4. Seção de Aulas */}
      <section id="aulas" className="py-24 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase">Nossas <span className="text-orange-500">Modalidades</span></h2>
              <p className="mt-4 text-zinc-500">Diversidade de treinos para você nunca cair na rotina e manter a motivação sempre alta.</p>
            </div>
            <Link href="#" className="text-orange-500 font-bold border-b-2 border-orange-500 pb-1 hover:text-orange-400 hover:border-orange-400 transition-colors">Ver grade completa</Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Musculação', desc: 'Treino de força com máquinas modernas.' },
              { title: 'Cross Training', desc: 'Alta intensidade e condicionamento.' },
              { title: 'Funcional', desc: 'Movimentos naturais para o dia a dia.' },
              { title: 'Yoga', desc: 'Equilíbrio entre corpo e mente.' }
            ].map((aula, i) => (
              <div key={i} className="group relative h-80 overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
                <div className="absolute bottom-0 p-6 z-20">
                  <h4 className="text-xl font-bold text-white">{aula.title}</h4>
                  <p className="text-sm text-zinc-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{aula.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Final */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-orange-500 rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8">PRONTO PARA <br />MUDAR DE VIDA?</h2>
            <p className="text-orange-100 text-lg mb-10 max-w-xl mx-auto">Agende uma aula experimental gratuita e conheça a melhor estrutura de Franca.</p>
            <button className="px-10 py-5 bg-white text-orange-600 font-black rounded-2xl hover:bg-zinc-100 transition-all transform hover:scale-105 shadow-xl">
              AGENDAR AULA GRÁTIS
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
