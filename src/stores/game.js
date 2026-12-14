import { defineStore } from 'pinia'
import story from '../data/story.json'
import { passages } from '../data/narrative.js'
import { initial, advance } from '../data/engine.js'
export const useGameStore=defineStore('game',{state:initial,getters:{no:s=>({...story.nodes[s.noAtual],...passages[s.noAtual](s)}),bossInfluencia:s=>s.boss,nivel:s=>[...story.patentes].reverse().find(p=>s.xp>=p.xp).nome},actions:{choose(c){advance(this,c)},reiniciar(){this.$reset()}}})
