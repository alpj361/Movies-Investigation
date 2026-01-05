import React from 'react';
import { Clapperboard, ScrollText, AlertTriangle, Lightbulb, ShieldAlert, Tv, Newspaper, TrendingUp, Target, BarChart3 } from 'lucide-react';
import { FadeIn } from './components/FadeIn';
import { FlipCard } from './components/FlipCard';
import { ThemesChart, CategoryPieChart, ThematicRadarChart, TimelineChart, StatsCards } from './components/Charts';
import { topCharacters, censorshipItems, impactData, realWorldImpact } from './data';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-amber-500/30 selection:text-amber-100 overflow-x-hidden">

      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-black"></div>
          {/* Animated gradient orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          {/* Abstract grid pattern */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center max-w-4xl">
          <FadeIn>
            <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 mb-8 border border-amber-500/30 backdrop-blur-sm shadow-2xl">
              <Clapperboard className="w-10 h-10 text-amber-400" />
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight text-white serif">
              Cine, Periodismo <br /> <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">y Agendas</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed max-w-2xl mx-auto">
              "Las películas significan para mí una diversidad de sesgos. ¿Hasta dónde pueden adoctrinar?"
            </p>
          </FadeIn>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500">
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm uppercase tracking-widest">Desplazarse</span>
            <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-3 bg-slate-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 max-w-7xl space-y-32">

        {/* Intro Text */}
        <section className="prose prose-lg prose-invert mx-auto max-w-4xl">
          <FadeIn>
            <p className="text-xl leading-relaxed text-slate-300 first-letter:text-6xl first-letter:font-serif first-letter:text-amber-500 first-letter:mr-4 first-letter:float-left first-letter:leading-none">
              Con el pasar de los años, hemos visto cómo las películas que forman parte de nuestro día a día son parte de una búsqueda constante de agendas. Un profesor mío dijo "Ve mucho cine" y eso se me quedó, a tal punto de que, de acá en adelante, las películas significan para mí una diversidad de sesgos. Pero mi pregunta es: <strong className="text-white">¿hasta dónde pueden adoctrinar y cuáles son los datos u hechos al respecto?</strong>
            </p>
            <p className="text-slate-400 mt-6">
              Primero miremos un poco cómo el periodismo o las noticias han tenido relevancia en el cine.
            </p>
          </FadeIn>
        </section>

        {/* Category Explanation Section */}
        <section className="bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-8 md:p-12 rounded-3xl border border-slate-700/50">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-bold serif text-white mb-8 text-center">¿Cómo interpretar las categorías?</h2>
            <p className="text-slate-400 text-center max-w-3xl mx-auto mb-10">
              En este análisis, clasificamos la representación del periodismo en el cine en tres categorías según cómo la película retrata al periodista y su rol en la sociedad:
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-blue-500/30 hover:border-blue-500/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-4 h-4 rounded-full bg-blue-500"></span>
                  <h3 className="text-xl font-bold text-white">Héroe</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  El periodista es presentado como un <span className="text-blue-300">defensor de la verdad y la democracia</span>. Expone corrupción, protege fuentes, y lucha contra la injusticia. Ejemplos: <em>Spotlight</em>, <em>All the President's Men</em>.
                </p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-red-500/30 hover:border-red-500/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-4 h-4 rounded-full bg-red-500"></span>
                  <h3 className="text-xl font-bold text-white">Crítica</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  La película <span className="text-red-300">critica o satiriza</span> a los medios de comunicación. Muestra cómo manipulan la verdad, priorizan el espectáculo, o sirven intereses propios. Ejemplos: <em>Citizen Kane</em>, <em>Network</em>.
                </p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-amber-500/30 hover:border-amber-500/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-4 h-4 rounded-full bg-amber-500"></span>
                  <h3 className="text-xl font-bold text-white">Complejo</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  El periodista es <span className="text-amber-300">moralmente ambiguo</span> o enfrenta dilemas éticos sin una respuesta clara. La película explora las zonas grises del oficio. Ejemplos: <em>Zodiac</em>, <em>La dolce vita</em>.
                </p>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Context Stats */}
        <section className="grid md:grid-cols-2 gap-12 items-center bg-gradient-to-br from-slate-900/80 to-slate-800/50 p-10 rounded-3xl border border-slate-700/50 backdrop-blur-sm">
          <FadeIn className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold serif text-white flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-500/20 border border-blue-500/30">
                <Newspaper className="text-blue-400 w-6 h-6" />
              </div>
              La Fuente de Datos
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Este ensayo se basa en el proyecto <span className="text-white font-medium">"Periodistas en el cine"</span> de <span className="text-white font-medium">Manuel Barrientos</span> y <span className="text-white font-medium">Federico Poore</span>, una base de datos que analiza <span className="text-blue-300 font-semibold">más de 3,000 películas</span>, identificando <span className="text-amber-300 font-semibold">85 temas recurrentes</span> a lo largo de <span className="text-purple-300 font-semibold">8 décadas</span>. Esta recopilación masiva revela cómo la industria cinematográfica construye imaginarios sobre el oficio periodístico.
            </p>
            <p className="text-slate-400 text-sm italic">
              Los datos y estadísticas presentados provienen de este análisis exhaustivo, no de una investigación propia.
            </p>
          </FadeIn>
          <FadeIn delay={200}>
            <CategoryPieChart />
          </FadeIn>
        </section>

        {/* Interactive Flip Cards - Characters */}
        <section>
          <FadeIn className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold serif mb-6">Personajes que Marcaron Época</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Top 10 del ranking. Haz click en las tarjetas para descubrir su relevancia y el impacto de su narrativa.
            </p>
            <div className="flex justify-center gap-8 mt-8 text-sm">
              <span className="flex items-center gap-2 bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/30">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                Héroe
              </span>
              <span className="flex items-center gap-2 bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/30">
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                Complejo
              </span>
              <span className="flex items-center gap-2 bg-red-500/10 px-4 py-2 rounded-full border border-red-500/30">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                Crítica
              </span>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {topCharacters.map((char, index) => (
              <FadeIn key={char.id} delay={index * 100}>
                <FlipCard movie={char} />
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Charts Section */}
        <section>
          <FadeIn className="text-center mb-16">
            <div className="inline-block p-3 rounded-xl bg-purple-500/20 border border-purple-500/30 mb-6">
              <BarChart3 className="w-8 h-8 text-purple-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold serif mb-6">Visualización de Datos</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Análisis interactivo de los temas, categorías y tendencias en el cine periodístico.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <FadeIn>
              <ThemesChart />
            </FadeIn>
            <FadeIn delay={200}>
              <ThematicRadarChart />
            </FadeIn>
          </div>

          <FadeIn delay={300}>
            <TimelineChart />
          </FadeIn>
        </section>

        {/* Censorship Section */}
        <section className="grid lg:grid-cols-2 gap-12">
          <FadeIn className="bg-gradient-to-br from-red-950/30 to-red-900/10 p-10 rounded-3xl border border-red-900/30 backdrop-blur-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/30">
                <ShieldAlert className="text-red-400 w-6 h-6" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold serif text-red-100">Censura en Pantalla</h3>
            </div>
            <p className="text-red-200/70 mb-8 text-lg">El tema "Censura" aparece 42 veces de forma prominente. Estas películas exponen los mecanismos de silencio.</p>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-3 custom-scrollbar">
              {censorshipItems.map((item, idx) => (
                <div key={idx} className="bg-red-900/10 p-5 rounded-xl border-l-4 border-red-500/60 hover:bg-red-900/20 transition-colors">
                  <h4 className="font-bold text-red-200 text-lg mb-1">{item.title}</h4>
                  <p className="text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={200} className="space-y-8">
            {/* Analysis Cards */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border-l-4 border-blue-500 shadow-xl">
              <Lightbulb className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-white">Influencia Heroica</h3>
              <p className="text-slate-400 leading-relaxed">
                Películas como <em className="text-blue-300">All the President's Men</em> y <em className="text-blue-300">Spotlight</em> han adoctrinado a las masas en una visión idealizada del periodismo investigativo.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border-l-4 border-amber-500 shadow-xl">
              <Tv className="w-10 h-10 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-white">Crítica Sensacionalista</h3>
              <p className="text-slate-400 leading-relaxed">
                <em className="text-amber-300">Citizen Kane</em> y <em className="text-amber-300">Network</em> ilustran cómo los medios pueden crear realidad y propaganda.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border-l-4 border-red-500 shadow-xl">
              <AlertTriangle className="w-10 h-10 text-red-400 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-white">Temas de Censura</h3>
              <p className="text-slate-400 leading-relaxed">
                Cintas como <em className="text-red-300">Good Night, and Good Luck</em> posicionan a la prensa como antídoto a la represión estatal.
              </p>
            </div>
          </FadeIn>
        </section>

        {/* Impact Tables */}
        <section>
          <FadeIn>
            <div className="text-center mb-12">
              <div className="inline-block p-3 rounded-xl bg-green-500/20 border border-green-500/30 mb-6">
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold serif mb-4">Impacto en el Mundo Real</h2>
              <p className="text-slate-400 max-w-xl mx-auto">Cómo estas películas influenciaron decisiones y reformas en el mundo real.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse bg-slate-900/50 rounded-2xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-800/80">
                    <th className="p-5 text-slate-200 font-bold uppercase tracking-wider text-sm border-b border-slate-700">Película</th>
                    <th className="p-5 text-slate-200 font-bold uppercase tracking-wider text-sm border-b border-slate-700">Decisión / Impacto</th>
                    <th className="p-5 text-slate-200 font-bold uppercase tracking-wider text-sm border-b border-slate-700">Ejemplos Específicos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {realWorldImpact.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/50 transition-colors group">
                      <td className="p-5 font-bold text-white group-hover:text-amber-300 transition-colors">{row.movie}</td>
                      <td className="p-5 text-amber-400">{row.impact}</td>
                      <td className="p-5 text-slate-400 italic">"{row.examples}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-12 overflow-x-auto">
              <h3 className="text-xl font-bold serif mb-6 text-slate-200 flex items-center gap-3">
                <Target className="w-5 h-5 text-purple-400" />
                Comparativa de Adoctrinamiento
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {impactData.map((row, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-6 rounded-2xl border border-slate-700/50 hover:border-slate-600 transition-colors group">
                    <h4 className="text-lg font-serif font-bold text-white mb-4 group-hover:text-amber-300 transition-colors">{row.movie}</h4>
                    <div className="flex flex-col gap-3">
                      <div>
                        <span className="inline-block bg-purple-500/20 px-3 py-1 rounded-full text-xs uppercase text-purple-300 font-bold mb-2">Tema</span>
                        <p className="text-slate-300">{row.impact}</p>
                      </div>
                      <div>
                        <span className="inline-block bg-blue-500/20 px-3 py-1 rounded-full text-xs uppercase text-blue-300 font-bold mb-2">Influencia</span>
                        <p className="text-slate-400 text-sm">{row.examples}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Conclusion */}
        <section className="relative py-24">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900 z-0"></div>
          <FadeIn className="relative z-10 max-w-4xl mx-auto text-center space-y-10">
            <div className="inline-block p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 mb-4">
              <ScrollText className="w-12 h-12 text-slate-400" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold serif text-white">Reflexión Final</h2>

            <div className="text-lg md:text-xl text-slate-300 leading-loose space-y-8 text-left font-serif bg-slate-800/30 p-10 rounded-3xl border border-slate-700/30">
              <p>
                Como espectador muchas veces, hay autores que corren la verdad y otros que influencian. ¿Pero hasta qué punto nos deberíamos dejar influir? ¿O es que acaso la influencia también es aprendizaje y define de dónde somos o quiénes somos?
              </p>
              <p>
                Lo que vemos en pantalla funciona muy al estilo Matrix, o como simulación de conceptos, el famoso <span className="text-amber-400 italic font-bold">"¿Qué pasaría si?"</span>. Acaso esas historias moldean las expectativas que nos proponemos lograr, ¿son un avance de agendas ocultas por investigar, o incluso pueden ser un experimento de lo que puede pasar y cómo la gente reacciona a esto?
              </p>
              <p className="text-2xl md:text-3xl font-bold text-white pt-8 border-t border-slate-700 mt-8 text-center">
                La pregunta que queda es: ¿qué vamos a dejar que sea nuestro futuro y cómo influirá en la manera en que manejamos lo que sabemos o creemos?
              </p>
            </div>
          </FadeIn>
        </section>

        {/* Sources and References Section */}
        <section className="py-16">
          <FadeIn>
            <div className="text-center mb-12">
              <div className="inline-block p-3 rounded-xl bg-slate-700/30 border border-slate-600/30 mb-6">
                <ScrollText className="w-8 h-8 text-slate-400" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold serif mb-4 text-white">Fuentes y Referencias</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Artículos, análisis y recursos sobre el periodismo en el cine
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {/* All the President's Men */}
              <a
                href="https://wp.umpiwp.umpi.edu/utimes/2021/04/all-the-presidents-men-and-the-importance-of-journalism/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10"
              >
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  'All the President's Men' and the Importance of Journalism
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  The 1970s film tells the true story of Washington Post reporters Carl Bernstein and Bob Woodward investigating the Watergate scandal.
                </p>
                <span className="text-xs text-blue-400 font-medium">UMPI U-Times →</span>
              </a>

              {/* Spotlight */}
              <a
                href="https://www.bbc.com/news/newsbeat-35496780"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10"
              >
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  The Story of the Abuse Uncovered in the Film Spotlight
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  The team behind the Oscar-nominated film discusses the responsibility of getting the tone right on their story about the Catholic Church cover-up.
                </p>
                <span className="text-xs text-blue-400 font-medium">BBC Newsbeat →</span>
              </a>

              {/* Real Spotlight Team */}
              <a
                href="https://abcnews.go.com/Entertainment/real-spotlight-meet-team-inspired-oscar-nominated-film/story?id=36716167"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10"
              >
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  The Real 'Spotlight': Meet Team That Inspired the Oscar-Winning Film
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  A conversation with Mike Rezendes, Walter Robinson and Sacha Pfeiffer about their groundbreaking investigation.
                </p>
                <span className="text-xs text-blue-400 font-medium">ABC News →</span>
              </a>

              {/* Network */}
              <a
                href="https://factualamerica.com/behind-the-screens/paddy-chayefskys-prophetic-vision-of-media-manipulation/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-amber-500/50 transition-all hover:shadow-xl hover:shadow-amber-500/10"
              >
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  Paddy Chayefsky's Prophetic Vision of Media Manipulation
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  Explore how "Network" foresaw today's media landscape, reality TV, corporate news influence, and the fusion of entertainment and information.
                </p>
                <span className="text-xs text-amber-400 font-medium">Factual America →</span>
              </a>

              {/* Network Reddit Discussion */}
              <a
                href="https://www.reddit.com/r/movies/comments/1aq5pn/did_the_film_network_from_1976_predict_the_world/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-amber-500/50 transition-all hover:shadow-xl hover:shadow-amber-500/10"
              >
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  Did the Film Network from 1976 Predict the World We Live in Today?
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  Community discussion about the prophetic nature of Network's critique of media sensationalism.
                </p>
                <span className="text-xs text-amber-400 font-medium">Reddit r/movies →</span>
              </a>

              {/* Good Night, and Good Luck */}
              <a
                href="https://theconversation.com/good-night-and-good-luck-why-aps-battle-for-press-freedom-has-significant-parallels-to-a-new-play-on-broadway-108018"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10"
              >
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  Good Night, and Good Luck: Why AP's Battle for Press Freedom Matters
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  A legal fight over a US news organization's ability to report from the White House has significant parallels to Broadway's new play.
                </p>
                <span className="text-xs text-blue-400 font-medium">The Conversation →</span>
              </a>

              {/* All the President's Men - Importance */}
              <a
                href="https://scjnational.org/2019/01/30/what-all-the-presidents-men-teaches-us-about-the-importance-of-a-free-press/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10"
              >
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  What All the President's Men Teaches Us About the Importance of a Free Press
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  The 1976 classic film about Woodward and Bernstein's relentless pursuit of the truth and its lessons for today.
                </p>
                <span className="text-xs text-blue-400 font-medium">SCJ National →</span>
              </a>

              {/* Citizen Kane */}
              <a
                href="https://countercultureuk.com/2024/01/12/citizen-kane-media-influence-and-political-manipulation/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-red-500/50 transition-all hover:shadow-xl hover:shadow-red-500/10"
              >
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-300 transition-colors">
                  Media Influence and Political Manipulation in Citizen Kane
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  Orson Welles' 1941 masterpiece offers a multifaceted exploration of societal and political dynamics through media power.
                </p>
                <span className="text-xs text-red-400 font-medium">Counter Culture UK →</span>
              </a>

              {/* Citizen Kane Reddit */}
              <a
                href="https://www.reddit.com/r/movies/comments/1b0jxe/can_somebody_please_seriously_in_detail_explain/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-red-500/50 transition-all hover:shadow-xl hover:shadow-red-500/10"
              >
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-300 transition-colors">
                  Why Citizen Kane is Considered the Best Film Ever Made
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  In-depth discussion about the critical acclaim and lasting influence of Orson Welles' groundbreaking film.
                </p>
                <span className="text-xs text-red-400 font-medium">Reddit r/movies →</span>
              </a>

              {/* Press Freedom 2025 */}
              <a
                href="https://amnesty.org.au/the-state-of-global-press-freedom-in-2025/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-500/10"
              >
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                  What is the State of Global Press Freedom in 2025?
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  Around the world, journalists are being silenced, jailed, and disappeared – simply for doing their jobs.
                </p>
                <span className="text-xs text-purple-400 font-medium">Amnesty International →</span>
              </a>
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-500 text-sm italic">
                Todas las fuentes fueron consultadas y verificadas. Los enlaces externos se abren en una nueva pestaña.
              </p>
            </div>
          </FadeIn>
        </section>

        <footer className="text-center text-slate-600 pb-12 text-sm border-t border-slate-800 pt-8">
          <p>© {new Date().getFullYear()} Ensayo Interactivo. Basado en datos de "Periodistas en el cine".</p>
          <p className="mt-2 text-slate-700">Portadas de películas via The Movie Database (TMDB)</p>
        </footer>

      </main>
    </div>
  );
};

export default App;