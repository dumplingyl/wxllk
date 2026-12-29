// ================= 精选简谱曲库 =================
// 下标 0 为标题画面默认曲目（天空之城），局内每次过关会从 1~ 中随机切曲
// 简谱标记约定：1~7=音阶, '=高八度, ,=低八度, #/b=升降号, _=半拍, ==四分之一拍, -=延长1拍, .=附点, ~=连音线, >=倚音
const MIDI_TRACKS = [

  {
    name: '天空之城',
    baseMidi: 57, bpm: 88, leadInst: 'piano', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Pick: { melody: '6_ 7_', chords: '', intensity: 0.5 },
      A: {
        melody:
          "1'. 7_ 1' 3' | 7-- 3 | 6. 5_ 6 1' | 5-- 3_ 3_ | " +
          "4. 3_ 4_ 1'. | 3- 3_ 1'_ 1'_ 1'_ | 7. #4_ #4 7 | 7-- 6_ 7_ | " +
          "1'. 7_ 1' 3' | 7-- 3 | 6. 5_ 6 1' | 5-- 0_ 3_ | " +
          "4 1'_ 7_ 1'~ 1' | 2' 2'_ 3'_ 1'- | 1'_ 7_ 6_ 6_ 7 #5 | 6-- 1'_ 2'_ |",
        chords: 'F#m | C#m | D | A | D | A | B7 | E | F#m | C#m | D | A | Bm | E | C#7 | F#m'
      },
      B: {
        melody:
          "3'. 2'_ 3' 5' | 2'-- 5_ 5_ | 1'. 7_ 1' 3' | 3'-- 0 | " +
          "6_ 7_ 1' 7 2'_ 2'_ | 1'. 5_ 5- | 4' 3' 2' 1' | 3'--- | " +
          "3'-- 3' | 6'- 5'. 5'_ | 3'_ 2'_ 1'- 1' | 2'. 1'_ 2' 5' | " +
          "3'-- 3' | 6'- 5'- | 3'_ 2'_ 1'- 1' | 2'. 1'_ 2' 7 | 6-- 6_ 7_ |",
        chords: 'A | E | F#m | C#m | D | A | Bm | E | E | F#m | C#m | D | E | F#m | C#m | D | E'
      },
      End: {
        melody:
          "1'. 7_ 1' 3' | 7-- 3 | 6. 5_ 6 1' | 5-- 3 | " +
          "4 1'_ 7_~ 7 1' | 2' 3'_ 1'_~ 1'- | 1'_ 7_ 6_ 6_ 7 #5 | 6-- 0 |",
        chords: 'F#m | C#m | D | A | Bm | E | C#7 | F#m'
      }
    },
    order: [
      { sec: 'Pick', lead: 'celesta', intensity: 0.4 },
      { sec: 'A',    lead: 'celesta', intensity: 0.55, drums: 'none' },
      { sec: 'B',    lead: 'piano',   intensity: 1.0 },
      { sec: 'A',    lead: 'flute',   intensity: 0.9 },
      { sec: 'B',    lead: 'strings', intensity: 1.0 },
      { sec: 'End',  lead: 'piano',   intensity: 0.7, drums: 'none' }
    ]
  },
  {
    name: '千与千寻',
    baseMidi: 65, bpm: 112, leadInst: 'musicbox', arpInst: 'piano', drumStyle: 'waltz',
    sections: {
      A: {
        melody:
          "0 0 1_ 2_ | 3_ 1_ 5. 3_ | 2 5 2 | 1_ 6,_ 3. 1_ | " +
          "7,. 0_ 1_ 7,_ | 6, 7, 1_ 2_ | 5, 1 2_ 3_ | 4 4_ 3_ 2_ 1_ | " +
          "2- 1_ 2_ | 3_ 1_ 5. 3_ | 2 5 2 | 1_ 6,_ 6, 7,_ 1_ | " +
          "5,- 0_ 5,_ | 6, 7, 1_ 2_ | 5, 1 2_ 3_ | 4 4_ 3_ 2_ 1_ | 1-- |",
        chords: 'F | F | C | Dm | Am | Bb | C | Bb | Gm | F | C | Dm | C | Bb | C | C7 | F'
      },
      B: {
        melody:
          "0 0 3_ 4_ | 5 5 5 | 5 5_ 6_ 5_ 4_ | 3 3 3 | " +
          "3 3_ 4_ 3_ 2_ | 1 1 1_ 7,_ | 6, 7, 7,_ 1_ | 2 2_ 3_ 2_ 3_ | " +
          "2- 3_ 4_ | 5 5 5 | 5 5_ 6_ 5_ 4_ | 3 3 3 | " +
          "3_ 4_ 3_ 2_ 1_ 7,_ | 6, 6,_ 7,_ 1_ 2_ | 5, 1 2_ 3_ | 2. 2_ 2_ 1_ | 1-- |",
        chords: 'C | C | C | Am | Am | F | Dm | G7 | C | C | C | Am | F | Dm | C | C7 | F'
      },
      C: {
        melody:
          "0 0 3_ 4_ | 5 5 5 | 5 5_ 6_ 5_ 4_ | 3 3 3 | " +
          "3 3_ 4_ 3_ 2_ | 1 1 1_ 7,_ | 6, 7, 7,_ 1_ | 2 2_ 3_ 2_ 3_ | " +
          "2- 3_ 4_ | 5 5 5 | 5 5_ 6_ 5_ 4_ | 3 3 3 | " +
          "3_ 4_ 3_ 2_ 1_ 7,_ | 6, 6,_ 7,_ 1_ 2_ | 5, 1. 7,_ | 6, 7, 1_ 2_ | " +
          "5,- 1_ 7,_ | 6, 7, 1_ 2_ | 5, 1 2_ 3_ | 4 4_ 3_ 2_ 1_ | 1--~ | 1-- |",
        chords: 'C | C | C | Am | Am | F | Dm | G7 | C | C | C | Am | F | Dm | C | Dm | C | Bb | C | C7 | F | F'
      }
    },
    order: [
      { sec: 'A', lead: 'musicbox', intensity: 0.75 },
      { sec: 'B', lead: 'piano',    intensity: 0.95 },
      { sec: 'A', lead: 'flute',    intensity: 0.95 },
      { sec: 'C', lead: 'piano',    intensity: 1.0 }
    ]
  },
  {
    name: '虞美人盛开的山坡',
    baseMidi: 55, bpm: 102, leadInst: 'harmonica', arpInst: 'piano', drumStyle: 'waltz',
    sections: {
      Intro: {
        melody: "3 | 1'- 3' | 7- 3' | 6- 5_ 4_ | 5- 1 | 4 5 6 | 3 6 1' | 7- 3 | #5- 6 | 6 3 2 | 1- 3, | 6, 3, 2 | 1 0 3 |",
        chords: 'Em | Am | D | G | C | Am | B7 | Em | Am | G | Am | G | Em',
        lead: 'piano', intensity: 0.55, drums: 'none'
      },
      Verse: {
        melody:
          "1'. 1'_ 7_ 6_ | 7- 3 | 6. 6_ 5_ 4_ | 5- 1 | 4. 4_ 3_ 2_ | 1_ 3_ 6. 1'_ | 2' 2'. 6_ | 7- 3 | " +
          "1'. 1'_ 7_ 6_ | 7- 3 | 6. 6_ 5_ 4_ | 5- 1 | 4. 4_ 3_ 2_ | 1_ 3_ 6. 1'_ | 2'_ 2'_ 7. 5_ | 6- 0_ 1'_ |",
        chords: 'Am | Em | Dm | G | C | Am | B7 | Em | Am | Em | Dm | G | C | Am | G | Em',
        lead: 'harmonica', intensity: 0.85
      },
      Chorus: {
        melody:
          "3'. 3'_ 4'_ 3'_ | 2'- 5' | 3'. 3'_ 2'_ 1'_ | 7- 1'_ 7_ | 6- 7_ 6_ | 5 3'. 1'_ | 6_ 2'_~ 2'-~ | 2'- 5 | " +
          "3'. 3'_ 4'_ 3'_ | 2'- 5' | 3'. 3'_ 2'_ 1'_ | 7- 1'_ 7_ | 6- 7_ 6_ | 5 5'. 2'_~ | 2'_ 3'_~ 3'-~ | 3'- 3' | " +
          "1'. 1'_ 7_ 6_ | 7- 3 | 6. 6_ 5_ 4_ | 5- 1 | 4. 4_ 3_ 2_ | 1_ 3_ 6. 1'_ | 2'_ 2'_ 7. 5_ | 6-- |",
        chords: 'C | G | Am | Em | Dm | G | D7 | G | C | G | Am | Em | F | G | E7 | Em | Am | Em | Dm | G | C | Am | G | Em',
        lead: 'harmonica', intensity: 1.0
      },
      Interlude: {
        melody:
          "6' 7' 1'' | 5'-- | 4' 5' 6' | 3'- 2'_ 1'_ | 2'_ 4,,_ 2,_ 3,_ 4,_ 6,_ | 2 3 4 | 3 #2,_ 3,_ 7,_ 6,_ | #5,_ 6,_ 7,_ 1_ 2_ 3_ | " +
          "3 6 1' | 7- 7_ 7_ | 6. 6_ 5_ 4_ | 5_ 3_ 1- | 4_ 4 4_ 3_ 2_ | 3_ 6_ 6. 1'_ | 7. 6_ #5_ 6_ | 7-- |",
        chords: 'Am | G | C | Em | Dm | G | B7 | E7 | Am | Em | Dm | C | F | Am | B7 | Em',
        lead: 'piano', intensity: 0.8
      }
    },
    order: ['Intro', 'Verse', 'Chorus', 'Interlude']
  },
  {
    name: '魔女宅急便',
    baseMidi: 58, bpm: 120, leadInst: 'piano', arpInst: 'guitar', drumStyle: 'folk',
    sections: {
      Pick: { melody: '0 0 0 0_ 3_ |', chords: '', intensity: 0.5 },
      A: {
        melody:
          "1' 0_ 3_ 7 0_ 3_ | 6 5_ 4_ 5 0_ 1_ | 2_ 4_ 6_ 1'_ 7_ 5_ 3_ 2_ | 3-~ 3 0_ 3_ | " +
          "1' 0_ 3_ 7 0_ 3_ | 6 5_ 4_ 5 0_ 3_ | 2_ 4_ 6_ 1'_ 2'_ 3'_ 7_ 5_ | 6-~ 6 0_ 3_ | " +
          "1' 0_ 3_ 7 0_ 3_ | 6 5_ 4_ 5 0_ 1_ | 2_ 4_ 6_ 1'_ 7_ 5_ 3_ 2_ | 3-~ 3 0_ 3_ | " +
          "1' 0_ 3_ 7 0_ 3_ | 6 5_ 4_ 5 0_ 3_ | 2_ 4_ 6_ 1'_ 2'_ 3'_ 7_ 5_ | 6-~ 6 6_ 7_ |",
        chords: 'Gm | Dm | Cm | D | Gm | Dm | Cm,D | Gm | Gm | Dm | Cm | D | Gm | Dm | Cm,D | Gm'
      },
      B: {
        melody:
          "1'_ 1'_ 1'_ 1'_ 1'_ 7_ 6_ 7_ | 5-~ 5 0_ 4= 5= | 6_ 6_ 6_ 6_ 6_ 5_ 4_ 5_ | 3-~ 3 0_ 3_ | " +
          "#1_ 2_ 4_ 6_ 5. 4_ | #2_ 3_ 5_ 7_ 2'_ 1'_ 7_ 1'_ | 3'. 2'_ 3'_ 6. | 0 0 0 0_ 3_ |",
        chords: 'Eb | F | Cm | D | G7 | Cm | D7 | Gm'
      },
      End: {
        melody:
          "1' 0_ 3_ 7 0_ 3_ | 6 5_ 4_ 5 0_ 1_ | 2_ 4_ 6_ 1'_ 7_ 5_ 3_ 2_ | 3-~ 3 0_ 3_ | " +
          "1' 0_ 3_ 7 0_ 3_ | 6 5_ 4_ 5 0_ 3_ | 2_ 4_ 6_ 1'_ 2'_ 3'_ 7_ 5_ | 6-~ 6 0 |",
        chords: 'Gm | Dm | Cm | D | Gm | Dm | Cm,D | Gm'
      }
    },
    order: [
      { sec: 'Pick', intensity: 0.4, drums: 'none' },
      { sec: 'A',    lead: 'piano', intensity: 0.9 },
      { sec: 'B',    lead: 'flute', intensity: 1.0 },
      { sec: 'End',  lead: 'piano', intensity: 0.85 }
    ]
  },
  {
    name: '龙猫',
    baseMidi: 63, bpm: 86, leadInst: 'ocarina', arpInst: 'piano', drumStyle: 'ballad',
    sections: {
      Pick: { melody: '0 0 0 3,_ 5,_ |', chords: '', intensity: 0.4 },
      A: {
        melody:
          "6, 6,_ 7,_ 5, 3,_ 5,_ | 6, 6,_ 2_ 7, 7,_ 2_ | 3_ 3_ 3_ 5_ #4_ 3_ 2_ 1_ | 7, 6,_ 3_ 7, 3,_ 5,_ | " +
          "6, 6,_ 7,_ 5, 3,_ 5,_ | 6, 6,_ 2_ 7, 7,_ 2_ | 3_ 3_ 3_ 5_ #4_ 3_ 7,_ 3,_ | 5,-- 3,_ 5,_ |",
        chords: 'Cm | Fm | G7 | Cm | Cm | Fm | G7 | Eb'
      },
      A2: {
        melody:
          "6, 6,_ 7,_ 5, 3,_ 5,_ | 6, 6,_ 2_ 7, 7,_ 2_ | 3_ 3_ 3_ 5_ #4_ 3_ 2_ 1_ | 7, 6,_ 3_ 7, 3,_ 5,_ | " +
          "6, 6,_ 7,_ 5, 3,_ 5,_ | 6, 6,_ 2_ 7, 7,_ 2_ | 3_ 3_ 3_ 5_ #4_ 3_ 7,_ 3,_ | 5,-- 0 |",
        chords: 'Cm | Fm | G7 | Cm | Cm | Fm | G7 | Eb'
      },
      B: {
        melody:
          "4,_ 1_ 1_ 4,_ 1- | 0_ 4,_ 4,_ 1_ 1 7,_ 6,_ | 7,_ 1_ 7,_ 6,_ 5,- | 0 0 0 0 | " +
          "4,_ 1_ 1_ 4,_ 1- | 0_ 4,_ 4,_ 1_ 1 7,_ 6,_ | 7,_ 1_ 2_ 5,_~ 5,_ 3,_~ 3,_ 2,_ | 3,-- 3,_ 5,_ |",
        chords: 'Ab | Bb | Eb | Cm | Ab | Bb | G7 | Cm'
      },
      End: {
        melody:
          "6, 6,_ 7,_ 5, 3,_ 5,_ | 6, 6,_ 2_ 7, 7,_ 2_ | 3_ 3_ 3_ 5_ #4_ 3_ 2_ 1_ | 7, 6,_ 3_ 7, 3,_ 5,_ | " +
          "6, 6,_ 7,_ 5, 3,_ 5,_ | 6, 6,_ 2_ 7, 7,_ 2_ | 3_ 3_ 3_ 5_ #4_ 3_ 7,_ 3,_ | 5,- 0 3,_ 5,_ | " +
          "6,- 6, 7, | 5,- 3, 5, | 6,- 6, 2 | 7,-- 0 |",
        chords: 'Cm | Fm | G7 | Cm | Cm | Fm | G7 | Eb | Cm | Gm | Fm | G'
      }
    },
    order: [
      { sec: 'Pick', intensity: 0.4, drums: 'none' },
      { sec: 'A',    lead: 'ocarina', intensity: 0.8 },
      { sec: 'A2',   lead: 'ocarina', intensity: 0.9 },
      { sec: 'B',    lead: 'flute',   intensity: 0.95 },
      { sec: 'End',  lead: 'ocarina', intensity: 0.8 }
    ]
  },
  {
    name: '猫的报恩',
    baseMidi: 60, bpm: 126, leadInst: 'flute', arpInst: 'guitar', drumStyle: 'folk',
    sections: {
      Pick: { melody: '0 0_ 5,_ 6,_ 1_ 1_ 2_ |', chords: '', intensity: 0.5 },
      A: {
        melody:
          "3 6_ 5_~ 5_ 3_ 2_ 1_ | 1. 1_ 2_ 1_ 7,_ 1_ | 4 6,_ 1_~ 1_ 3_~ 3_ 2_~ | 2. 2_ 3_ 2_ #1_ 2_ | " +
          "5 7,_ 2_~ 2_ 3_ 2_ 1_~ | 1. 1_ 2_ 1_ 7,_ 1_ |",
        chords: 'C | Am | F | Dm,G | G7 | C'
      },
      A_e1: { melody: "4 6,_ 1_~ 1_ 6,_~ 6,_ 5,_~ | 5,. 5,_ 6,_ 1_ 1_ 2_ |", chords: 'F | G' },
      A_e2: { melody: "4 6,_ 1_~ 1_ 2_~ 2_ 1_~ |", chords: 'F,G' },
      B: {
        melody:
          "1. 3_ 4_ 3_ 2_ 3_ | 4 3_ 2_~ 2_ 3_~ 3_ 4_~ | 4. 4_ 5_ 4_ 5_ 4_ | 3 2_ 1_~ 1_ 2_~ 2_ 3_~ | " +
          "3. 3_ 3_ 2_ 1_ 3_ | 3 2_ 2_~ 2_ #1_ 1_~ 1_ 2_~ | 2. 2_ 2_ 3_ #4_ 2_ | 6 5_ 5_~ 5_ #4_ 4_ 5_~ | 5. 3_ 4_ 3_ 4_ 5_ |",
        chords: 'C | Dm | G7 | C | Am | A7 | D7 | G | G7'
      },
      C: {
        melody:
          "5. 3_ 4_ 3_ 4_ 5_~ | 5. 5_ 6_ 5_ 6_ 7_ | 1' 3_ 3_~ 3_ 6_~ 6_ 5_~ | 5- 0_ 1_ 2_ 1_ | " +
          "4 3_ 2_~ 2_ 1_~ 1_ 1 | 4 3_ 2_~ 2_ 1_~ 1_ 1_ 1_ |",
        chords: 'C | G/B | Am | Em | F | Dm'
      },
      C_e1: { melody: "2 6,_ 1_~ 1_ 3_~ 3_ 5_~ | 5 0_ 3_ 4_ 3_ 4_ 5_~ |", chords: 'Dm | G' },
      C_e2: {
        melody:
          "2 6,_ 1_~ 1_ 2_~ 2_ 1_~ | 1- 0_ 1_ 2_ 1_ | 4 3_ 2_~ 2_ 1_~ 1_ 1 | " +
          "4 3_ 2_~ 2_ 1_~ 1_ 1_ 1_ | 2 6,_ 1_~ 1_ 2_~ 2_ 1_~ | 1- 0 0 |",
        chords: 'G7 | C | F | Dm | G7 | C'
      }
    },
    order: ['Pick', 'A', 'A_e1', 'A', 'A_e2', 'B', 'C', 'C_e1', 'C', 'C_e2']
  },
  {
    name: '幽灵公主',
    baseMidi: 66, bpm: 78, leadInst: 'erhu', arpInst: 'harp', drumStyle: 'epic',
    sections: {
      A: {
        melody:
          "6,_ 3_ 3_ 2_ | 3. 5_ | 2-~ | 2- | 6,_ 3_ 3_ 2_ | 3. 3_ | 5-~ | 5 3_ 5_ | " +
          "6_ 6_ 6_ 6_ | 6. 6_ | 5 2 | 3- | 2_ 2_ 2_ 3_ | 2 6, | 3-~ | 3- | " +
          "6,_ 3_ 3_ 2_ | 3. 5_ | 2-~ | 2- | 6,_ 3_ 3_ 2_ | 3_ 3 3_ | 5-~ | 5 3_ 5_ | " +
          "6_ 6_ 6_ 6_ | 6. 6_ | 5 2 | 3- | 2_ 2_ 2_ 3_ | 2_ 6, 1_ | 1-~ | 1- |",
        chords: 'D#m | A#m | G#m | G#m | D#m | A#m | C# | C# | D#m | B | C# | A#m | G#m | D#m | A#m | A#m | D#m | A#m | G#m | G#m | D#m | A#m | C# | C# | D#m | B | C# | A#m | G#m | F# | F# | F#'
      },
      B: {
        melody:
          "6_ 6_ 6_ 7_ | 6. 6_ | 1' 7 | 3- | 2 5 | 3 2_ 3_ | 7_ 7_ 7_ 1'_ | 7. 5_ | " +
          "1' 7 | 3. 3_ | 6 5_ 4_ | 5-~ | 5 3_ 5_ | 6 1' | 7_ 3 5_ | 6-~ | 6 3_ 5_ | " +
          "6 1' | 7_ 3 5_ | 6-~ | 6- |",
        chords: 'D#m | B | F# | A#m | G#m | C# | B | C# | F# | A#m | D#m | C# | C# | D#m | A#7 | D#m | D#m | B | C# | D#m | D#m'
      }
    },
    order: [
      { sec: 'A', lead: 'erhu',    intensity: 0.85 },
      { sec: 'B', lead: 'strings', intensity: 1.0 }
    ]
  },
  {
    name: '超越时空的思念',
    baseMidi: 60, bpm: 76, leadInst: 'erhu', harmInst: 'piano', arpInst: 'piano', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:  "0 0 0 | 2'- 7 | 5-- | 3- 7 5~ | 5- 0 0 | 0 0_ 1_ 7 5 | 2'- 3'- | 3 3,_ 5,_ |",
        harmony: "0 1'_ 7 5 | 3-- | 1 7, 5, | 3,--- | 0 1' 7 5 | 3--- | 3--- | 3 0 |",
        chords:  'Am | Em | F | C | Am | Em | E7 | Am',
        lead: 'erhu', harm: 'piano', intensity: 0.65, drums: 'none'
      },
      A: {
        melody:
          "6, 6,_ 1_ 2 3_ 5_ | 3 2_ 1_ 6, 3_ 2_ | 6, 3_ 2_ 6, 5, | 3,-- 3,_ 5,_ | " +
          "6, 6,_ 1_ 2 3_ 5_ | 3 2_ 1_ 6, 3_ 2_ | 6, 3_ 2_ 6, 5, | 6,-- 3,_ 5,_ |",
        chords: 'Am | F | Dm | Em | Am | F | Em | Am'
      },
      B: {
        melody:
          "6 6_ 5_ 6 7_ 5_ | 6 5_ 2_ 3 3_ 5_ | 6. 5_ 6_ 1'_ 7_ 5_ | 3-- 3_ 5_ | " +
          "6. 5_ 6 7_ 5_ | 6 5_ 2_ 3 3_ 2_ | 6, 3_ 2_ 6, 5, | 6,-- 3_ 5_ | " +
          "6 6_ 5_ 6 7_ 5_ | 6 5_ 2_ 3 3_ 5_ | 6 6_ 5_ 6_ 1'_ 7_ 5_ | 3-- 3_ 5_ | " +
          "6 6_ 5_ 6 7_ 5_ | 6 5_ 2_ 3 3_ 2_ | 6, 3_ 2_ 6, 5, | 6,-- 3_ 2_ | 6, 3_ 2_ 6, 5, | 6,--- |",
        chords: 'F | G | Am | Em | F | G | Am | Am | F | G | Am | Em | F | G | Em | Am | Em | Am'
      }
    },
    order: [
      'Intro',
      { sec: 'A', lead: 'erhu', intensity: 0.85 },
      { sec: 'B', lead: 'erhu', intensity: 1.0 }
    ]
  },
  {
    name: '大鱼',
    baseMidi: 61, bpm: 74, leadInst: 'flute', harmInst: 'piano', arpInst: 'piano', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:
          "3'_ 2'_ 3'_ 6'_ 3'_ 2'_ 3'_ 7'_ | 3'_ 2'_ 3'_ 1''_ 7' 5' | 2'=>3'_ 2'_ 3'_ 6'_ 2'=>3'_ 2'_ 3'_ 7'_ | 5'-- 0 | " +
          "3'_ 2'_ 3'_ 6'_ 3'_ 2'_ 3'_ 7'_ | 3'_ 2'_ 3'_ 1''_ 7' 5' | 2'_ 3'_ 6 2'_ 3'_ 6_ 5_ | 6-- 0 |",
        chords: 'Bbm | Gb | Ab | Fm | Bbm | Gb | Ab | Bbm',
        lead: 'piano', intensity: 0.65, drums: 'none'
      },
      A: {
        melody:
          "6,_ 1_ 1_ 2_ 2_ 3_ 3_ 5= 6= | 5. 3_ 2 0 | 6,_ 1_ 1_ 2_ 2_ 3_ 3_ | 6, 5, 0 0 | " +
          "6,_ 1_ 1_ 2_ 2_ 3_ 3_ 5= 6= | 5. 3_ 2 0 | 2_ 3_ 6, 2_ 3_ 6,_ 5,_ | 6, 0 0 6,_ 1_ | " +
          "2. 1_ 6, 6,_ 1_ | 2. 1_ 2>3_ 3_ 5_ | 6 6_ 5_ 3_ 2_ 1 | 2 3 0 6,_ 1_ | " +
          "2. 1_ 6,_ 0_ 6,_ 1_ | 2 1 2>3- | 2_ 3_ 6, 2_ 3_ 6,_ 5,_ | 6, 0 0 3_ 5_ |",
        chords: 'Bbm | Fm | Gb | Db | Bbm | Fm | Ebm | Bbm | Gb | Ab | Fm | Bbm | Ebm | F | Ebm | Bbm',
        lead: 'flute', intensity: 0.85
      },
      B: {
        melody:
          "1'. 7_ 3 3_ 2_ | 1 1_ 2_ 3 3_ 2_ | 1 6_ 1'_ 7_ 6_ 5_ 2_ | 3- 0 3_ 5_ | " +
          "1'. 7_ 3 3_ 2_ | 1 1_ 2_ 3- | 2_ 3_ 6, 2_ 3_ 6,_ 5,_ | 6,- 0 0 |",
        chords: 'Gb | Ab | Fm | Bbm | Gb | Ab | Ebm | Bbm',
        lead: 'flute', intensity: 1.0
      },
      Bridge: {
        melody:
          "6, 7, 1. 2_ | 5--- | 5- 5 2 | 6,-- 3 | 7,- 5- | 3--- | 3--- | 0 3_ 5_ | " +
          "6- 0 5 | 3 0 0 3_ 5_ | 6- 0 7 | 1'-- 6_ 3'_ | 2' 6_ 3'_ 2' 7 | 7- 1'- | 2'_ 3'_ 6 2'_ 3'_ 6 | 5 6-- |",
        harmony:
          "0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | " +
          "6 7_ 5_ 6- | 6 5 3- | 0 7_ 5_ 6 7 | 1'-- 6_ 7_ | 1'- 2'- | 7 5 3 0 | 2'_ 3'_ 6 2'_ 3'_ 6 | 5 6-- |",
        chords: 'Gb | Ab | Fm | Bbm | Ebm | F | F | F | Bbm | Fm | Gb | Db | Ebm | Fm | Gb | Bbm',
        lead: 'flute', harm: 'strings', intensity: 1.0
      },
      OutroArp: {
        melody:
          "3'_ 2'= 3'= 6'= 3'= 2'= 6= 3'= 7= 2'= 3'= 6'= 3'= 2'= 7= | 3'= 1'= 2'= 3'= 1''= 3'= 2'= 1'= 3'_ 2'= 3'= 7'= 3'= 2'= 1'= | " +
          "3'= 6= 2'= 3'= 6'= 3'= 2'= 6= 3'= 7= 2'= 3'= 7'= 3'= 2'= 1'= | 3'= 1'= 2'= 3'= 1''= 3'= 2'= 1'= 7'= 3'= 2'= 1'= 6'= 3'= 2'= 1'= | " +
          "3'= 6= 7= 1'= 3'= 1'= 7= 6= 3'= 6= 7= 1'= 2'= 1'= 7= 6= | 1'= 3= 6= 7= 1'= 7= 6= 3= 6 2' | 2'_ 3'_ 6 2'_ 3'_ 6_ 5_ | 6 0 0 0 |",
        chords: 'Bbm | Gb | Ab | Fm | Gb | Ebm | Ab | Bbm',
        lead: 'piano', intensity: 0.65, drums: 'none'
      }
    },
    order: ['Intro', 'A', 'B', 'Bridge', 'OutroArp']
  },
  {
    name: 'Eyes on Me',
    baseMidi: 60, bpm: 76, leadInst: 'piano', arpInst: 'piano', drumStyle: 'ballad',
    sections: {
      Pick: { melody: '0_ 5,_ |', chords: '', intensity: 0.5 },
      A1: {
        melody:
          "1 2 3 5_ 3_~ | 3--- | 2_ 3_ 1- 6,_ 1_~ | 1_ 2. 2 0_ 5,_ | " +
          "1 2 3 5_ 7_~ | 7--- | 7_ 1'_ 6. 5_ 6_ 5_~ | 5-- 0_ 5,_ | " +
          "1'. 1'_ 7 6_ 6_~ | 6_ 5. 0_ 3_ 5_ | 6. 6_ 5 4 | 4_ 2_ 3- 0_ 3_ | " +
          "3 2_ 3_ 4 3_ 2_~ | 2_ 1. 1_ 0_ 6,_ 1_~ | 1- 0_ 2_ 3_ 5_ | 2-- 0_ 5,_ |",
        chords: 'C | Em | F | G | C | Em | Am | G | F | C | Dm | Em | Am | F | Dm | G',
        intensity: 0.8
      },
      A2: {
        melody:
          "1 2 3 5_ 3_~ | 3--- | 2_ 3_ 1- 6,_ 1_~ | 2-- 0_ 5,_ | " +
          "1 2 3 5_ 7_~ | 7--- | 7_ 1'_ 6. 5_ 6_ 5_~ | 5-- 0_ 5,_ | " +
          "1'. 1'_ 7 6_ 6_~ | 6_ 5. 0_ 3_ 5_ | 6. 6_ 5_ 4_ 1_ 3_~ | 3_ 2_ 2- 0_ 5,_ | " +
          "1 2 2_ 3_ 4_ 5_~ | 5- 0_ 5_ 4_ 1_ | 3-- 2_ 1_~ | 1--- |",
        chords: 'C | Em | F | G | C | Em | Am | G | F | C | Dm | G | F | G | G7 | C',
        intensity: 0.9
      },
      B: {
        melody:
          "0 0 1_. 3= 3_ 5_ | 7. 6_ 6-~ | 6 0 6_. 7= 7_ 1'_ | 6. 5_ 5-~ | 5 0 0_ 3_ 3_ 4_ | " +
          "5. 4_ 4-~ | 4 0 4_. 5= 5_ 6_ | 6. 5_ 5-~ | 5 0_ 1_ 1_. 3= 3_ 5_ | " +
          "7. 6_ 6-~ | 6 0_ 4_ 6_. 7= 7_ 1'_ | 7. 5_ 5 7 | 6-- 0_ 5_ | " +
          "5_ 4_ 1'_ 4_ 4 0_ 1= 2= | 3. 3_ 3_ 2_ 1_ 7,_ | 2-- 2_ 1_~ | 1---~ | 1 0 0 3'_ 5'_ |",
        chords: 'C | Am | Dm | G | C | F | Dm | C | C | Am | F | G | Am | F | C | G | C | C',
        intensity: 1.0
      },
      Solo: {
        melody:
          "6'- 6'_ 7'_ 6'_ 5'_ | 5'_ 3'_ 3' 2'_. 1'= 1' | 6 1'_ 3'_ 2'_ 1'_ 6 | 6_ 3'_ 3'. 0_ 3'_ 5'_ | " +
          "6'- 6'_ 3''_ 2''_ 1''_ | 2''_ 5'_ 5'- 4'_ 3'_ | 5'- 5'_ 4'_ 3'_ 1'_ | 1'_ 2'_ 2'-- | 2' 0 0 0_ 5,_ |",
        chords: 'F | C | Am | Em | F | G | C | G | G7',
        lead: 'flute', intensity: 0.9
      }
    },
    order: ['Pick', 'A1', 'A2', 'B', 'Solo']
  },
  {
    name: 'Melodies of Life',
    baseMidi: 52, bpm: 78, leadInst: 'piano', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody: "1' 7 6. 4= 5= | 6_ 5_ 4_ 5_~ 5~ 5= 3= 6= 7= | 1'_ 7_ 1'_ 3'_ 4' 6'_ 3'_ | 2'- 1'_ 7= 6=~ 6_ 5_ | 3_ 1_~ 1- | 3' 1' 1'- 0_ 5_ |",
        chords: 'E | A | C#m | B | E | E',
        lead: 'piano', intensity: 0.65, drums: 'none'
      },
      A: {
        melody:
          "3' 3'_ 2'_ 1' 1'_ 7_ | 6_~ 7_ 1'_ 2'_ 5. 5_ | 6_ 7_ 1'_ 6_ 6_ 5_ 1'_ 3'_ | 4'_ 3'_ 1'_~ 3'_ 2'. 3'_ | " +
          "5'~ 5'_ 6'_ 5'_ 4'_~ 4'_ 3'_ | 3'_ 2'_ 2'_ 3'_ 4'- | 3'= 2'= 1'_ 1'_ 5= | 6= 1' 1'= 2'._ | 3'_ 4'_ 2'-- | 2'-- 0_ 5_ |",
        chords: 'E | B | C#m | A | E | F#m | C#m | A | B | B',
        intensity: 0.85
      },
      A2: {
        melody:
          "3' 3'_ 2'_ 1' 1'_ 7_ | 6_ 7_ 1'_ 2'_ 5. 5_ | 6_ 7_ 1'_ 6_ 6_ 5_ 1'_ 3'_ | 4'_ 3'_ 1'_ 3'_ 2'. 3'_ | " +
          "5'~ 5'_ 6'_ 5'_ 4'_~ 4'_ 3'_ | 3'_ 2'_ 2'_ 3'_ 4'- | 3'= 2'= 1'_~ 1'_ 5= 6= | 1'_~ 1'= 2'= 3'= 2'= | 1'--- |",
        chords: 'E | B | C#m | A | E | F#m | A | B | E',
        intensity: 0.9
      },
      B: {
        melody:
          "0- 4'_ 3'_ 2'_ 1'_ | 7_ 1'= 2'=~ 2'-- | 0. 3'_ 5'_ 4'_ 3'_ 2'_ | 2'= 3'= 4'_~ 4'-- | " +
          "4' 3' 2'- | 0_ 3'_ 4'_ 3'_ 2'_ | 1'_ 7_ 1'_ | 3'-- 5_ 4_ | 2-- 0_ 5_ | " +
          "1' 2'_ 3'_ 7- | 7_ 1'_ 7_ 5_ 6- | 4'_ 3'_ 3'_ 2'_ 2'_ 1'_~ 1'_ 6_ | 7_ 1'_ 2'-- | " +
          "1' 2'_ 3'_ 5'~ 5'_ 7_ | 6--- | 4'._ 3'=~ 3'_ 3'= 2'= 2'- | 5'_ 4'_ 4'_ 3'_ 3'_ 2'_ 0= 3'_ 4'= | 5'--- | 0. 3'_ 4'. _3'=~ 3'_ 7= 2'= | 1'--- |",
        chords: 'A | B | G#m | C#m | F#m | B | E | G#m | B7 | E | B | C#m | B | E | A | F#m | B | E | B | E',
        lead: 'strings', intensity: 1.0
      }
    },
    order: ['Intro', 'A', 'A2', 'B']
  },
  {
    name: '绚烂无比',
    baseMidi: 65, bpm: 78, leadInst: 'flute', arpInst: 'harp', drumStyle: 'folk',
    sections: {
      Intro: {
        melody:
          "3'_ 4'_ 1''_ 2'_ 3'_ 7'_ 1'_ 5'_ | 6'_ 6_ 1'_ 5'. 7 | 3- 7- | 3- 0 2_ 3_ | " +
          "6, 3 2 7,_ 5,_ | 3. 4_ 3- | 6. 3= 6= 7. 2'_ | 1'7_ 1'= 7= 6 1'_ 2'_ | 3'--- | 3' 3 1'_ 7_ 6_ 5_ | 6---~ | 6--- |",
        chords: 'Dm | Bb | Am | Am | Gm | F | Dm | Am | Bb | C | Dm | Dm',
        lead: 'flute', intensity: 0.7, drums: 'none'
      },
      A: {
        melody:
          "6, 7,_ 1_ 7, 1_ 2_ | 3 4_ 3_ 2- | 3 2_ 1_ 7,- | 1 7,_ 6,_ 5,- | " +
          "6, 7,_ 1_ 7, 1_ 2_ | 3 4_ 3_ 2- | 3 2_ 1_ 7, 5, 6,~ | 6,--- |",
        chords: 'Dm | Gm | F | C | Dm | Gm | C | Dm',
        lead: 'flute', intensity: 0.85
      },
      B: {
        melody:
          "1'= 1'= 3'= 7'= 7= 3'= 6'= 6= 1'= 5'= 5= 7= 1_ 2_ | " +
          "3 5 2- | 3 2_ 1_ 6,_ 1_ 1_ 2_ | 3 5 2 1_ 7,_ | 6,-- 1_ 2_ | " +
          "3 5 2- | 3 2_ 1_ 6,_ 1_ 1_ 2_ | 3 5 7 5 | 6--- | 6 6 5 4 | 3--- | " +
          "3 5 3 7, | 6,_ 1_ 1-- | 1 3 2 1 | 2_ 3_ 5,-- | 5, 3 7 5 | 6-- 5t 6t 7t |",
        chords: 'C | Gm | Dm | Bb | Dm | Gm | Dm | C | Dm | Bb | A | Dm | Bb | C | Am | Gm | A7',
        lead: 'piano', intensity: 1.0
      },
      Solo: {
        melody:
          "1'_ 7 7_ 1'_ 2'_ 3'= 2'= 3' | 0_ 3'_ 6't 5't 3't 4't 5't 6't 7't 1''t 2''t | 3''- 3''_ 3''_ 4''_ 3''= 4''= | " +
          "3'' 5''_ 5'' 4''_ 3''_ 4''= 5''= | 4''_ 3''= 4''= 3''_ 2''= 3''= 2''_ 1''= 7'= 7'= 6'= 0 | " +
          "4'= 2'= 3'= 4'= 5'= 3'= 4'= 5'= 6'= 4'= 5'= 6'= 7'= 5'= 6'= 7'= | 2''_ 3''= 4''= 2''_ 3''= 4''= 5''_ 6''_ 7''_ 1'''_ | 7''- 6' 2'' | 3''_ 6'_ 2''_ 7' 1''_ 7'_ | 6'---~ | 6'--- |",
        chords: 'Dm | Am | Bb | F | Gm | Dm | Bb | C | Dm | Dm',
        lead: 'violin', intensity: 1.0
      }
    },
    order: ['Intro', 'A', 'A', 'B', 'Solo']
  },

  {
    name: '挥剑问情',
    baseMidi: 60, bpm: 76, leadInst: 'flute', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Pick: {
        melody: '0 3_ 2_ |',
        chords: '',
        lead: 'flute', intensity: 0.5, drums: 'none'
      },
      A: {
        melody:
          "3 3_~ 2_ | 3 3_~ 2_ | 3_~ 6_ 5_~ 3_ | 2 1_~ 2_ | " +
          "3 3_~ 2_ | 3 3_~ 2_ | 3_~ 1'_ 6_~ 5_ | 3 3_~ 5_ | " +
          "6 6_~ 1'_ | 6 5_~ 3_ | 2-~ | 2 1_~ 2_ | " +
          "3 3_~ 5_ | 3 3_~ 1_ | 2-~ | 2 3_~ 2_ |",
        chords: 'Am | Am | Am | G | C | Em | Am,Em | Em | Am | Am | Dm | G | C | Am | Dm | Em'
      },
      B: {
        melody:
          "3 3_~ 2_ | 3 3_~ 2_ | 3_ 6_ 5_ 3_ | 2 3_ 5_ | " +
          "6. 1'_ | 6. 1'_ | 5_~ 6_ 1'_~ 7_ | 6_~ 5_ 3_~ 5_ | " +
          "6-~ | 6 3_~ 5_ | 6-~ | 6 3_~ 5_ | " +
          "6_ 1'_ 6~ | 6- | 5- | 3 5 |",
        chords: 'Am | Am | Am | G | F | Am | F,G | C,Em | Am | Am | F | G | Am | Am | Em | Em'
      },
      C: {
        melody:
          "6. 1'_ | 5 3 | 2- | 5 2 | 3. 6_ | 5 2 | 3- | 2 3_~ 2_ | " +
          "1-~ | 1 2_~ 1_ | 6, 1 | 2 3 | 5 6 | 3. 1_ | 2- | 3 5 |",
        chords: 'F | C | Dm | G | Am | G | Em | Dm | F | C | Am | Dm,Em | Em,F | C | Dm | Em'
      },
      D: {
        melody:
          "6. 1'_ | 5 3 | 2- | 5 2 | 3. 6_ | 5 3 | 5- | 6 1' | " +
          "2'- | 6- | 5- | 6 1' | 3' 2' |  1'_ | 5 6-~ | 6- | " +
          "6-~ | 6-~ | 6-~ | 6- |",
        chords: 'F | C | Dm | G | Am | Em | G | Am | Dm | Am | G | Am | C | Em,Am | Am | Am | Dm | F | Am'
      }
    },
    order: [
      'Pick',
      { sec: 'A', lead: 'flute',   intensity: 0.8 },
      { sec: 'B', lead: 'erhu',    intensity: 0.9 },
      { sec: 'C', lead: 'erhu', intensity: 0.95 },
      { sec: 'D', lead: 'strings',    intensity: 1.0 }
    ]
  },

  {
    name: '风姿花传',
    baseMidi: 63, bpm: 80, leadInst: 'erhu', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Pick: {
        melody: '3_ 5_ |',
        chords: '',
        lead: 'piano', intensity: 0.45, drums: 'none'
      },
      Intro: {
        melody:
          "6-- 5_ 6_ | 3--- | 2. 1_ 2_ 3_ 1 | 6,-- 3_ 5_ | 6-- 5_ 6_ | " +
          "3--- | 2. 1_ 2_ 3_ 1 | 6,-- 5, | 6,---~ | 6,-- 5,_ 5,_ |",
        chords: 'Cm | Gm | Fm,Cm | Cm | Cm | Gm | Fm,Eb | Ab,Bb | Cm | Cm,Gm',
        lead: 'piano', intensity: 0.65, drums: 'none'
      },
      A: {
        melody:
          "6,-- 1_ 1_ | 2-- 1_ 2_ | 3 3_ 2_ 3_ 5_ 6_ 5_ | 3-- 2_ 1_ | 2- 0_ 2_ 2_ 1_ | 2-- 2_ 1_ | " +
          "1 1~ 6,_ 1_ 6,_~ 5,_~ | 5,-- 5,_ 5,_ | 6,- 0_ 1_ 1_ 1_ | 2-- 1_ 2_ | 3 3_ 2_ 3_ 5_ 6_ 5_ | " +
          "3-- 2_ 1_ | 2- 0_ 2_ 2_ 1_ | 2-- 2_ 1_ | 2 2_ 1_ 2_ 3_ 5_ 5_~ | 5---~ |",
        chords:
          'Cm | Fm | Eb | Gm,Eb | Fm | Bb | Cm,Gm | Gm | Cm | Fm | Eb | Gm,Eb | Fm | Fm,Bb | Fm,Bb | Bb'
      },
      PickB: {
        melody: '5-- 3_ 5_ |',
        chords: 'Bb'
      },
      B: {
        melody:
          "6 6 1'_ 6_ 5_ 3_~ | 3-- 3_ 5_ | 6 6 1'_ 6_ 5_ 3_~ | 3-- 3_ 5_ | 2- 0_ 2_ 2_ 3_ | " +
          "1-- 6,_ 1_ | 2 0_ 2_ 2_ 3_ 5_ 5_~ | 5---~ | 5-- 3 | 5-- 1' | 6-- 6_ 5_ | " +
          "6. 1'_ 1' 6_ 5_ | 5-- 3 | 5-- 1' | 6-- 6_ 5_ | 6_ 6_ 1' 5_ 6_ 3_ 2_ |",
        chords:
          'Cm | Eb | Cm | Gm | Fm | Ab | Fm,Bb | Bb | Eb | Eb | Cm | Ab,Cm | Eb | Eb | Cm | Ab,Bb'
      },
      Interlude: {
        melody:
          "1-- 5 | 6-- 5 | 3--- | 2. 1_ 2_ 3_ 1 | 6,--- | 5,-- 6, | 1-- 6,_ 1_ | " +
          "2. 1_ 2_ 3_ 5~ | 5-- 3_ 5_ | 6. 1'_ 2'_ 1'_ 2' | 3'- 2'_ 3'_ 1' | " +
          "6- 5 3_ 5_ | 6-- 5 | 6--- | 6-- 5,_ 5,_ |",
        chords:
          'Cm,Gm | Cm | Gm | Fm,Eb | Cm | Bb,Ab | Cm | Fm,Bb | Bb | Ab,Bb | Eb,Cm | Cm,Gm | Ab,Bb | Cm | Cm,Gm',
        lead: 'piano', intensity: 0.75, drums: 'none'
      },
      End2Bridge: {
        melody:
          "1-- 5, | 6,- 0_ 1_ 1_ 1_ | 2-- 1_ 2_ | 3 3_ 2_ 3_ 5_ 6_ 5_ | 3-- 1 | " +
          "2- 0_ 2_ 2_ 1_ | 2-- 2_ 1_ | 2 2_ 1_ 2_ 3_ 5 | 5-- 3_ 5_ |",
        chords: 'Cm,Gm | Cm | Fm | Eb | Gm,Eb | Fm | Bb | Fm,Bb | Bb',
        lead: 'piano', intensity: 0.8, drums: 'none'
      },
      C: {
        melody:
          "6 6 1'_ 6_ 5_ 3_~ | 3-- 3_ 5_ | 6 6 1'_ 6_ 5_ 3_~ | 3-- 3_ 5_ | " +
          "2- 0_ 2_ 2_ 3_ | 1-- 6,_ 1_ | 2 0_ 2_ 2_ 3_ 5 | 5--- |",
        chords: 'Cm | Eb | Cm | Gm | Fm | Ab | Fm,Bb | Bb'
      },
      TagStart: {
        melody: '5-- 3 |',
        chords: 'Eb'
      },
      TagLoop: {
        melody: "5-- 1' | 6-- 6_ 5_ | 6. 1'_ 1' 6_ 5_ | 5-- 3 | 5-- 1' | 6-- 6_ 5_ |",
        chords: 'Eb | Cm | Ab,Cm | Eb | Eb | Cm'
      },
      End3: {
        melody: "6_ 6_ 1' 5_ 6_ 3_ 2_ | 1-- 3 |",
        chords: 'Ab,Bb | Eb'
      },
      End4: {
        melody: "6_ 6_ 1' 2'_ 2'_ 1' | 1'-- 5 |",
        chords: 'Ab,Bb | Eb,Gm'
      },
      Outro: {
        melody:
          "6-- 5_ 6_ | 3--- | 2. 1_ 2_ 3_ 1 | 6,-- 5, | 6,--- | 6,-- 5, | 6,--- | 6,--- |",
        chords: 'Cm | Gm | Fm,Eb | Ab,Bb | Cm | Ab,Bb | Cm | Cm',
        lead: 'piano', intensity: 0.6, drums: 'none'
      }
    },
    order: [
      'Pick',
      'Intro',
      { sec: 'A',        lead: 'erhu',    intensity: 0.85 },
      { sec: 'PickB',    lead: 'erhu',    intensity: 0.9 },
      { sec: 'B',        lead: 'erhu',    intensity: 1.0 },
      'Interlude',
      { sec: 'A',        lead: 'flute',   intensity: 0.9 },
      { sec: 'PickB',    lead: 'flute',   intensity: 0.95 },
      { sec: 'B',        lead: 'strings', intensity: 1.0 },
      'End2Bridge',
      { sec: 'C',        lead: 'erhu',    intensity: 0.95 },
      { sec: 'TagStart', lead: 'erhu',    intensity: 1.0 },
      { sec: 'TagLoop',  lead: 'erhu',    intensity: 1.0 },
      { sec: 'End3',     lead: 'erhu',    intensity: 1.0 },
      { sec: 'TagLoop',  lead: 'strings', intensity: 1.0 },
      { sec: 'End4',     lead: 'strings', intensity: 1.0 },
      'Outro'
    ]
  },

  {
    name: '蝶恋',
    baseMidi: 60, bpm: 74, leadInst: 'erhu', harmInst: 'piano', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:
          "5, 6,-- | 1-- 2_ 1_ | 3-- 5,_ 6,_ | 2- 3 2_ 1_ | 6,---~ | 6,--- |",
        harmony:
          "0--- | 0--- | 0--- | 0--- | 6_ 6_ 6_ 5_ 5_ 3_ 3_ 2_ | 2_ 1_ 1_ 6,_ 6,- |",
        chords: 'Am | C | Em | Dm,Em | Am | Am',
        lead: 'piano', harm: 'piano', intensity: 0.6, drums: 'none'
      },
      A: {
        melody:
          "3_ 3_ 3_ 2_ 3- | 2_ 3_ 2_ 2_ 6, 6,_ 7,_ | 1 2_ 1_ 7, 6,_ 5,_ | 6,-- 6, | " +
          "3_ 3_ 3_ 2_ 3. 6_ | 5_ 6_ 5_ 5_ 2 2_ 3_ | 4 5_ 4_ 3 2_ 1_ | 3--- |",
        chords: 'Am | Dm,Am | F,Em | Am | Am | G | F,C | Em'
      },
      B: {
        melody:
          "6 7_ 6_ 5. 3_ | 5-- 3_ 5_ | 2 6_ 5_ 3 2_ 3_ | 3--- | " +
          "2 6_ 6_~ 6- | 1 6_ 6_~ 6 6_ 7_ | 1' 7_ 6_ 7. 5_ | 3-- 0_ 3_ |",
        chords: 'Am,Em | C | Dm,Em | Em | Dm | F | Am,G | Em'
      },
      B2: {
        melody:
          "6 7_ 6_ 5. 3_ | 5-- 3_ 5_ | 6 7_ 6_ 7 6_ 7_ | 3--- | " +
          "2 6_ 6_~ 6- | 1 6_ 6_~ 6 6_ 7_ | 1' 7_ 6_ 7. 5_ | 6--- |",
        chords: 'Am,Em | C | Am,Em | Em | Dm | F | Am,G | Am'
      }
    },
    order: [
      'Intro',
      { sec: 'A',  lead: 'erhu',  intensity: 0.85 },
      { sec: 'B',  lead: 'erhu',  intensity: 0.95 },
      { sec: 'B2', lead: 'flute', intensity: 1.0 }
    ]
  },

  {
    name: '英雄的黎明',
    baseMidi: 62, bpm: 84, leadInst: 'strings', arpInst: 'harp', drumStyle: 'epic',
    sections: {
      IntroD: {
        melody:
          "6, 3- 2 | 1_ 6,_ 6,- 6,_ 7,_ | 1 1_ 2_ 3 5 | 3_ 2_ 6,-- | " +
          "5, 2- 5, | 1_ 6,_ 6,-- | 5, 2- 5, | 1_ 6,_ 6,-- |",
        chords: 'Bm | Bm | D | Bm | A | Bm | A | Bm',
        lead: 'flute', intensity: 0.7, drums: 'none'
      },
      MainG: {
        melody:
          "2 6- 5 | 4_ 2_ 2- 2_ 3_ | 4 4_ 5_ 6 1' | 6_ 5_ 2-- | " +
          "1 5- 1 | 2_ 4_ 6-- | 1 5- 1 | 4_ 2_ 2-- | " +
          "0 6 1' 2' | 6 5_ 6_ 4- | 5_ 6_ 2 4 5_ 6_ | 4 2-- |",
        chords: 'Em | Em | G | Em | D | Em | D | Em | Em | G | Em | Em',
        lead: 'strings', intensity: 0.85
      },
      MainA: {
        melody:
          "3 7- 6 | 5_ 3_ 3- 3_ #4_ | 5. 6_ 7 2' | 7_ 6_ 3-- | " +
          "2 6- 2 | 3_ 5_ 7-- | 2 6- 2 | 5_ 3_ 3-- | " +
          "0 7 2' 3' | 7 6_ 7_ 5 3 | 6_ 7_ 3 5 6_ 7_ | 5_ 3_ 3-- | " +
          "0 3_ #4_ 5 3 | 2--- |",
        chords: 'F#m | F#m | A | F#m | E | F#m | E | F#m | F#m | A,F#m | F#m | F#m | F#m | E',
        lead: 'strings', intensity: 0.95
      },
      BridgeStr: {
        melody:
          "0 2_ 3_ 4 2 | 5-- 5 | 6---~ | 6- 0_ 6,_ 7,_ #1_ | " +
          "2t #1t 2t 2--~ | 2--- |",
        chords: 'Em | D | Em | B7 | Em | Em',
        lead: 'strings', intensity: 0.78, drums: 'none'
      },
      BridgePluck: {
        melody:
          "2- 6- | 6 1' 6- | 2- 4- | 5_ 6_ 4_ 2_ 2- | " +
          "6- 1'- | 6- 2'- | 1' 6_ 1'_ 6 5 | 6--- | " +
          "2- 6- | 6 2'_ 1'_ 6- | 2- 4- | 5_ 6_ 4_ 2_ 2- |",
        chords: 'Em | Em | Em | Am,Em | G | Em | D,G | Em | Em | Em | Em | Am,Em',
        lead: 'guitar', intensity: 0.85
      },
      ClimaxC: {
        melody:
          "5 2'- 1' | b7_ 5_ 5- 5_ 6_ | b7. 1'_ 2' 4' | 2'_ 1'_ 5-- | " +
          "4 1'- 4 | 5_ b7_ 2' 5- | 4 1'- 4 | b7_ 5_ 5-- | " +
          "0 2' 4' 5' | 2' 1'_ 2'_ b7- | 1'_ 2'_ 5 b7 1'_ 2'_ | b7_ 5_ 5-- | " +
          "0 1' 4'- | 2'--- | 0 1' 4'- | 2'- 2'- | 2'---~ | 2' 0 0 0 |",
        chords: 'Am | Am | C | Am | G | Am | G | Am | Am | C | Am | Am | G | Am | G | Em | Am | Am',
        lead: 'strings', intensity: 1.0
      }
    },
    order: [
      'IntroD',
      'MainG',
      'MainA',
      'BridgeStr',
      'BridgePluck',
      'ClimaxC'
    ]
  },

  {
    name: '独酌',
    baseMidi: 60, bpm: 74, leadInst: 'erhu', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:
          "6,_ 3,_ 7,_ 1_ 5 7, | 5,_ 3,_ 7,_ 1_ 5 7, | 1 7,_ 1_ 3 1 | #5,. 2_~ 2- | 6- 7 3 | " +
          "1'- 7 1' | 6--- | 7--- | 6,_ 3,_ 7,_ 1_~ 1- | 6,_ 3,_ 2_ 3_~ 3- |",
        chords: 'Am | Em | C | E7 | Am,Em | Am | Am | E | Am | E',
        lead: 'piano', intensity: 0.65, drums: 'none'
      },
      Verse: {
        melody:
          "0 1'_ 1' 7_ 6_ 1'_ | 7_ 3 5_~ 5 0_ 5_ | 6- 0_ 1'_ 6_ 5_~ | 3_ 3_~ 3- 0_ 5_ | 6 1' 2' 1'_ 2'_ | " +
          "3'_ 2'_ 1'_ 7_ 1' 6_ 1'_ | 2'. 1'_ 7 6_~ 5_~ | 5_ 6_~ 6- 0_ 3_ | 1'- 0_ 7_ 6_ 1'_ | 7. 3_ 5 0_ 5_ | " +
          "6- 0_ 1'_ 6 | 5_ 3_~ 3- 0_ 5_ | 6 1' 2' 1'_ 2'_ | 3'_ 2'_ 1'_~ 7_ 1' 6_ 1'_ | 2'. 1'_ 7 6_ 5_~ | 5_ 6_~ 6- 0 |",
        chords: 'Am | Em | F | C | Dm | Am | G,Em | Am | F,Am | Em | Dm | Em | Dm | Am | G | Am',
        lead: 'erhu', intensity: 0.85
      },
      PickChorus: {
        melody: "0 0 0 1'_ 2'_ |",
        chords: 'Am'
      },
      Chorus: {
        melody:
          "3'. 3'_ 2' 0_ 2'_ | 3' 2'_~ 1'_ 1' 0_ 7_ | 6. 1'_ 1' 0_ 1'_ | 3'. 4'_ 2' 1'_ 2'_ | " +
          "3'. 3'_ 2' 0_ 5'_ | 5' 4' 3' 0_ 4'_ | 4'- 0_ 3'_ 2'_ 1'_ |",
        chords: 'C | G,Em | F | C,G | Am | C,F | Dm'
      },
      End1: {
        melody: "2'- 0_ 5_ 1' | 6 6-- |",
        chords: 'G | Am'
      },
      Interlude: {
        melody:
          "6,_ 3,_ 7,_ 5. 7 | 6_ 3'_ 2'_ 1'_ 7 5_ 2_ | 3--- | 6_ 7_ 1'_ 2'_ 7 1'_ 2'_ | 3'-- 2'_ 3'_ | " +
          "4'_ 3'_ 2'_ 1'_ 7 4'_ 2'_ | 3'-- 5'_ 1'_ | 2'_ 1'_ 7_ 6_ #5 1'_ 7_ | 6--- | 7. 6_~ 6- |",
        chords: 'Am | F,G | Em | Am,G | C | Dm,G | C | Dm,E7 | Am | E7,Am',
        lead: 'flute', intensity: 0.78, drums: 'none'
      },
      End3: {
        melody: "2'- 0_ 5_ 1' | 1'>6 6- 0_ 1'_ |",
        chords: 'G | Am'
      },
      Coda: {
        melody:
          "7. 3_ 5 0_ 5_ | 6 1' 2' 1'_ 2'_ | 3'-- 1'_ 2'_ | 3'. 4'_~ 2'_ 2'. | " +
          "7 5' 1' 0_ 1'_ | 1'- 0_ 7_ 7 | 6>7 6-- |",
        chords: 'Em | Dm | C | G | G,C | F,E | Am',
        lead: 'erhu', intensity: 0.92
      },
      Outro: {
        melody: "7. #1'_~ 1'- | 4,- 5, 7, | 6,--- |",
        chords: 'E | F,G | Am',
        lead: 'piano', intensity: 0.6, drums: 'none'
      }
    },
    order: [
      'Intro',
      'Verse',
      { sec: 'PickChorus', lead: 'strings', intensity: 0.9 },
      { sec: 'Chorus',     lead: 'strings', intensity: 0.95 },
      { sec: 'End1',       lead: 'strings', intensity: 0.9 },
      'Interlude',
      { sec: 'PickChorus', lead: 'erhu',    intensity: 0.95 },
      { sec: 'Chorus',     lead: 'erhu',    intensity: 1.0 },
      { sec: 'End3',       lead: 'erhu',    intensity: 0.95 },
      'Coda',
      'Outro'
    ]
  },

  {
    name: '送别',
    baseMidi: 60, bpm: 74, leadInst: 'flute', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody: "5 3_ 5_ 1'. 7_ | 6 1' 5- | 5 2_ 3_ 4. 7,_ | 1--- |",
        chords: 'C | F,C | C,G7 | C',
        lead: 'piano', intensity: 0.6, drums: 'none'
      },
      A: {
        melody:
          "5 3_ 5_ 1'- | 6 1' 5- | 5 1_ 2_ 3 2_ 1_ | 2- 0 0 | " +
          "5 3_ 5_ 1'. 7_ | 6 1' 5- | 5 2_ 3_ 4. 7,_ | 1- 0 0 |",
        chords: 'C | F,C | C | G | C | F,C | C,G7 | C'
      },
      B: {
        melody:
          "6 1' 1'- | 7 6_ 7_ 1'- | 6_ 7_ 1'_ 6_ 6_ 5_ 3_ 1_ | 2- 0 0 | " +
          "5 3_ 5_ 1'. 7_ | 6 1' 5- | 5 2_ 3_ 4. 7,_ | 1- 0 0 |",
        chords: 'F | G,C | F,C | G | C | F,C | C,G7 | C'
      }
    },
    order: [
      'Intro',
      { sec: 'A',     lead: 'harp',    intensity: 0.8 },
      { sec: 'B',     lead: 'harp',    intensity: 0.9 },
      { sec: 'A',     lead: 'musicbox', intensity: 0.78, drums: 'none' },
      { sec: 'B',     lead: 'strings',  intensity: 0.95 },
      { sec: 'Intro', lead: 'piano',    intensity: 0.55, drums: 'none' }
    ]
  },

  {
    name: '花间梦事',
    baseMidi: 62, bpm: 92, leadInst: 'flute', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Pick: {
        melody: '0_ 5,_ |',
        chords: '',
        lead: 'flute', intensity: 0.5, drums: 'none'
      },
      A7: {
        melody:
          "1_ 2_ 2_ 3_~ 3. 1_ | 2_ 5_ 5_ 2_~ 2. 2= 3= | 2_ 1_ 1_ 6,_~ 6, 6 | 5_ 5_ 3_ 2_~ 2. 5,_ | " +
          "1_ 2_ 2_ 3_~ 3. 1_ | 2_ 5_ 5_ 2_~ 2- | 3_ 5_ 6_ 3_~ 3 6 |",
        chords: 'D | A | Bm | F#m,A | D | A | F#m,Bm'
      },
      A8: {
        melody: '5. 6_ 7- |',
        chords: 'A'
      },
      B: {
        melody:
          "1'-~ 1'_ 3_ 2' | 7- 5 3 | 6 1 1 2 | 3--- | " +
          "1'-~ 1'_ 7_ 2'_ 1'_ | 7. 5_ 3 3_ 7_ | 6-- 6_ 2_ | 5 6 1' 2' | " +
          "1'-- 2' | 5-~ 5_ 2' 7_ | 7>1'-- 5_ 6_ | 6 5 6 1' | " +
          "2'. 3'_ 3'- | 2'. 1'_ 1' 6_ 5_ | 3 2- 1 | 2--- |",
        chords:
          'D,A | F#m | Bm,Em | F#m | D,A | F#m | Bm | G,A | D,A | A | D,Bm | G,D | A,F#m | Bm,A | A,D | A'
      },
      End1: {
        melody:
          "5 3- 5_ 1'_ | 6 5- 3_ 5_ | 6 1'- 2' | 3' 6 5- | " +
          "6 2'- 1' | 5-- 3_ 7_ | 6- 5 3 | 2-- 2_ 5,_ |",
        chords: 'F#m,D | Bm,A | G,A | D,A | Bm,D | A,F#m | Bm,F#m | A'
      },
      End2: {
        melody:
          "5. 1_ 2 1 | 3--- | 2. 3_ 3_ 2_ 3 | 2 1 6,- | " +
          "5. 3_ 2- | 5. 2_ 3 6 | 5. 6,_ 1 2 | 3- 2. 5,_ |",
        chords: 'D | F#m | Bm,F#m | D,Bm | A | A,Bm | G,A | F#m,A'
      },
      OutroEnd: {
        melody: "5--- | 5_ 2'_~ 2'- 3' | 1'--- |",
        chords: 'A | A | D',
        lead: 'flute', intensity: 0.7, drums: 'none'
      }
    },
    order: [
      'Pick',
      { sec: 'A7',   lead: 'flute',    intensity: 0.85 },
      { sec: 'A8',   lead: 'flute',    intensity: 0.85 },
      { sec: 'B',    lead: 'piano',    intensity: 0.9 },
      { sec: 'End1', lead: 'erhu',     intensity: 0.9 },
      { sec: 'A7',   lead: 'musicbox', intensity: 0.78, drums: 'none' },
      { sec: 'A8',   lead: 'musicbox', intensity: 0.78, drums: 'none' },
      { sec: 'B',    lead: 'strings',  intensity: 1.0 },
      { sec: 'End2', lead: 'flute',    intensity: 0.85 },
      { sec: 'A7',   lead: 'flute',    intensity: 0.85 },
      'OutroEnd'
    ]
  },

  {
    name: '情书',
    baseMidi: 62, bpm: 74, leadInst: 'flute', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Pick: {
        melody: '1_ 2_ |',
        chords: '',
        lead: 'piano', intensity: 0.55, drums: 'none'
      },
      Intro: {
        melody:
          "3 3_ 6_ 6_ 5_ 5_ 2_ | 5_ 3_ 3. 2_ 1_ 2_ | 3 3_ 6_ 6_ 5_ 5_ 2_ | 2_ 5_ 3- 6_ 1'_ | " +
          "2' 2'_ 3'_ 3'_ 2'_ 2'_ 6_ | 6_ 1'_ 1' 7 6_ 1'_ | 2' 2'_ 3'_ 3'_ 2'_ 2'_ 6_ | 1'- 7 5 | " +
          "6,_ 3,_ 1_ 3,_ 7,_ 3,_ 1~ | 1- 0 |",
        chords: 'Bm,A | D,A | Bm,A | A,Bm | Em,Bm | G,F#m | Em,Bm | G,A | G,D | D',
        lead: 'piano', intensity: 0.65, drums: 'none'
      },
      PickA: {
        melody: '1_ 2_ |',
        chords: ''
      },
      A: {
        melody:
          "3 3_ 6_ 6_ 5_ 5_ 2_ | 2_ 5_ 5- 1_ 2_ | 3 3_ 6_ 6_ 5_ 5_ 2_ | 2_ 5_ 3- 6_ 1'_ | " +
          "2' 2'_ 3'_ 3'_ 2'_ 2'_ 6_ | 6_ 1'_ 1'- 6_ 1'_ | 2' 2'_ 3'_ 3'_ 2'_ 2'_ 6_ | 6_ 1'_ 1'-- |",
        chords: 'Bm,A | A,D | Bm,A | A,Bm | Em,Bm | G,D | Em,Bm | D'
      },
      PickB: {
        melody: '0 0 0 3_ 5_ |',
        chords: 'D'
      },
      B: {
        melody:
          "6 6_ 6_ 6_ 5_ 5_ 7_ | 7_ 6_ 6- 6_ 7_ | 1' 1'_ 1'_ 1'_ 7_ 7_ 6_ | 6_ 5_ 5- 3_ 5_ | " +
          "6 6_ 6_ 6_ 5_ 5_ 7_ | 7_ 1'_ 6- 6_ 7_ | 1' 6_ 3'_ 2'_ 7_ 5_ 3_ |",
        chords: 'Bm,A | G,Bm | D,A | G,A | Bm,A | G,Bm | D,A'
      },
      End1: {
        melody: '7_ 6_ 6-- |',
        chords: 'Bm'
      },
      Interlude: {
        melody:
          "6,_ 3,_ 7,_ 1_ 5,_ 1_ 7,_ 5,_ | 3. 1_ 5 1 | 3'_ 3'_ 2'_ 2'_ 1'_ 1'_ 7_ 7_ | " +
          "1'_ 1'_ 2'_ 2'_ 7_ 5_ 1' | 1' 7 6 5 | 1' 7 5 6 | 0 3 5 1 | 2 5-- | " +
          "0 5 1 2 | 3 6--~ | 6-- |",
        chords: 'Bm,A | D | F#m,G | D,A | G,A | D,Bm | D | Em,A | A,D | Bm | Bm',
        lead: 'piano', intensity: 0.72, drums: 'none'
      },
      End2: {
        melody: '7_ 6_ 6-- |',
        chords: 'Bm'
      },
      Outro: {
        melody: "0 0 0 6_ 7_ | 1' 6_ 3'_ 2'_ 7_ 5_ 3'_ | 7_ 6_ 6- 0 |",
        chords: 'Bm | D,A | Bm',
        lead: 'piano', intensity: 0.62, drums: 'none'
      }
    },
    order: [
      'Pick',
      'Intro',
      { sec: 'PickA', lead: 'flute',   intensity: 0.8 },
      { sec: 'A',     lead: 'flute',   intensity: 0.85 },
      { sec: 'PickB', lead: 'strings', intensity: 0.9 },
      { sec: 'B',     lead: 'strings', intensity: 0.95 },
      { sec: 'End1',  lead: 'strings', intensity: 0.88 },
      'Interlude',
      { sec: 'PickA', lead: 'erhu',    intensity: 0.85 },
      { sec: 'A',     lead: 'erhu',    intensity: 0.9 },
      { sec: 'PickB', lead: 'strings', intensity: 0.95 },
      { sec: 'B',     lead: 'strings', intensity: 1.0 },
      { sec: 'End2',  lead: 'strings', intensity: 0.9 },
      'Outro'
    ]
  },

  {
    name: '星语心愿',
    baseMidi: 62, bpm: 72, leadInst: 'piano', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      A1: {
        melody:
          "6. 1'_ 7_ 6_ 5_ 6_ | 3-- 6_ 5_ | 6. 1'_ 7_ 1'= 7= 6_ 7_ | 1'-- 1'_ 2'_ | " +
          "3'_ 3'_ 3'_ 3'_ 2'- | 1'_ 7_ 6_ 7_ 5- | 6 1' 7 6_ 5_ | 6-- 0 |",
        chords: 'Bm | F#m | G,A | D | F#m,A | Bm,A | G,A | Bm',
        lead: 'piano', intensity: 0.72, drums: 'none'
      },
      RestBar: {
        melody: '0 0 0 0 |',
        chords: 'Bm',
        lead: 'piano', intensity: 0.55, drums: 'none'
      },
      A2: {
        melody:
          "6. 1'_ 7_ 6_ 5_ 6_~ | 6_ 3_~ 3- 6_ 5_ | 6. 1'_ 7_ 1'= 7= 6_ 7_ | 1'-- 1'_ 2'_ | " +
          "3'_ 3'_ 3'_ 3'_ 2'- | 1'_ 7_ 6_ 7_ 5- | 6 6_ 1'_ 7 5 | 0 6_ 1'_ 7 5 | 6---~ | 6-- 3_ 5_ |",
        chords: 'Bm | F#m | G,A | D | F#m,A | Bm,A | G,A | Em,A | Bm | Bm',
        lead: 'harp', intensity: 0.85
      },
      B: {
        melody:
          "6 3' 2'_. 1'= 7_ 1'_~ | 1'-- 1'_ 7_ | 6_ 6_ 6_ 6_ 5_ 5_ 6_ 3_~ | 3-- 3_ 5_ | " +
          "6 3' 2'_. 1'= 7_ 1'_~ | 1'-- 1'_ 7_ | 6. 6_ 5 7 | 6-- 3_ 5_ | " +
          "6 3' 2'_. 1'= 7_ 1'_~ | 1'-- 1'_ 7_ | 6. 6_ 5 7_ 6_ | 6---~ | 6-- 0 |",
        chords: 'Bm,F#m | D | G,F#m | F#m | Bm,F#m | D | Em,A | Bm | Bm,F#m | D | Em,A | Bm | Bm',
        lead: 'strings', intensity: 1.0
      }
    },
    order: [
      'A1',
      'RestBar',
      'A2',
      'B'
    ]
  },

  {
    name: '用爱将心偷',
    baseMidi: 62, bpm: 82, leadInst: 'erhu', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:
          "6,. 6,_ 3- | 2. 3_ 2- | 7,. 2_ 7,_ 6,_ 5, | 6,---~ | 6,--- |",
        chords: 'Bm | Bm,Em | A | Bm | Bm',
        lead: 'strings', intensity: 0.65, drums: 'none'
      },
      A1: {
        melody:
          "6,. 6,_ 2=>3- | 2_ 2=>3_ 2_~ 6,_ 1=>2- | 6,. 1_ 7,_ 7,=>6,_ 5, | 5,=>6,--- | " +
          "3. 3_ 3=>5- | 6_ 6=~ 7= 6_~ 3_ 2- | 3. 5_ #4_~ 3_ 2 | 3-- 3 |",
        chords: 'Bm | Em | D,A | Bm | F#m | Bm,Em | F#m,E | F#m'
      },
      B: {
        melody:
          "6-- 5_ 3_ | 5-- 3 | 6. 7_ 6 5_~ 3_~ | 3_ 1=>2_~ 2- 6, | " +
          "3-- 2_ 1_ | 2-- 6,_ 7,_ | 1. 2_ 1~ 6, | 7,--- |",
        chords: 'Bm | A,F#m | Bm,F#m | Em,Bm | F#m,D | Em,A | D,Bm | F#'
      },
      A2: {
        melody:
          "6,. 6,_ 2=>3- | 2_ 3_ 2_~ 6,_ 1=>2- | 6,. 1_ 7,_~ 6,_ 5, | 6,--- | " +
          "3. 3_ 3=>5- | 6_ 6=~ 7= 6_~ 3_ 2- | 3. 5_ #4_~ 3_ 2 | 2=>3--- | " +
          "3. 3_ 6. 7_ | 6. 3_ 2- |",
        chords: 'Bm | Em | D,A | Bm | F#m | Bm,Em | F#m,E | F#m | F#m,Bm | Bm,Em'
      },
      End1: {
        melody: "7,. 2_ 7,_ 6,_ 5, | 5,=>6,--- |",
        chords: 'A | Bm'
      },
      Interlude: {
        melody:
          "6,. 6,_ 3- | 2_ 3_ 2_ 6,_ 2- | 6,. 1_ 7,_ 6,_ 5, | 6,--- | " +
          "3. 3_ 5- | 6. 3_ 2- | 3. 5_ #4_ 3_ 2 | 3-- 3 |",
        chords: 'Bm | Em | D,A | Bm | F#m | Bm,Em | F#m,E | F#m',
        lead: 'piano', intensity: 0.72, drums: 'none'
      },
      End2: {
        melody: "7,. 2_ 7,_ 6,_ 5, | 5,>6,--- |",
        chords: 'A | Bm',
        lead: 'erhu', intensity: 0.75, drums: 'none'
      }
    },
    order: [
      'Intro',
      { sec: 'A1',   lead: 'erhu',    intensity: 0.85 },
      { sec: 'B',    lead: 'erhu', intensity: 0.95 },
      { sec: 'A2',   lead: 'strings',    intensity: 0.88 },
      { sec: 'End1', lead: 'strings',    intensity: 0.85 },
      'Interlude',
      { sec: 'B',    lead: 'erhu', intensity: 1.0 },
      { sec: 'A2',   lead: 'erhu', intensity: 0.95 },
      'End2'
    ]
  },

  {
    name: '画心',
    baseMidi: 64, bpm: 68, leadInst: 'erhu', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Pick: {
        melody: '5_ 3_ |',
        chords: '',
        lead: 'flute', intensity: 0.5, drums: 'none'
      },
      Intro1: {
        melody:
          "3 2_ 1_ 2 2_ 5_ | 3- 0 5_ 3_ | 3 2_ 1_ 2 5_ 6_ | 3- 0 5_ 3_ | " +
          "3 2_ 1_ 2 1_ 7,_ | 1_ 2_ 7,_ 5,_ 6, 3,_ 5,_ | 6, 6,_ 3_ 2_ 1_ 7, | 5,_ 6,_~ 6, 0 0 |",
        chords: 'C#m | G#m | C#m | G#m | C#m,B | A,C#m | A,G#m | C#m',
        lead: 'flute', intensity: 0.65, drums: 'none'
      },
      IntroCello: {
        melody:
          "7,- 7,_ 1_ 5,_ 6,_ | 2,_ 3,_ 1,_ 6,,.~ 6,,_ | 6,_ 3,_ 7, 7,_ 1_ 5,_ 6,_ | 2,_ 3,_ 1, 6,,.~ 6,,_ | " +
          "2,--- | 3, 7, 5, 3, | 4, 1 6, 4, | 3,-- |",
        chords: 'G#m,A | F#m,C#m | G#m,A | F#m,C#m | F#m | G#m | A | G#m',
        lead: 'strings', intensity: 0.72, drums: 'none'
      },
      PickA: {
        melody: '5,_ 5,_ |',
        chords: ''
      },
      Verse: {
        melody:
          "6, 6,= 6,=~ 1= 7,_ 6,_ 5, | 2,_. 3,=~ 3,- 3,_ 5,_ | 6, 6,= 6,=~ 1_ 7,_ 5,_ 1_ 2_~ | " +
          "2_ 3. 0 5_ 3_ | 3 2_ 1_ 2 1_ 7,_ | 1_ 2=~ 1_ 7,_ 5,_ 6, 3,_ 5,_ | " +
          "6, 6,_ 3_ 2_ 1_ 7, | 5,_. 6,=~ 6, 0_ 2,_ 3,_ 5,_ |",
        chords: 'C#m,B | F#m,G#m | A,B | E,G#m | C#m,B | A,C#m | F#m,G#m | C#m',
        lead: 'erhu', intensity: 0.82
      },
      Chorus1: {
        melody:
          "6, 6,_ 1_ 7,_ 6,_ 5,_ 6,_~ | 3,_~ 3,_ 3,- 3,_ 5,_ | 6, 6,_ 1_ 7,_ 5,_ 1_ 2_~ | " +
          "2_ 3_~ 3- 5_ 3_ | 3 2_ 1_ 2 1_ 7,_ | 1_ 1=~ 2= 7,_ 5,_ 6, 3,_ 5,_ | " +
          "6, 6,_ 3_ 2_ 1_ 7, | 5,_ 6,_~ 6,- 5_ 3_ | 3 2_ 1_ 2 2_ 5_~ | " +
          "3_ 3_~ 3- 5_ 3_ | 3 2_ 1_ 2_ 5_ 6 | 2_ 3_~ 3- 5_ 3_ | " +
          "3 2_ 1_ 2 1_ 7,_ | 1_ 2=~ 1_ 7,_ 5,_ 6, 3,_ 5,_ | 6, 6,_ 3_ 2_ 1_ 7, |",
        chords:
          'C#m,B | G#m | A,B | E,G#m | C#m,B | A,C#m | F#m,G#m | C#m | C#m,E | G#m | A,B | E,G#m | C#m,B | A,C#m | F#m,G#m',
        lead: 'erhu', intensity: 0.92
      },
      End1: {
        melody:
          "5,_ 6,_~ 6,-- | 2. 7,= 1= 2 7,_ 6,_ | 7,-- 1_ 2_ | 3---~ | 3-- 5,_ 5,_ |",
        chords: 'C#m | F#m,B | E | G#m | G#m',
        lead: 'erhu', intensity: 0.85
      },
      VocalizeLow: {
        melody:
          "0 3 2 1 | 2 7,_ 1_ 2 7, | 0 3 4 3 | 5-- 1_ 2_ | " +
          "0 3 2 1 | 0 7,_ 1_ 7, 3, | 0 6, 1 4 | 5--- |",
        chords: 'C#m | B | A | G#m | C#m | G#m | F#m | B',
        lead: 'flute', intensity: 0.85
      },
      VocalizeHigh: {
        melody:
          "0 3' 2' 1' | 7 1' 2' 7 | 0 3' 2' 1' | 2' 3' 4' 5' | " +
          "0 6' 5' 3' | 2' 1' 7 1' | 2'--- | 3'-- 4' |",
        chords: 'C#m | B | A | E,B | C#m | G#m | F#m | G#m',
        lead: 'celesta', intensity: 0.95
      },
      CelloSolo: {
        melody:
          "3'---~ | 3' 3,_ 5,_ | 6,. 1_ 7,_ 6,_ 5,_ 2,_ | 3,-- 3,_ 5,_ | " +
          "6, 6,_ 1_ 7,_ 5,_ 1_ 2_ | 3-- 5_ 3_ | 3 2_ 1_ 2 1_ 7,_ | " +
          "1_ 2= 1= 7,_ 5,_ 6, 3,_ 5,_ | 6, 6,_ 3,_ 2,_ 1,_ 7,_ 5,_ | 6,- 0_ 2,_ 3,_ 5,_ |",
        chords: 'C#m | C#m | C#m,B | G#m | A,B | E,G#m | C#m,B | A,C#m | F#m,G#m | C#m',
        lead: 'strings', intensity: 0.8, drums: 'none'
      },
      CodaVocal: {
        melody:
          "1= 2=~ 1= 7,_ 5,_ 6, 3,_ 5,_ | 6, 6,_ 3,_ 2,_ 1,_ 7, | 5,_ 6,_~ 6,-- |",
        chords: 'A,C#m | F#m,G#m | C#m',
        lead: 'erhu', intensity: 0.85, drums: 'none'
      },
      OutroPiano: {
        melody:
          "7,_. 6,= 7,_. 1= 2_. 1= 7,_. 6,= | 7,_. 6,= 7,_. 1= 2t 3t 2t 1t 7,t 6,t |",
        chords: 'G#m,A | G#m,C#m',
        lead: 'piano', intensity: 0.65, drums: 'none'
      },
      OutroFade: {
        melody:
          "0 3 2 1 | 7, 6, 3, 3, | 0 3 2 1 | 7, 1 2 7, | " +
          "0 3 2 1 | 7, 5, 6, 3, | 0 5, 3, 3, | 6, 6, 0 0 |",
        chords: 'C#m | A,C#m | C#m | G#m | C#m | F#m | G#m | C#m',
        lead: 'flute', intensity: 0.55, drums: 'none'
      }
    },
    order: [
      'Pick',
      'Intro1',
      'IntroCello',
      'PickA',
      'Verse',
      'Chorus1',
      'End1',
      'VocalizeLow',
      'VocalizeHigh',
      'CelloSolo',
      'CodaVocal',
      'OutroPiano',
      'OutroPiano',
      'OutroFade'
    ]
  },

  {
    name: '笑看风云',
    baseMidi: 64, bpm: 60, leadInst: 'flute', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      PickIntro: {
        melody: '5,= 6,= 1= 1=~ |',
        chords: '',
        lead: 'piano', intensity: 0.6, drums: 'none'
      },
      Intro: {
        melody:
          "1 5,= 6,= 1= 1=~ | 1 5,= 6,= 1= 1=~ | 1 1= 2= 3= 1= | 2 5= 6= 1'= 1'=~ | 1' 5= 6= 1'= 1'=~ | " +
          "1' 5= 6= 1'= 1'=~ | 1' 1'= 2'= 3'= 1'= | 2' 5= 6= 1'= 1'=~ | 1'-~ | 1'-~ | 1'-- |",
        chords: 'E | E | E | B | E | C#m | A | B | E | E | E',
        lead: 'piano', intensity: 0.72, drums: 'none'
      },
      PickA: {
        melody: '5,= 6,= 1= 2= |',
        chords: ''
      },
      A: {
        melody:
          "3 3= 2= 1= 2= | 6, 0_ 5,= 5,= | 6,_ 1_~ 1= 6,-~ 1= | 2 5,= 6,= 1= 2= | " +
          "3 3=~ 5= 3= 1'= | 6 0_ 5=~ 3= | 2_ 2=~ 1= 6,_. 3= | 2 5,= 6,= 1= 2= | " +
          "3 3= 2= 1= 2= | 6, 0_ 5,= 5,= | 6,_ 1_~ 1= 6,= 1= | 2 5,= 6,= 1= 2= | " +
          "3 3= 5= 3=~ 1'= | 6 0_ 5=~ 3= | 2_ 2= 3_ 2_. 6,= |",
        chords: 'E | C#m | A | B | E | C#m | F#m,B | B | E | C#m | A | B | E | C#m | F#m,B'
      },
      End1: {
        melody: '1- |',
        chords: 'E'
      },
      PickB: {
        melody: '0 0_ 3= 5= |',
        chords: 'E'
      },
      B: {
        melody:
          "1'= 1'= 1'=~ 6= 1'_. 6= | 5_ 3_ 0_ 3=~ 5= | 6= 6= 6= 1= 1_. 2= | 3 0_ 3=~ 5= | " +
          "6= 6= 6= 6= 6_. 6= | 5_ 3_ 0_ 3= 5= | 6= 6= 6= 3= 2_.~ 1= | 5-~ | 5- | " +
          "0 5,= 6,= 1= 2= | 3 3= 2= 1=~ 2= | 6, 0_ 5,= 5,= | 6,_ 1 6,_ | " +
          "2 5,= 6,= 1= 2= | 3 3= 5= 3=~ 1'= | 6 0_ 5=~ 3= | 2= 2= 3_ 2_. 6,= |",
        chords: 'A | E | F#m | G#m | C#m | E | F#m,B | B | B | B | E | C#m | A | B | E | C#m | F#m,B'
      },
      End2: {
        melody: '1- |',
        chords: 'E'
      },
      Interlude: {
        melody:
          "0 5,= 6,= 1= 1=~ | 1 5,= 6,= 1= 1=~ | 1 5,= 6,= 1= 1=~ | 1 1= 2= 3= 1= | 2 5= 6= 1'= 1'=~ | " +
          "1' 5= 6= 1'= 1'=~ | 1' 5= 6= 1'= 1'=~ | 1' 1'= 2'= 3'= 1'= | 2' 5= 6= 1'= 1'=~ | 1'-~ | 1'-- |",
        chords: 'E | E | E | E | B | E | C#m | A | B | E | E',
        lead: 'piano', intensity: 0.72, drums: 'none'
      },
      Outro: {
        melody:
          "1- | 0 5,= 6,= 1= 1=~ | 1 5,= 6,= 1= 1=~ | 1 5,= 6,= 1= 1=~ | 1 1= 2= 3= 1= | " +
          "2 5= 6= 1'= 1'=~ | 1' 5= 6= 1'= 1'=~ | 1' 5= 6= 1'= 1'=~ | 1' 1'= 2'= 3'= 1'= | " +
          "2'-~ | 2' 5= 6= 1'_ | 1'-~ | 1'- |",
        chords: 'E | E | E | E | E | B | E | C#m | A | B | B | E | E',
        lead: 'piano', intensity: 0.7, drums: 'none'
      }
    },
    order: [
      'PickIntro',
      'Intro',
      { sec: 'PickA', lead: 'musicbox',   intensity: 0.8 },
      { sec: 'A',     lead: 'musicbox',   intensity: 0.85 },
      { sec: 'End1',  lead: 'musicbox',   intensity: 0.85 },
      { sec: 'PickB', lead: 'strings', intensity: 0.9 },
      { sec: 'B',     lead: 'strings', intensity: 0.95 },
      { sec: 'End2',  lead: 'strings', intensity: 0.9 },
      'Interlude',
      { sec: 'PickA', lead: 'erhu',    intensity: 0.85 },
      { sec: 'A',     lead: 'erhu',    intensity: 0.9 },
      { sec: 'End1',  lead: 'erhu',    intensity: 0.9 },
      { sec: 'PickB', lead: 'strings', intensity: 0.95 },
      { sec: 'B',     lead: 'strings', intensity: 1.0 },
      'Outro'
    ]
  },

  {
    name: '追梦人',
    baseMidi: 65, bpm: 60, leadInst: 'erhu', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:
          "6,= 3= 2= 3= 1= 2= 7,= 1= 6,= 6,= 5,_~ 5, | " +
          "6,= 3= 2= 1= 7,= 1= 7,= 6,= 5,= 6,= 6,_ 6, | " +
          "6,= 3= 2= 3= 1= 2= 7,= 1= 6,= 6,= 5,_~ 5, | " +
          "6,= 3= 2= 1= 7,=~ 1=~ 7,=~ 6,=~ 5,= 6, 0_. 3= |",
        chords: 'Dm,C | Dm | Dm,C | Dm',
        lead: 'strings', intensity: 0.68, drums: 'none'
      },
      A: {
        melody:
          "6_ 6_ 6= 7= 1'= 7= 6= 5_ 5_ 6= 7= | 6_ 3_ 3_. 2= 3- | " +
          "5_ 5_ 5=~ 3= 2= 3= 5_ 6= 7= 1'_ 7= 6= | 7_ 5= 5= 5= 6= 7_ 6- | " +
          "7_ 7_ 1'_ 1'_ 2'_ 2'= 2'= 3'_ 2'= 3'= | 5'_ 5'=~ 3'= 3'_. 2'= 1'- | " +
          "3'_ 1'_ 2'_ 7_ 1'=~ 2'= 1'= 7= 6_ 1'_ |",
        chords: 'Dm,C | Am | C,Am | C,Dm | C,F | C,F | F,C'
      },
      End1: {
        melody: "7_ 5_ 5= 6= 7_ 6 0_. 3= |",
        chords: 'C,Dm'
      },
      End2: {
        melody: "7_ 5_ 5= 6= 7_ 6- |",
        chords: 'C,Dm'
      },
      B: {
        melody:
          "7_. 3= 7_ 2'=~ 1'= 7_. 7= 1'_ 2'_ | 1'_. 1'= 2'_ 3'_ 2'- | " +
          "3'_. 3'= 2'_ 1'_ 2' 5 | 1'_ 6= 1'= 1'_~ 2'=~ 1'= 7_ 0_. 3= |",
        chords: 'Am,C | F,C | F,C | Dm,C',
        lead: 'strings', intensity: 1.0
      },
      EndII: {
        melody:
          "7_ 5_ 5= 6= 7_ 6- | 3'_ 1'_ 2'_ 7_ 1'=~ 2'=~ 1'= 7= 6_ 1'_ | 7_ 5_ 5= 6= 7_ 6 0 |",
        chords: 'C,Dm | F,C | C,Dm',
        lead: 'strings', intensity: 0.78
      },
      Outro: {
        melody:
          "6,= 3= 2= 3= 1= 2= 7,= 1= 6,_ 6,= 5,_~ 5, | " +
          "6,= 3= 2= 1= 7,= 1= 7,= 6,= 5,= 6,_ 6,= 6, | " +
          "6,= 3= 2= 3= 1= 2= 7,= 1= 6,_ 6,= 5,=~ 5, | " +
          "6,= 3= 2= 1= 7,=~ 1=~ 7,=~ 6,=~ 5,= 6,- |",
        chords: 'Dm,C | Dm | Dm,C | Dm',
        lead: 'strings', intensity: 0.62, drums: 'none'
      }
    },
    order: [
      'Intro',
      { sec: 'A',    lead: 'harmonica',   intensity: 0.82 },
      { sec: 'End1', lead: 'harmonica',   intensity: 0.82 },
      { sec: 'A',    lead: 'erhu',    intensity: 0.88 },
      { sec: 'End2', lead: 'erhu',    intensity: 0.88 },
      'B',
      { sec: 'A',    lead: 'erhu',    intensity: 0.95 },
      { sec: 'End2', lead: 'erhu',    intensity: 0.92 },
      'EndII',
      'Outro'
    ]
  },

  {
    name: '痴情冢',
    baseMidi: 65, bpm: 74, leadInst: 'erhu', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:
          "6, 1_ 3_ 2 1_ 7,_ | 6, 6,_ 5,_ 3, 3,_ 5,_ | 6, 1 7, 5, | 6,-- 6,_ 1_ | 6,_ 5,_ 3, 6, 3, |",
        chords: 'Dm,C | Dm,Am | Bb,C | Dm | Am,Dm',
        lead: 'piano', intensity: 0.62, drums: 'none'
      },
      A: {
        melody:
          "6, 1_ 3_ 2 1_ 7,_ | 6, 6,_ 5,_ 3,- | 0_ 6,_ 7,_ 1_ 7, 5,_ 5,_~ | 5,_ 6,_~ 6,-- | " +
          "6, 1_ 3_ 2 1_ 2_ | 3 5_ 3_ 3- | 0_ 6,_ 7,_ 1_ 7, 6,_ 5,_~ | 5,_ 6,_~ 6,-- |",
        chords: 'Dm,C | Dm,Am | Bb,C | Dm | Dm,Gm | Am | Bb,C | Dm'
      },
      B: {
        melody:
          "6 5_ 6_ 3 2_ 1_ | 2 2_ 3_ 6,- | 2_ 3_ 1_ 6,_ 2 3_ 5_ | 3--- | " +
          "6 5_ 6_ 3 2_ 1_ | 2 2_ 3_ 6,- | 2_ 3_ 1_ 6,_ 5, 3,_ 5,_ | 6,--- |",
        chords: 'Dm,Am | Gm,Dm | Bb,C | Am | Dm,Am | Gm,Dm | Bb,C | Dm'
      },
      End1: {
        melody: '3, 7,_ 6,_ 2 3 |',
        chords: 'Am,Dm',
        lead: 'piano', intensity: 0.82, drums: 'none'
      },
      Outro: {
        melody:
          "6, 3,_ 5,_ 6,_ 5,_ 6,_ 7,_ | 6 5_ 6_ 3 2_ 1_ | 2 3 6,- | 2_ 3_ 1_ 6,_ 2 3_ 5_ | " +
          "3--- | 6 5_ 6_ 3 2_ 1_ | 2 2_ 3_ 1_ 7,_ 6, | 2_ 3_ 1_ 6,_ 5, 3,_ 5,_ | " +
          "6,---~ | 6,--- | 6,--- |",
        chords: 'Dm,Am | Dm,Am | Gm,Dm | Bb,C | Am | Dm,Am | Gm,Dm | Bb,C | Dm | Dm | Dm',
        lead: 'piano', intensity: 0.68, drums: 'none'
      }
    },
    order: [
      'Intro',
      { sec: 'A', lead: 'erhu',    intensity: 0.82 },
      { sec: 'B', lead: 'erhu', intensity: 0.95 },
      'End1',
      { sec: 'A', lead: 'strings',   intensity: 0.86 },
      { sec: 'B', lead: 'strings', intensity: 1.0 },
      { sec: 'B', lead: 'erhu',    intensity: 0.95 },
      'Outro'
    ]
  },

  {
    name: '那些年',
    baseMidi: 65, bpm: 76, leadInst: 'piano', arpInst: 'piano', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:
          "3- 2 4 | 3 1 b7,_ 1_ 2_ 3_ | 6,- 7, 1 | 4-- 5,= 6,= 1_ | 3--- | 2-- |",
        chords: 'F | F,Eb | Dm | Bb | Am | Gm',
        lead: 'piano', intensity: 0.68, drums: 'none'
      },
      PickA: {
        melody: '0= 1= 1= 2= |',
        chords: ''
      },
      Verse1: {
        melody:
          "3_ 3_ 3_ 4= 3=~ 3 0= 3= 2= 1= | 2_ 2_ 2_ 4= 3=~ 3 0_ 2_ | " +
          "1_ 7,= 1=~ 1_. 7,= 1_ 7,_ 6,_ 5,= 5,=~ | 5,- 0 0= 1= 2= 3= | " +
          "4 6,_ 1_ 7, 0_. 5,= | 3_ 4_ 3_ 2= 1= 0_ 1_ 7,_ 1_ | " +
          "4_ 3_ 2_ 1= 4=~ 4_ 3_ 2_ 1= 2=~ | 2- 0 0= 1= 1= 2= |",
        chords: 'F | C/E | Dm | Am | Bb | F/A | Gm | C',
        lead: 'flute', intensity: 0.82
      },
      Verse2: {
        melody:
          "3_ 3_ 3_ 4= 3=~ 3 0= 3= 2= 1= | 2_ 2_ 2_ 4= 3=~ 3 0_ 2_ | " +
          "1_ 7,= 1=~ 1_. 7,= 1_ 7,_ 1_ 6= 5=~ | 5- 5_ 4_ 3_ 5_ | " +
          "5_ 6_ 4_ 3= 2_~ 2 0= 2= 3= 4= | 4_ 5_ 3_ 2= 1_ 0_ 1_ 7,_ 1_ | " +
          "4_ 3_ 4_ 6,_ 1 7,_ 1_ | 1- 0 0 |",
        chords: 'F | C/E | Dm | Am | Bb | F/A | Gm,C | F',
        lead: 'erhu', intensity: 0.86
      },
      PreChorus: {
        melody:
          "4_ 4_ 4_ 4= 3=~ 3_. 7,_ 3_ 2_ | 2_ 1= 1= 0_. 1= 4_ 3_ 2_ 3_ | " +
          "4_ 3= 4= 0_ 6_ 6_ 7_ 5_ 4_ | 4_ 5= 3=~ 3- 0 | " +
          "6_ 6_ 6_ 6= #5=~ 5_ 6= 7= 0_. 3= | 7= 1'= 7=~ 7_ 5_ 1- | " +
          "4_ 3= 2=~ 2_ 1= 4= 4_ 3_ 4_ 5= 5=~ | 5--- |",
        chords: 'Bb | C | Am | Dm | Gm,A | Dm | Gm | C',
        lead: 'strings', intensity: 0.9
      },
      PickChorus: {
        melody: '0 0 0 0= 5= 5= 7= |',
        chords: 'C'
      },
      Chorus: {
        melody:
          "1'_ 1'= 1'=~ 5_ 5= 5=~ 5 0= 5= 5= 1'= | 2'_ 2'= 2'=~ 5_ 5= #5=~ 5 2'_ 3'_ | " +
          "2'=~ 1'= 1'= 1'= 0_. 7= 7_ 1'_ 7_ 5_ | 6_. 2'=~ 2'- 0= 2= 2= 3= | " +
          "4_ 3_ 4_ 6= 5=~ 5 0= 4= 3= 4= | 5_ 5_ 2'_ 7= 1'= 0_ 1'_ 7_ 5_ | " +
          "4_ 3= 4=~ 4= 5_. 6_ 3'_ 2'_ 1'= 2'=~ | 2'-- 0= 5= 5= 7= | " +
          "1'_ 1'= 1'=~ 5_ 5= 5=~ 5 0= 5= 5= 1'= | 2'_ 2'= 2'=~ 5_ 5= #5=~ 5 2'_ 3'_ | " +
          "2'_ 1'= 1'= 0_. 1'= 7_ 1'_ 7=~ 5= 5_ | 6_ 3'_ 3'- 0= 4= 4= 5= | " +
          "6_ 5_ 6= 1'= 7=~ 7 0= 7= 7= 6= | #5_ 5_ 3'_ 2'= 1'= 0_ 1'_ 7_ 5_ | " +
          "4_ 3= 4=~ 4= 5_. 6_ 3'_ 2'_ 1'= 2'=~ | 2 0_. 1'= 1' 7_ 1'_ |",
        chords: 'F | C,A7 | Dm | Am | Bb | F | Gm,C | C | F | C,A7 | Dm | Am | Bb | A7,Dm | Gm,C | C'
      },
      End2: {
        melody:
          "1'-- 0 | 1 1_ 3_ 2. 7,= 6,= | 5, 5,= 2_. 1- | 2. 4_ 3_~ #4_~ #5_ 5_~ 6_~ 7_ | " +
          "1'= 6= 3_ 1= 2= 3_ 4- | 1' 1'_ 3'_ 2'. 7,= 6,= | 5 5= 2'_. 1'- | " +
          "1' b7 b6_. 5= 5_. 4= | 5-- 0= 5= 5= 7= |",
        chords: 'F | Dm | Gm | C,A | Dm | Dm | Gm | Eb,Bb | C',
        lead: 'piano', intensity: 0.78, drums: 'none'
      },
      Outro: {
        melody:
          "1'--- | 3 1 b7,_ 1_ 2_ 3_ | 6,- 7, 1 | 4--- | 3- 2 4 | " +
          "3 1 b7,_ 1_ 2_ 3_ | 6,- 7, 1 | 4- 4,_ 5,_ 6,_ 1_ | 3- 2- | 1--- |",
        chords: 'F | F,Eb | Dm | Bb | F | F,Eb | Dm | Bb,C | Gm,C | F',
        lead: 'piano', intensity: 0.68, drums: 'none'
      }
    },
    order: [
      'Intro',
      { sec: 'PickA',      lead: 'flute',   intensity: 0.8 },
      'Verse1',
      'Verse2',
      'PreChorus',
      { sec: 'PickChorus', lead: 'strings', intensity: 0.95 },
      { sec: 'Chorus',     lead: 'strings', intensity: 1.0 },
      'End2',
      { sec: 'Chorus',     lead: 'erhu',    intensity: 1.0 },
      'Outro'
    ]
  },

  {
    name: '女儿情',
    baseMidi: 65, bpm: 72, leadInst: 'erhu', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Intro1: {
        melody:
          "0_ 5,= 5,= 5,_ 6,_ 6,_ 1_ 2_ 3_ | 5--- | " +
          "0_ 5,= 5,= 5,_ 6,_ 6,_ 1_ 2_ 3_ | 6,-- 1'_ 2'_ |",
        chords: 'C | C | C | Dm',
        lead: 'harp', intensity: 0.72, drums: 'none'
      },
      Intro2: {
        melody:
          "6. 1'_ 5 6_ 1'_ | 5. 6_ 3 5,_ 6,_ | 5. 2_ 3_ 2_ 2_ 6,_ | 1-- |",
        chords: 'Dm | Am | Gm,C | F',
        lead: 'strings', intensity: 0.78, drums: 'none'
      },
      PickA: {
        melody: '5,_ 6,_ |',
        chords: ''
      },
      A: {
        melody:
          "1. 2_ 3_~ 7,_ 6,=~ 7,=~ 5,_ | 6,-- 1_ 2_ | 3. 5_ 6_~ 1_ 2=~ 3=~ 4_ | 3-- 3_ 5_ | " +
          "6. 5_ 6 6,_ 3_ | 2. 1_ 2 3 | 5,.~ 6,_ 7,_~ 3 6,_ | 1--- |",
        chords: 'F,C | Dm | Am,Gm | Am | Dm | Gm,Am | C,Dm | F'
      },
      B: {
        melody:
          "0_ 5_ 5_ 6_ 1'_ 7 6=~ 5= | 6--- | 0_ 5_ 5_ 6_ 1'_ 7 6=~ 5= | 3-- 5,_ 6,_ |",
        chords: 'F,C | Dm | F,C | Am'
      },
      Interlude: {
        melody:
          "0_ 2= 2= 2_ 2_ 2_ 1_ 2_ 3_ | 2. 1_ 6,- | " +
          "0_ 2= 2= 2_ 2_ 2_ 1_ 2_ 3_ | 6,-- 1'_ 2'_ |",
        chords: 'Gm | Dm | Gm | Dm',
        lead: 'harp', intensity: 0.75, drums: 'none'
      },
      Ending: {
        melody:
          "1-- 3 | 5,. 6,_ 7,_ 3 6,_ | 1--- | 7,- 3 6, | 1--- |",
        chords: 'F | C,Dm | F | C,Dm | F',
        lead: 'erhu', intensity: 0.75, drums: 'none'
      }
    },
    order: [
      'Intro1',
      'Intro2',
      'PickA',
      { sec: 'A', lead: 'erhu',    intensity: 0.85 },
      { sec: 'B', lead: 'erhu', intensity: 0.98 },
      { sec: 'A', lead: 'erhu',   intensity: 0.9 },
      'Interlude',
      'Intro2',
      { sec: 'B', lead: 'strings',    intensity: 1.0 },
      { sec: 'A', lead: 'strings', intensity: 0.98 },
      'Ending'
    ]
  },

  {
    name: '五百年桑田沧海',
    baseMidi: 68, bpm: 60, leadInst: 'erhu', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:
          "5_ 3_~ 3 | 6_ 3_ 3 | 5_ 6_ 7_. 5= 6= | 7--- | ",
        chords: 'Ab | Fm | Eb,Fm | Cm',
        lead: 'strings', intensity: 0.72, drums: 'none'
      },
      A_13: {
        melody:
          "3_.~ 6,= 1_~ 7,=~ 6,= 3. 3= 3= | 6_.~ 7=~ 6=~ 7=~ 2=~ 4= 3- | " +
          "2= 2_ 3= 5= 4= 3=~ 2= 1.~ 3_ | 5,_. 6,= 7,=~ 6,=~ 7,=~ 2= 6,- |",
        chords: 'Fm | Fm,Cm | Bbm,Ab | Eb,Fm'
      },
      A_24: {
        melody:
          "3_.~ 6,= 1_~ 7,=~ 6,= 3. 3= 3= | 6_.~ 7=~ 6=~ 7=~ 2=~ 4= 3- | " +
          "6= 6_ 7= 6= 7= 3= 2= 1. 3_ | 5,_. 6,= 7,= 6,= 7,= 2= 6,. 3= 3= |",
        chords: 'Fm | Fm,Cm | Fm,Ab | Eb,Fm'
      },
      B: {
        melody:
          "5.~ 6_ 1'_. 1'= 7=~ 6=~ 5_ | 6-- 0_ 3= 3= | 5.~ 6_ 1'_. 1'= 7=~ 6=~ 5_ | 3=~ 2=~ 3_~ 3-- | " +
          "2= 2_ 3= 5= 4= 3=~ 2= 1.~ 3_ | 5,= 5,_ 6,= 7,= 6,= 7,= 2= 6,- | " +
          "3= 3_ 6,= 1_~ 7,=~ 6,= 3- | 6_ 6= 7= 6=~ 7=~ 2=~ 4= 3- | " +
          "0_ 2_ 1_ 3_ 0_ 2_ 1_ 7,_ | 0_ 7,= 6,= 5,_ 5, 6,_ | " +
          "7,_.~ 6,=~ 7,=~ 6,=~ 7,=~ 2= 6,-~ | 6,- |",
        chords: 'Ab,Eb | Fm | Ab,Eb | Cm | Bbm,Ab | Eb,Fm | Fm,Cm | Fm,Cm | Bbm,Eb | Eb,Fm | Eb,Fm | Fm'
      }
    },
    order: [
      { sec: 'Intro', lead: 'flute', intensity: 0.72, drums: 'none' },
      { sec: 'A_13',  lead: 'erhu',    intensity: 0.82 },
      { sec: 'A_24',  lead: 'erhu',    intensity: 0.88 },
      { sec: 'B',     lead: 'erhu', intensity: 0.98 },
      { sec: 'Intro', lead: 'harp',   intensity: 0.75, drums: 'none' },
      { sec: 'A_13',  lead: 'harmonica',   intensity: 0.88 },
      { sec: 'A_24',  lead: 'harmonica',    intensity: 0.92 },
      { sec: 'B',     lead: 'harmonica', intensity: 1.0 }
    ]
  },

  {
    name: '小幸运',
    baseMidi: 65, bpm: 76, leadInst: 'piano', arpInst: 'piano', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:
          "1_ 5_ 3'_ 1_ 5- | 2_ #4_ 1'_ 2_ 4- | 5,_ 7, 4_ 5,_ 7,- | 1_ 2= 3= 5_ 1_ 3- |",
        chords: 'F | G7 | C | F',
        lead: 'piano', intensity: 0.7, drums: 'none'
      },
      A1: {
        melody:
          "0_ 3_ 3_ 5_ 5_ 1'_ 1'_ 7_ | 7_ 6_ 3_ 6_~ 6- | 0_ 6_ 6_ 7_ 7_ 3'_ 3'_ 7_ | 7_ 5_ 3_ 5_~ 5- | " +
          "0_ 3_ 3_ 5_ 5_ 1'_ 1'_ 7_ | 7_ 6_ 3_ 6_~ 6 6_ 7_ | 0_ 6_ 7_ 3'_~ 3'_ 2'_ 1'~ | 1'--- |",
        chords: 'F | Dm | Am | C | F | Dm | Gm | C',
        lead: 'strings', intensity: 0.82
      },
      A2: {
        melody:
          "0_ 3_ 3_ 5_ 5_ 1'_ 1'_ 7_ | 7_ 6_ 3_ 6_~ 6- | 0_ 6_ 6_ 7_ 7_ 3'_ 3'_ 7_ | 7_ 5_ 3_ 5_~ 5- | " +
          "0_ 3_ 3_ 5_ 5_ 1'_ 1'_ 7_ | 7_ 1'_ 3'_ 6_ 0_ 6_ 1'_ 7_ | 0_ 6_ 7_ 3'_~ 3'_ 2'_ 1'_~ | 1'- 3'_ 2'= 1'= 1'_ 7_ |",
        chords: 'F | Dm | Am | C | F | Dm | Gm | C',
        lead: 'erhu', intensity: 0.85
      },
      PreChorus: {
        melody:
          "6_ 6_ 6_ 6_ 6_ 3'_~ 2'_ 2'_~ | 2'- 2'= 1'= 7=~ 7_ 6_ | 5_ 5_ 5_~ 3_ 5_ 2'_~ 1'_ 1'_~ | 1'_. 1'= 1' 1'_ 5_ 5_ 1_ | " +
          "3_ 2= 6=~ 6- 0_ 6_~ | 6_ 6_ 6= 6= 1'_~ 1'_ 6_ 1'_ 6_ | 1'_ 1'_ 1'_ 1'_ 3' 2'_ 2'_~ | 2'. 5_ 3'_ 2'= 1'= 1'_ 2'_ |",
        chords: 'Dm | Gm | C | F | Bb | Dm | Gm | C',
        lead: 'erhu', intensity: 0.9
      },
      Chorus: {
        melody:
          "3'_ 5_ 2'_ 3'_ 0_ 5_ 2'_ 3'_ | 0_ 2'_ 2'_ 3'= 4'= 4'_ 3'_ 2'_ 7_ | " +
          "1'_ 3_ 6_ 1'_ 0_ 3_ 6_ 7_ | 0_ 7_ 7_ 3'= 5'=~ 5'_ 3'_ 1'_ 7_ | " +
          "6_ 4'= 4'=~ 4' 0_ 5'_ 4'_ 3'_ | 5_ 3'= 3'=~ 3' 0_ 4'_ 3'_ 1'_ |",
        chords: 'F | C | Dm | Am | Bb | F'
      },
      End1: {
        melody: "#4= 2'= 2'=~ 2' 0_ 2'_ 1'_ 3'_ | 0_ 2'_~ 1'_ 3'_~ 3'_ 2'_~ 1'_ 1'_ |",
        chords: 'G7 | C'
      },
      End2: {
        melody:
          "#4= 2'= 2'=~ 2'-- | 0_ 3'_ 1'_ 1'_ 3'_. 2'=~ 2'_ 1'_~ | 1'- 3_ 4_ 5_ 3'_ | 2' 3_ 6_~ 6 0_ 7= 1'= | " +
          "2' 2'_ 2'= 1'= 2'= 3'= 4'= 3'= 4'= 5'= 4'= 5'= | 6'= 5'= 4'= 6'= 7'= 6'= 7'= 1''= 2''= 1''= 7'= 6'= 5' |",
        chords: 'G7 | F | C | Dm | Gm | C',
        lead: 'piano', intensity: 0.85, drums: 'none'
      },
      End3: {
        melody: "#4= 2'= 2'=~ 2'- 2'_~ 1'_~ | 1'--- |",
        chords: 'G7 | F'
      },
      Outro: {
        melody:
          "0_ 3'_ 1'_ 1'_ 3'_. 2'=~ 2'_ 1'_~ | 1'--- | 2_ #4_ 1'_ 2_ 4- | 5,_ 7,_ 4_ 5,_ 6, 7, | 1--- |",
        chords: 'F | C | G7 | C | F',
        lead: 'piano', intensity: 0.68, drums: 'none'
      }
    },
    order: [
      'Intro',
      'A1',
      'A2',
      'PreChorus',
      { sec: 'Chorus', lead: 'erhu', intensity: 1.0 },
      { sec: 'End1',   lead: 'erhu', intensity: 0.95 },
      { sec: 'Chorus', lead: 'strings', intensity: 1.0 },
      'End2',
      { sec: 'Chorus', lead: 'strings', intensity: 1.0 },
      { sec: 'End3',   lead: 'strings', intensity: 0.92 },
      'Outro'
    ]
  },

  {
    name: '爸爸的草鞋',
    baseMidi: 60, bpm: 84, leadInst: 'harmonica', arpInst: 'guitar', drumStyle: 'folk',
    sections: {
      Intro: {
        melody:
          "3_ 6,_ 1_ 6,_ | 3- | 5,_ 7,_ 3_ 7,_ | 5,- | 1_ 6,_ 2_ 6,_ | 3- | 5,_ 7,_ 2_ 7,_ | 3- | " +
          "6,_ 1 1_~ | 1 7,_ 6,_ | 1 7,~ | 7,- | 6,- | 6,_ 3,_ 1, | 2,-~ | 2,_ 3,_ 5,_ | " +
          "3,. 3,_ | 3- | 3_ 4_ 3_.~ | 3- | 3_ 2_ 1_. | 2_ 7,_ 5, | 6,-~ | 6,- |",
        chords:
          'Am | Am | Em | Em | Dm | Am | Em | Am | Am | Am | F | Em | Am | Am | Dm | G | Am | Am | Em | Em | F | G | Am | Am',
        lead: 'guitar', intensity: 0.72, drums: 'none'
      },
      A: {
        melody:
          "6, 6, | 6,_ 3. | 2_ 5, 7,_ | 6,- | 6, 3_ 2_ | 3 5_ 6_ | 5 2 | 3 2_ 3_ | " +
          "4 4 | 3_ 2 1_ | 2.~ 3_ | 7, 6,_ 7,_ | 1_ 1_ 1_ 7,_ | 2 5, | 0 6,_~ 7,_ | 6,-~ | 6,- |",
        chords: 'Am | Am | G | Am | Am | C | G | Em | F | Dm | G | Em | Am | G | Em | Am | Am'
      },
      B: {
        melody:
          "5. 5_ | 3 5 | 6 5 | 3- | 2. 2_ | 2 1_~ 2_ | 3 3_ 5_ | 3- | " +
          "5. 5_ | 3 5 | 6 6~ 7_ | 6~ 3 | 0_ 2 2_ | 2 1_~ 2_ | 3 6,_~ 5,_ | 6,- |",
        chords: 'C | C | Am | Em | Dm | Dm | C | Em | C | C | Am | Am | Dm | Dm | Em | Am'
      },
      Interlude: {
        melody:
          "6,- | 3 3 | 2_ 3 2_ | 1 6,_ 1_ | 2- | 1 6,_ 1_ | 2 7,_ 5,_ | 6,-~ | 6,- |",
        chords: 'Am | Em | Dm | Am | Dm | Am | G | Am | Am',
        lead: 'guitar', intensity: 0.75, drums: 'none'
      },
      CodaA: {
        melody:
          "6, 6, | 6,_ 3. | 2_ 5, 7,_ | 6,- | 6, 3_ 2_ | 3 5_ 6_ | 5 2 | 3 2_ 3_ | " +
          "4 4_ 4_ | 3_ 2 1_ | 2.~ 3_ | 7,- |",
        chords: 'Am | Am | G | Am | Am | C | G | Em | F | Dm | G | Em',
        lead: 'erhu', intensity: 0.92
      },
      CodaTag: {
        melody:
          "6,_ 6,_ 7,_ | 1_ 1_ 7,_ 6,_ | 2 5, | 0 6,_ 7,_ | 6,-~ | 6,- |",
        chords: 'Am | F | G | Em | Am | Am'
      }
    },
    order: [
      'Intro',
      { sec: 'A',       lead: 'harmonica', intensity: 0.85 },
      { sec: 'B',       lead: 'harmonica', intensity: 0.92 },
      'Interlude',
      { sec: 'A',       lead: 'strings',     intensity: 0.88 },
      { sec: 'B',       lead: 'strings',     intensity: 0.95 },
      'CodaA',
      { sec: 'CodaTag', lead: 'harmonica',      intensity: 0.95 },
      { sec: 'CodaTag', lead: 'harmonica', intensity: 0.75, drums: 'none' }
    ]
  },

  {
    name: '让我们荡起双桨',
    baseMidi: 63, bpm: 100, leadInst: 'harmonica', arpInst: 'harp', drumStyle: 'ballad',
    sections: {
      Intro: {
        melody:
          "0_ 1_ 2_ 3_ | 5 6 | 0_ 6,_ 1_ 2_ | 3 5 | 0_ 3,_ 5,_ 6,_ | 1 3 | " +
          "2_ 3= 2= 1_ 7,_ | 6, 6,_ 6,_ | 6,_ 0_ 6,_ 0_ | 6,_ |",
        chords: 'Eb | Bb,Cm | Cm | Eb | Cm | Eb | Fm,Gm | Cm | Cm | Cm',
        lead: 'piano', intensity: 0.72, drums: 'none'
      },
      PickA: {
        melody: '6,_ 1_ 2_ |',
        chords: 'Cm'
      },
      A: {
        melody:
          "3. 5_ | 3_~ 1_~ 2 | 6,- | 0_ 1_ 2_ 3_ | 5. 5_ | 5=>6~ 2 | 3-~ | 3 3_ 5_ | " +
          "6- | 5. 6_ | 1'_ 7= 6= | 5_~ 6_ 3 | 1_ 2_ | 3.~ 5_ | 1 6, | 1_ 2_ | 3_~ 6_ | 5-~ | 5 0 |",
        chords:
          'Eb | Eb,Bb | Cm | Eb | Bb | Cm,Gm | Gm | Eb | Cm | Ab,Cm | Ab,Fm | Cm,Eb | Eb | Eb | Cm | Fm,Bb | Cm | Gm | Gm'
      },
      B: {
        melody:
          "3- | 6. 6_ | 5_~ 4_ 3 | 2- | 3. 5_ | 6,_~ 1_ 2 | 0 1_ 2_ | 3 5_. 5= | 6~ 1' | 7_~ 6_~ 5_~ 3_ |",
        chords: 'Eb | Cm | Bb,Eb | Fm | Eb | Cm,Fm | Eb | Eb,Bb | Cm | Gm,Cm'
      },
      End12: {
        melody: '6- | 6- |',
        chords: 'Cm | Cm'
      },
      Interlude: {
        melody:
          "3_ 7= 6= 5= 4= 3= 2= | 3_ 5= 4= 3= 2= 1= 7,= | 1_ 3= 2= 1= 7,= 6,= 5,= | " +
          "6,_ 3= 3= 3_ 3_ | 6,_ 3'= 3'= 3'_ 3'_ | 6_ |",
        chords: 'Cm,Fm | Eb,Gm | Cm,Bb | Cm | Cm | Cm',
        drums: 'none'
      },
      End3: {
        melody: '6-~ | 6- |',
        chords: 'Cm | Cm',
        lead: 'strings', intensity: 0.78, drums: 'none'
      }
    },
    order: [
      'Intro',
      { sec: 'PickA',     lead: 'harmonica',    intensity: 0.82 },
      { sec: 'A',         lead: 'harmonica',    intensity: 0.85 },
      { sec: 'B',         lead: 'harmonica',    intensity: 0.92 },
      { sec: 'End12',     lead: 'harmonica',    intensity: 0.85 },
      { sec: 'Interlude', lead: 'strings',  intensity: 0.78, drums: 'none' },
      { sec: 'PickA',     lead: 'guitar', intensity: 0.82 },
      { sec: 'A',         lead: 'guitar', intensity: 0.85, drums: 'none' },
      { sec: 'B',         lead: 'guitar', intensity: 0.9,  drums: 'none' },
      { sec: 'End12',     lead: 'guitar', intensity: 0.8,  drums: 'none' },
      { sec: 'Interlude', lead: 'piano',    intensity: 0.78, drums: 'none' },
      { sec: 'PickA',     lead: 'strings',  intensity: 0.9 },
      { sec: 'A',         lead: 'strings',  intensity: 0.95 },
      { sec: 'B',         lead: 'strings',  intensity: 1.0 },
      'End3'
    ]
  }
];