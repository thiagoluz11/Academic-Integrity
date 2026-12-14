// Ilustrações da app (traço desenhado à mão, fundo em papel).
// Para trocar uma imagem basta substituir o ficheiro em src/assets/art/ mantendo o nome.
import cover from './assets/art/cover-new.jpg'
import orb from './assets/art/ai-orb.jpg'
import playerWorried from './assets/art/player-worried.jpg'
import playerHappy from './assets/art/player-happy.jpg'
import miguelStressed from './assets/art/miguel-stressed.jpg'
import miguelHappy from './assets/art/miguel-happy.jpg'
import helenaStern from './assets/art/helena-stern.jpg'
import helenaHappy from './assets/art/helena-happy.jpg'
import facePlayerWorried from './assets/art/face-player-worried.jpg'
import facePlayerHappy from './assets/art/face-player-happy.jpg'
import faceMiguelStressed from './assets/art/face-miguel-stressed.jpg'
import faceMiguelHappy from './assets/art/face-miguel-happy.jpg'
import faceHelenaStern from './assets/art/face-helena-stern.jpg'
import faceHelenaHappy from './assets/art/face-helena-happy.jpg'

// neutral = expressão por defeito (preocupado / stressado / séria); happy = após uma boa decisão
export const portrait = {
  player: { neutral: playerWorried, happy: playerHappy },
  miguel: { neutral: miguelStressed, happy: miguelHappy },
  helena: { neutral: helenaStern, happy: helenaHappy },
  ia: { neutral: orb, happy: orb }
}
export const face = {
  player: { neutral: facePlayerWorried, happy: facePlayerHappy },
  miguel: { neutral: faceMiguelStressed, happy: faceMiguelHappy },
  helena: { neutral: faceHelenaStern, happy: faceHelenaHappy },
  ia: { neutral: orb, happy: orb }
}
export const names = {
  player: { name: 'Tu', role: 'PROTAGONISTA' },
  miguel: { name: 'Miguel', role: 'COLEGA' },
  helena: { name: 'Professora Helena', role: 'DOCENTE' },
  ia: { name: 'Assistente de IA', role: 'FERRAMENTA' }
}
export { cover, orb }

// Personagens (ilustrações finais, 900×900)
import castPlayer from './assets/art/cast-player.jpg'
import castMiguel from './assets/art/cast-miguel.jpg'
import castHelena from './assets/art/cast-helena.jpg'
import castIa from './assets/art/cast-ia.jpg'
import brandOrb from './assets/art/brand-orb.png'
portrait.player = face.player = { neutral: castPlayer, happy: castPlayer }
portrait.miguel = face.miguel = { neutral: castMiguel, happy: castMiguel }
portrait.helena = face.helena = { neutral: castHelena, happy: castHelena }
portrait.ia = face.ia = { neutral: castIa, happy: castIa }
export { brandOrb }
