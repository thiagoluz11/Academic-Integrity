// Uso (na pasta do projeto):
//   npm install --no-save sharp
//   node colocar-imagens.mjs
// Para trocar a imagem de uma cena, muda o nome do ficheiro aqui e volta a correr.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const cenas = {
  "Inicio": "Gemini_Generated_Image_j4nd4sj4nd4sj4nd.jpeg",
  "N01": "Late-Night Report Dilemma.png",
  "N02A": "Midnight Reference Hunt.png",
  "N02B": "Midnight Study with a Mischievous AI.png",
  "N02C": "Revisão Académica na Biblioteca.png",
  "N02D": "Midnight Study Session_ Final Report Doubts.png",
  "N03": "Late-Night Report Deadline.png",
  "C1Orientacao": "Gemini_Generated_Image_yjcacyjcacyjcacy.jpeg",
  "N04": "A Thoughtful Reply at 22_47.png",
  "N05": "Dawn Study Session_ AI Declaration.png",
  "N06": "08_35_ Corrida Contra o Prazo.png",
  "C1Resultado": "Contemplative Academic AI Declaration.png",
  "N07A": "Trabalho Submetido com Sucesso.png",
  "N07B": "Trabalho Submetido com Sucesso (1).png",
  "N07C": "Late Submission, Lingering Edits.png",
  "N08": "Professor Helena Reviews the Final Report.png",
  "N08A": "Investigating Academic Integrity.png",
  "N08B": "Contrasting Grades in the Classroom.png",
  "N08C": "Professor Helena’s Positive Feedback.png",
  "N09": "AI Académica na Biblioteca Universitária.png",
  "N10": "Anime Library Study_ Questioning AI Conclusions.png",
  "N11A": "Revisão Académica na Biblioteca.png",
  "N11B": "Reorienting the Research Direction.png",
  "N11C": "Professor Helena’s Academic Review.png",
  "N12": "Warm Campus Conversation.png",
  "N13": "Night Library Source Verification.png",
  "C2Resultado": "A Reflective Student’s Study Desk.png",
  "C2Rigor": "Focused Study in Golden Library Light.png",
  "C2Risco": "Midnight Reference Hunt.png",
  "C2Limite": "Pensive Student in the Rainy Corridor.png",
  "N14": "Collaborative Study at Sunset.png",
  "N15": "Collaborative Study Planning at ESMAD.png",
  "N16": "Collaborative Academic Proofreading Session.png",
  "N17": "Report Review at Dusk.png",
  "C3Miguel": "Anxious Conversation in Sunlit Hallway.png",
  "N18A": "Collaborative Study Session at ESMAD.png",
  "N18B": "Tense Discussion in the Study Room.png",
  "N18C": "Tense Report Review in the Library.png",
  "N19": "Library Partners Review Similarity Report.png",
  "N20": "Contemplative Academic AI Declaration.png",
  "N21": "Academic Authorship Audit at the Library.png",
  "C3Resultado": "Sunset Glances in the University Corridor.png",
  "C3Risco": "Sunlit University Corridor Tension.png",
  "C3Claro": "University Corridor Conversation.png",
  "C3Parcial": "Tense Report Review in the Library.png",
  "N22": "Professor Explaining Final Assessment.png",
  "N23": "A Reflective Student’s Study Desk.png",
  "N24": "University Corridor Conversation.png",
  "N24A": "Collaborative Study Session at ESMAD.png",
  "N24B": "Anxious Conversation in Sunlit Hallway.png",
  "N24C": "Sunlit University Corridor Tension.png",
  "N25": "A Reflective Student’s Study Desk.png",
  "N26": "Academic Defence_ Helena Evaluates the Presentation.png",
  "Defesa1": "Final Defence at Sunset.png",
  "Defesa2": "Tense Thesis Defence Review.png",
  "Defesa3": "Academic Defence_ Helena Evaluates the Presentation.png",
  "Defesa4": "Oral Defence_ Opacity in the Final Work.png",
  "C4Verificar": "Contemplative Academic AI Declaration.png",
  "N27": "Tense Thesis Defence Review.png",
  "N28": "Oral Defence_ Opacity in the Final Work.png",
  "N29": "Final Defence at Sunset.png",
  "Final": "Golden Hour Campus Walk.png",
  "Mestre": "Professor Helena’s Positive Feedback.png",
  "Recuperacao": "Professor Helena Reviews the Final Report.png",
  "Risco": "Pensive Student in the Rainy Corridor.png",
}

const epilogos = {
  "distante": "Sunset Glances in the University Corridor.png",
  "amizade": "Relaxed Afternoon in the University Library.png",
  "neutro": "Golden Hour Campus Walk.png",
}

fs.mkdirSync('public/scenes', { recursive: true })

const todas = { ...cenas }
for (const [tipo, original] of Object.entries(epilogos)) todas['epilogo-' + tipo] = original

for (const [nome, original] of Object.entries(todas)) {
  await sharp(path.join('img', original))
    .resize({ width: 1400, withoutEnlargement: true })
    .jpeg({ quality: 80 })
    .toFile(path.join('public/scenes', nome + '.jpg'))
}

console.log(`${Object.keys(todas).length} imagens criadas em public/scenes.`)