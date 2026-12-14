<script setup>
import { ref, computed, nextTick } from 'vue'
import { useGameStore } from './stores/game'
import story from './data/story.json'
import StatBars from './components/StatBars.vue'
import Portrait from './components/Portrait.vue'
import SceneArt from './components/SceneArt.vue'
import { cover, brandOrb } from './art'

const g = useGameStore(), started = ref(false), delta = ref(''), heading = ref(null)
const cinematic = computed(() => g.noAtual === 'Inicio' || g.no.ending)
const epilogue = computed(() => g.culpou ? 'epilogo-distante.jpg' : g.aprendeu ? 'epilogo-amizade.jpg' : 'epilogo-neutro.jpg')

// Personagens apresentados na página inicial
const cast = [
  { who: 'player', name: 'Tu', role: 'O estudante', line: 'Tens prazos a apertar e uma IA à distância de um clique. O que fazes a seguir define o resto da história.', bg: '#c8bba8' },
  { who: 'miguel', name: 'Miguel', role: 'O colega', line: 'Vive à pressa e acredita que a IA resolve tudo. Pede-te ajuda quando a pressão aperta.', bg: '#d0ccc1' },
  { who: 'helena', name: 'Professora Helena', role: 'A docente', line: 'Lê com atenção e valoriza o processo mais do que o resultado. Percebe mais do que deixa ver.', bg: '#cdc5b2' },
  { who: 'ia', name: 'Assistente de IA', role: 'A ferramenta', line: 'Responde em segundos e com toda a confiança, mesmo quando não devia.', bg: '#c7c3b7' }
]
const active = ref('player')

// Os quatro capítulos são, de facto, uma sequência
const chapterBlurbs = [
  'O prazo aperta e a IA oferece um atalho.',
  'Uma referência soa bem. Mas existe mesmo?',
  'Reescrever um texto não é criá-lo.',
  'Declarar o uso de IA, ou calar-te.'
]

function focusScene() { nextTick(() => { heading.value?.focus({ preventScroll: true }); window.scrollTo(0, 0) }) }
function start() { started.value = true; focusScene() }
function choose(c) {
  const old = [g.integridade, g.tempo, g.reputacao, g.xp]
  g.choose(c)
  delta.value = ['Integridade', 'Tempo', 'Reputação', 'XP'].map((k, i) => {
    const d = [g.integridade, g.tempo, g.reputacao, g.xp][i] - old[i]
    return d ? k + ' ' + (d > 0 ? '+' : '') + d : ''
  }).filter(Boolean).join(' · ')
  focusScene()
}
function restart() { g.reiniciar(); started.value = false; delta.value = ''; window.scrollTo(0, 0) }
</script>

<template>
  <div class="app" :class="started ? 'is-play' : 'is-home'">
    <header class="topbar">
      <div class="wrap topbar-in">
        <div class="brand">
          <img class="brand-mark" :src="brandOrb" alt="" />
          <span class="brand-text">Academic Integrity<small>The AI Dilemma</small></span>
        </div>
        <span v-if="!started" class="edition">Uma narrativa interativa</span>
        <button v-else class="btn ghost" @click="restart">← Menu</button>
      </div>
    </header>

    <!-- ============ PÁGINA INICIAL ============ -->
    <template v-if="!started">
      <section class="hero">
        <div class="hero-glow" aria-hidden="true"></div>
        <div class="wrap hero-in">
          <figure class="hero-stage">
            <img :src="cover" alt="O protagonista no centro de uma biblioteca, com Miguel e a professora Helena atrás e o assistente de IA a brilhar à direita" />
          </figure>
          <div class="hero-copy">
            <p class="hero-kicker">Quatro capítulos, três finais</p>
            <h1>O teu futuro não se gera com um clique.</h1>
            <p class="hero-lead">{{ story.intro }}</p>
            <div class="hero-actions">
              <button class="btn primary big" @click="start">Começar a história</button>
              <a class="hero-link" href="#personagens">Conhecer as personagens</a>
            </div>
          </div>
        </div>
      </section>

      <section id="personagens" class="cast-section" aria-labelledby="cast-heading">
        <div class="wrap">
          <div class="section-head">
            <h2 id="cast-heading">Quem faz parte desta história?</h2>
            <p>Toca numa personagem para a conhecer.</p>
          </div>
          <ul class="cast" role="list">
            <li v-for="c in cast" :key="c.who" class="cast-item" :class="{ open: active === c.who }" :style="{ '--cast-bg': c.bg }">
              <button class="cast-btn" :aria-expanded="active === c.who" @click="active = c.who" @mouseenter="active = c.who" @focus="active = c.who">
                <Portrait :who="c.who" class="cast-img" />
                <span class="cast-tag">{{ c.name }}</span>
                <span class="cast-info">
                  <span class="cast-role">{{ c.role }}</span>
                  <strong class="cast-name">{{ c.name }}</strong>
                  <span class="cast-line">{{ c.line }}</span>
                </span>
              </button>
            </li>
          </ul>
        </div>
      </section>

      <section class="chapters-section" aria-labelledby="chapters-heading">
        <div class="wrap">
          <div class="section-head">
            <h2 id="chapters-heading">Quatro desafios, uma decisão de cada vez</h2>
            <p>Em cada capítulo enfrentas um dilema real sobre IA. Integridade, tempo e reputação mudam com cada escolha.</p>
          </div>
          <ol class="chapters" role="list">
            <li v-for="(t, i) in story.capitulos" :key="t">
              <span class="chapter-n">{{ i + 1 }}</span>
              <h3>{{ t }}</h3>
              <p>{{ chapterBlurbs[i] }}</p>
            </li>
          </ol>
          <div class="cta-band">
            <div>
              <h2>Pronto para decidir?</h2>
              <p>Não há respostas óbvias. Há consequências.</p>
            </div>
            <button class="btn light big" @click="start">Começar a história</button>
          </div>
        </div>
      </section>
    </template>

    <!-- ============ JOGO ============ -->
    <div v-else class="wrap play">
      <div class="chapter-heading">
        <div>
          <p class="eyebrow">{{ g.no.ending ? 'Encerramento' : g.noAtual === 'Inicio' ? 'Prólogo' : 'Capítulo ' + g.no.cap + ' · ' + story.capitulos[g.no.cap - 1] }}</p>
          <h1 ref="heading" tabindex="-1">{{ g.no.title }}</h1>
        </div>
        <nav v-if="!cinematic" class="chapter-progress" aria-label="Capítulo atual">
          <span v-for="n in 4" :key="n" :class="{ active: n === g.no.cap, done: n < g.no.cap }">{{ n }}</span>
        </nav>
      </div>
      <StatBars v-if="!cinematic" />
      <div class="play-layout" :class="{ cinematic: cinematic }">
        <aside class="scene-panel">
          <SceneArt :file="g.no.image" :title="g.no.title" />
          <div v-if="!cinematic" class="boss-card">
            <p class="eyebrow">Desafio do capítulo</p>
            <h2>{{ story.capitulos[g.no.cap - 1] }}</h2>
            <p>Influência: {{ g.boss }}%</p>
            <div class="bar boss-bar" role="meter" aria-label="Influência" :aria-valuenow="g.boss" aria-valuemin="0" aria-valuemax="100"><i :style="{ width: g.boss + '%' }"></i></div>
          </div>
        </aside>
        <section class="story-panel">
          <p class="eyebrow">{{ g.no.ending ? 'O teu percurso' : 'Narrativa' }}</p>
          <p v-if="delta" class="scene-label" role="status">{{ delta }}</p>
          <p v-if="g.notice" class="boss-down">{{ g.notice }}</p>
          <p class="narrative-text">{{ g.no.text || 'As decisões anteriores determinam o próximo momento da história.' }}</p>
          <div v-if="!g.no.ending" class="choices">
            <button v-for="(c, i) in g.no.choices" :key="i" class="choice-btn" @click="choose(c)">
              <span class="choice-letter">{{ String.fromCharCode(65 + i) }}</span><span>{{ c.label }}</span><b>→</b>
            </button>
          </div>
          <template v-else>
            <p>Desafios superados: {{ g.vencidos }}/4</p>
            <StatBars />
            <h2>Epílogo</h2>
            <SceneArt :file="epilogue" title="Epílogo" />
            <button class="btn primary" @click="restart">Jogar novamente</button>
          </template>
        </section>
      </div>
    </div>

    <footer class="site-footer">
      <div class="wrap footer-in">Academic Integrity: The AI Dilemma <span>Uma história sobre escolhas.</span></div>
    </footer>
  </div>
</template>
