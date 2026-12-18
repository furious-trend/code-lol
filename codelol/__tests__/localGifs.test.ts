// agent-notes: { ctx: "Unit tests for Hugging Face MP4 reaction meme selector and language/right-wrong isolation", deps: ["../lib/localGifs", "../components/ReactionMedia"], state: active, last: "antigravity@2026-12-18" }
import { expect, test } from 'vitest'
import {
  getResultGif,
  getMemePool,
  tamilHappyGifs,
  tamilRoastingGifs,
  generalHappyGifs,
  generalRoastingGifs,
} from '../lib/localGifs'
import { isVideoUrl } from '../components/ReactionMedia'

test('getResultGif returns a random meme from tamilHappyGifs when isCorrect is true and humorPref is tamil', () => {
  const gif = getResultGif(true, 'tamil')
  expect(tamilHappyGifs).toContain(gif)
})

test('getResultGif returns a random meme from tamilRoastingGifs when isCorrect is false and humorPref is tamil', () => {
  const gif = getResultGif(false, 'tamil')
  expect(tamilRoastingGifs).toContain(gif)
})

test('getResultGif returns a random meme from generalHappyGifs when isCorrect is true and humorPref is general', () => {
  const gif = getResultGif(true, 'general')
  expect(generalHappyGifs).toContain(gif)
})

test('getResultGif returns a random meme from generalRoastingGifs when isCorrect is false and humorPref is general', () => {
  const gif = getResultGif(false, 'general')
  expect(generalRoastingGifs).toContain(gif)
})

test('English memes are available in all languages while regional memes stay isolated to their own language', () => {
  const allRegional = ['tamil', 'kannada', 'malayalam', 'telugu', 'hindi'] as const

  for (const mood of [true, false]) {
    const expectedFolder = mood ? '/right/' : '/wrong/'
    const englishOnly = getMemePool(mood, 'general')
    expect(englishOnly.length).toBeGreaterThan(0)
    expect(englishOnly.every((u) => u.includes('/memes/english/') && u.includes(expectedFolder))).toBe(true)

    for (const lang of allRegional) {
      const pool = getMemePool(mood, lang)
      // Includes all English memes
      for (const eng of englishOnly) {
        expect(pool).toContain(eng)
      }
      // Every URL is either english or this exact language (never another regional language)
      const otherLangs = allRegional.filter((l) => l !== lang)
      for (const url of pool) {
        expect(url).toContain(expectedFolder)
        for (const other of otherLangs) {
          expect(url).not.toContain(`/memes/${other}/`)
        }
      }
    }
  }
})

test('isVideoUrl detects mp4 URLs accurately', () => {
  expect(isVideoUrl('https://huggingface.co/datasets/shafiqahmed0075/codelol-media/resolve/main/memes/tamil/right/test.mp4')).toBe(true)
  expect(isVideoUrl('/gifs/happy/happy_5.gif')).toBe(false)
})
