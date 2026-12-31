// ============================================================
// 诡秘之主 × 宿命之环 — 三辑 36 首原创原声曲库与乐谱数据
// 第一辑 · 雾都与源堡（12首）
// 第二辑 · 特里尔与灾祸之城（12首）
// 第三辑 · 星空外神与诸神圣咏（12首）
// ============================================================
(function () {
  // ============ 基础乐谱（第一辑 12 首） ============
  const VOL1_SCORES = {
    night7: {
      chords: [
        [50, 53, 57], [45, 49, 52],
        [50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52],
        [50, 53, 57], [45, 49, 52],
        [50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52],
        [43, 46, 50], [45, 49, 52],
        [50, 53, 57], [45, 49, 52]
      ],
      bass: [38, 33, 38, 34, 31, 33, 38, 33, 38, 34, 36, 33, 31, 33, 38, 33],
      riff: [0, 2, 1, 2, 3, 2, 1, 0, 2, 3, 1, 2, 0, 1, 2, 1],
      barMelodies: {
        0: { 8: 74, 12: 77 },
        1: { 0: 76, 8: 73, 14: 69 },
        2: { 0: 74, 6: 77, 10: 76, 14: 74 },
        3: { 0: 70, 6: 74, 12: 72 },
        4: { 0: 67, 6: 70, 10: 74, 14: 72 },
        5: { 0: 69, 6: 73, 12: 76 },
        6: { 0: 74, 4: 77, 8: 81, 14: 79 },
        7: { 0: 76, 6: 73, 10: 69, 14: 73 },
        8: { 0: 86, 4: 81, 8: 84, 12: 81 },
        9: { 0: 82, 6: 79, 10: 81, 14: 77 },
        10: { 0: 79, 4: 84, 8: 82, 12: 79 },
        11: { 0: 81, 6: 76, 10: 73, 14: 76 },
        12: { 0: 79, 4: 82, 8: 81, 12: 77 },
        13: { 0: 76, 6: 73, 10: 81 },
        14: { 0: 74, 8: 70, 12: 69 },
        15: { 0: 65, 6: 64, 12: 61 }
      }
    },
    trier: {
      chords: [
        [53, 56, 60], [49, 53, 56], [46, 49, 53], [48, 52, 55],
        [53, 56, 60], [56, 60, 63], [46, 49, 53], [48, 52, 55]
      ],
      bass: [41, 37, 34, 36, 41, 44, 34, 36],
      melody: [
        72, null, 75, 77, null, 75, 73, null, 72, 68, null, null,
        70, null, 73, 77, null, 75, 72, null, 70, 67, null, null,
        77, null, 80, 79, null, 77, 75, null, 72, 68, null, 72,
        73, null, 70, 68, null, 65, 67, null, 70, 72, null, null
      ]
    },
    grayfog: {
      chords: [
        [49, 52, 56, 61, 64], [45, 49, 52, 57, 61],
        [42, 45, 49, 54, 57], [44, 48, 51, 56, 60]
      ],
      bass: [37, 33, 30, 32],
      melody: [
        73, null, null, 76, 75, null, 73, null,
        73, null, 69, null, 71, null, 73, null,
        78, null, null, 76, 73, null, 69, null,
        72, null, 75, null, 76, null, null, null
      ]
    },
    tingen: {
      chords: [
        [55, 58, 62], [51, 55, 58], [48, 51, 55], [50, 54, 57],
        [55, 58, 62], [53, 57, 60], [51, 55, 58], [50, 54, 57]
      ],
      bass: [43, 39, 36, 38, 43, 41, 39, 38],
      melody: [
        74, null, 79, null, 77, 74, 70, null, 75, null, 74, 70, 67, null, null, null,
        72, null, 75, null, 74, 72, 70, null, 69, null, 72, 74, 78, null, null, null,
        82, null, 79, null, 77, 74, 70, null, 77, null, 74, 72, 69, null, null, null,
        70, null, 74, 75, 79, null, 75, null, 74, null, 72, 69, 66, null, null, null
      ]
    },
    outer: {
      chords: [
        [40, 47, 52, 55], [41, 48, 53, 57], [38, 45, 50, 53], [40, 47, 52, 56]
      ],
      bass: [28, 29, 26, 28],
      melody: [
        76, null, null, 77, null, null, 76, null,
        72, null, null, 74, null, null, 69, null,
        74, null, null, 76, 77, null, 72, null,
        71, null, null, 68, null, null, null, null
      ]
    },
    silvercity: {
      chords: [
        [50, 54, 57, 62], [45, 49, 52, 57], [47, 50, 54, 59], [43, 47, 50, 55],
        [50, 54, 57, 62], [42, 46, 49, 54], [43, 47, 50, 55], [45, 49, 52, 57]
      ],
      bass: [38, 33, 35, 31, 38, 30, 31, 33],
      melody: [
        74, null, 76, 78, 81, null, 78, 76, 73, null, 76, 81, 79, null, null, null,
        74, null, 78, 83, 81, null, 78, 74, 71, null, 74, 79, 78, null, 76, null,
        81, null, 83, 86, 85, null, 81, 78, 78, null, 76, 73, 70, null, 73, null,
        71, null, 74, 79, 81, null, 83, null, 81, null, null, 79, 78, null, null, null
      ]
    },
    pirate: {
      chords: [
        [52, 55, 59], [48, 52, 55], [50, 54, 57], [52, 55, 59],
        [52, 55, 59], [55, 59, 62], [50, 54, 57], [47, 51, 54]
      ],
      bass: [40, 36, 38, 40, 40, 43, 38, 35],
      melody: [
        76, null, 79, 83, 81, 79, 76, null, 72, 76, null, 74,
        74, null, 78, 81, 79, 78, 76, null, 71, 76, null, null,
        79, null, 83, 86, 83, 79, 79, null, 83, 81, null, 79,
        78, null, 81, 76, null, 74, 71, null, 75, 78, null, null
      ]
    },
    backlund: {
      chords: [
        [53, 56, 58, 61], [51, 55, 58, 61], [51, 54, 58, 61], [53, 57, 60, 63],
        [53, 56, 58, 61], [51, 55, 58, 61], [49, 53, 56, 60], [53, 57, 60, 63]
      ],
      bass: [34, 39, 39, 41, 34, 39, 37, 41],
      melody: [
        70, null, 73, null, 77, 75, 73, null, 75, null, 73, 70, 67, null, null, null,
        70, null, 73, 75, 78, null, 75, 73, 72, null, 70, 68, 65, null, null, null,
        77, null, 75, 73, 70, null, 73, 75, 79, null, 77, 75, 70, null, null, null,
        73, null, 72, 68, 65, null, 68, 70, 72, null, 75, 77, 81, null, null, null
      ]
    },
    evernight_lullaby: {
      chords: [
        [57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59],
        [57, 60, 64], [55, 59, 62], [53, 57, 60], [52, 56, 59]
      ],
      bass: [45, 41, 38, 40, 45, 43, 41, 40],
      melody: [
        76, null, null, 72, 74, null, 76, null, 72, null, null, 69, null, null, 72, null,
        74, null, null, 77, 76, null, 74, null, 71, null, null, 76, null, null, null, null,
        81, null, null, 79, 76, null, 72, null, 74, null, null, 76, 79, null, null, null,
        77, null, 76, 72, 69, null, 72, null, 71, null, 68, 71, 69, null, null, null
      ]
    },
    monocle_clock: {
      chords: [
        [55, 58, 62], [51, 55, 58], [48, 51, 55], [50, 54, 57],
        [55, 58, 62], [54, 57, 60], [51, 55, 58], [50, 54, 57]
      ],
      bass: [43, 39, 36, 38, 43, 42, 39, 38],
      melody: [
        79, null, 78, 79, 74, null, 70, 74, 75, null, 79, 75, 70, null, 67, null,
        72, 75, 79, null, 78, 75, 72, null, 74, null, 78, 81, 78, null, 74, null,
        82, null, 81, 79, 78, null, 74, 78, 81, null, 78, 74, 72, null, 69, null,
        70, 74, 75, 79, 75, null, 74, 70, 74, null, 78, 82, 79, null, null, null
      ]
    },
    cordu_dusk: {
      chords: [
        [50, 53, 57], [46, 50, 53], [41, 45, 48], [45, 49, 52],
        [50, 53, 57], [43, 46, 50], [46, 50, 53], [45, 49, 52]
      ],
      bass: [38, 34, 29, 33, 38, 31, 34, 33],
      melody: [
        74, null, 77, 76, null, 74, 70, null, 74, 72, null, null,
        69, null, 72, 77, null, 76, 73, null, 69, null, null, null,
        81, null, 77, 79, null, 74, 70, null, 74, 79, null, null,
        77, null, 74, 70, null, 74, 73, null, 76, 74, null, null
      ]
    },
    fool_apotheosis: {
      chords: [
        [48, 51, 55, 60], [44, 48, 51, 56], [41, 44, 48, 53], [43, 47, 50, 55],
        [48, 51, 55, 60], [46, 50, 53, 58], [44, 48, 51, 56], [43, 47, 50, 55]
      ],
      bass: [36, 32, 29, 31, 36, 34, 32, 31],
      melody: [
        72, null, 75, 79, 84, null, 83, 79, 80, null, 79, 75, 72, null, 75, null,
        77, null, 80, 84, 83, null, 80, 77, 79, null, 74, 79, 83, null, null, null,
        84, null, 87, 86, 84, null, 79, 75, 82, null, 79, 77, 74, null, 77, null,
        80, null, 79, 75, 72, null, 75, 79, 83, null, 86, 84, 84, null, null, null
      ]
    }
  };

  // ============ 第二辑乐谱（12 首全原创独立编曲） ============
  const VOL2_SCORES = {
    v2_cordu_loop: {
      chords: [
        [52, 55, 59], [48, 52, 55], [45, 48, 52], [47, 51, 54],
        [52, 55, 59], [50, 54, 57], [48, 52, 55], [47, 51, 54]
      ],
      bass: [40, 36, 33, 35, 40, 38, 36, 35],
      melody: [
        76, null, 79, 78, null, 76, 72, null, 76, 74, null, null,
        71, null, 74, 76, null, 72, 71, null, 69, 67, null, null,
        79, null, 83, 81, null, 79, 78, null, 74, 71, null, 74,
        76, null, 72, 71, null, 67, 71, null, 75, 76, null, null
      ]
    },
    v2_trier_opera: {
      // G小调 3/4拍 华尔兹：Gm - Eb - Cm - D | Gm - Bb - Cm - D7
      chords: [
        [55, 58, 62], [51, 55, 58], [48, 51, 55], [50, 54, 57],
        [55, 58, 62], [58, 62, 65], [48, 51, 55], [50, 54, 57, 60]
      ],
      bass: [43, 39, 36, 38, 43, 46, 36, 38],
      melody: [
        74, 77, 79, null, 78, 74, 75, null, 79, 75, 72, null,
        72, 75, 74, null, 70, 67, 69, null, 72, 74, null, null,
        79, null, 82, 81, 79, 74, 77, null, 82, 79, 74, null,
        75, 74, 72, 70, 69, 67, 69, null, 74, 70, 67, null
      ]
    },
    v2_catacombs: {
      // C#弗里吉亚 4/4拍 地下墓穴低频氛围
      chords: [
        [37, 44, 49, 52], [38, 45, 50, 53], [35, 42, 47, 50], [37, 44, 48, 52]
      ],
      bass: [25, 26, 23, 25],
      melody: [
        73, null, null, null, 74, null, 73, null,
        69, null, null, 68, null, null, 64, null,
        71, null, 73, null, 74, null, 71, null,
        68, null, null, 65, null, null, 61, null
      ]
    },
    v2_mirror_city: {
      // F和声小调 4/4拍 碎镜大键琴错拍回旋
      chords: [
        [53, 56, 60], [52, 55, 58], [49, 53, 56], [48, 52, 55],
        [53, 56, 60], [51, 55, 58], [49, 53, 56], [48, 52, 55]
      ],
      bass: [41, 40, 37, 36, 41, 39, 37, 36],
      melody: [
        77, 80, null, 79, 76, null, 72, 76, 77, null, 73, 70, 68, null, 73, null,
        75, null, 78, 75, 72, null, 76, 79, 80, 77, null, 73, 72, null, 68, null,
        84, null, 80, 81, 84, null, 79, 76, 79, 75, null, 70, 73, null, 77, null,
        76, null, 72, 76, 80, 79, 76, 73, 72, null, 76, 79, 77, null, null, null
      ]
    },
    v2_sava_alley: {
      // C小调 16步疾走侦探潜行：Cm - G7 - Cm - Ab - Fm - G7 ...
      chords: [
        [48, 51, 55], [43, 47, 50],
        [48, 51, 55], [44, 48, 51], [41, 44, 48], [43, 47, 50],
        [48, 51, 55], [46, 50, 53],
        [44, 48, 51], [43, 47, 50], [41, 44, 48], [46, 50, 53],
        [48, 51, 55], [44, 48, 51],
        [41, 44, 48], [43, 47, 50]
      ],
      bass: [36, 31, 36, 32, 29, 31, 36, 34, 32, 31, 29, 34, 36, 32, 29, 31],
      riff: [0, 1, 2, 1, 3, 1, 2, 0, 1, 3, 2, 1, 0, 2, 3, 1],
      barMelodies: {
        0:  { 6: 72, 10: 75, 14: 74 },
        1:  { 0: 71, 6: 74, 12: 67 },
        2:  { 0: 72, 4: 75, 8: 79, 14: 77 },
        3:  { 0: 75, 6: 72, 12: 68 },
        4:  { 0: 68, 4: 72, 10: 75, 14: 74 },
        5:  { 0: 71, 6: 67, 10: 74, 14: 72 },
        6:  { 0: 72, 6: 75, 10: 79, 14: 82 },
        7:  { 0: 81, 6: 77, 12: 74 },
        8:  { 0: 84, 4: 80, 8: 82, 12: 79 },
        9:  { 0: 79, 6: 74, 10: 71, 14: 74 },
        10: { 0: 80, 4: 77, 8: 72, 12: 75 },
        11: { 0: 77, 6: 74, 10: 70, 14: 74 },
        12: { 0: 84, 4: 79, 8: 75, 12: 79 },
        13: { 0: 80, 6: 75, 12: 72 },
        14: { 0: 77, 6: 72, 10: 68, 14: 72 },
        15: { 0: 74, 6: 71, 12: 67 }
      }
    },
    v2_baboons: {
      // Db大/小调 轻松摇摆爵士七和弦
      chords: [
        [49, 53, 56, 60], [51, 54, 58, 61], [53, 56, 60, 63], [49, 53, 56, 60],
        [54, 58, 61, 65], [51, 54, 58, 61], [56, 60, 63, 66], [49, 53, 56, 60]
      ],
      bass: [37, 39, 41, 37, 42, 39, 44, 37],
      melody: [
        73, null, 75, 77, null, 80, 77, null, 75, null, 73, 70, 73, null, null, null,
        75, null, 78, 77, 75, null, 73, 70, 72, null, 75, 77, 80, null, null, null,
        82, null, 80, 78, 77, null, 73, 75, 78, null, 75, 73, 70, null, null, null,
        73, 75, 77, null, 80, null, 78, 75, 73, null, 72, 68, 73, null, null, null
      ]
    },
    v2_fool_april: {
      // Bb和声小调 诡笑跳跃大键琴
      chords: [
        [46, 49, 53], [53, 57, 60], [51, 54, 58], [48, 51, 54],
        [46, 49, 53], [54, 58, 61], [51, 54, 58], [53, 57, 60]
      ],
      bass: [34, 41, 39, 36, 34, 42, 39, 41],
      melody: [
        70, 73, 77, null, 76, 73, 70, null, 81, null, 77, 74, 72, null, 69, null,
        75, null, 78, 75, 73, null, 70, 73, 78, 75, 72, null, 69, 72, 75, null,
        82, null, 81, 77, 73, 77, 82, null, 81, 78, 74, null, 70, 74, 77, null,
        75, 78, 82, 78, 75, null, 73, 70, 72, null, 77, 81, 82, null, null, null
      ]
    },
    v2_red_angel: {
      // D小调 史诗战争进行曲 Dm - Bb - Gm - A | Dm - C - Bb - A7
      chords: [
        [50, 53, 57, 62], [46, 50, 53, 58], [43, 46, 50, 55], [45, 49, 52, 57],
        [50, 53, 57, 62], [48, 52, 55, 60], [46, 50, 53, 58], [45, 49, 52, 55]
      ],
      bass: [38, 34, 31, 33, 38, 36, 34, 33],
      melody: [
        74, null, 74, 77, 81, null, 81, 79, 77, null, 74, 70, 74, null, null, null,
        79, null, 79, 82, 81, null, 79, 77, 76, null, 73, 76, 81, null, null, null,
        86, null, 85, 81, 82, null, 79, 77, 79, null, 84, 82, 79, null, 76, null,
        77, null, 74, 77, 82, null, 81, 79, 76, null, 73, 76, 74, null, null, null
      ]
    },
    v2_gluttony: {
      // D小调 6/8拍 饕餮摇摆手风琴
      chords: [
        [50, 53, 57], [48, 52, 55], [46, 50, 53], [45, 49, 52],
        [50, 53, 57], [43, 46, 50], [48, 52, 55], [45, 49, 52]
      ],
      bass: [38, 36, 34, 33, 38, 31, 36, 33],
      melody: [
        74, 77, 81, null, 79, 77, 76, 72, 76, 79, null, null,
        77, 74, 70, null, 74, 77, 76, null, 73, 69, null, null,
        81, 77, 74, 82, 79, 77, 79, 74, 70, 74, null, null,
        76, 79, 84, 82, 79, 76, 73, null, 76, 81, 74, null
      ]
    },
    v2_dream_city: {
      // A小调 柔美梦境八音盒与暖声钢琴
      chords: [
        [57, 60, 64], [52, 55, 59], [53, 57, 60], [50, 53, 57],
        [57, 60, 64], [55, 59, 62], [53, 57, 60], [52, 56, 59]
      ],
      bass: [45, 40, 41, 38, 45, 43, 41, 40],
      melody: [
        72, null, 76, 81, 79, null, 76, 74, 71, null, 74, 76, 72, null, null, null,
        77, null, 76, 72, 69, null, 72, 74, 74, null, 71, 69, 64, null, null, null,
        81, null, 84, 83, 81, null, 76, 79, 79, null, 74, 76, 79, null, null, null,
        77, null, 72, 77, 76, null, 74, 72, 71, null, 76, 71, 69, null, null, null
      ]
    },
    v2_calamity: {
      // B小调 灾祸天灾管风琴全奏
      chords: [
        [47, 50, 54, 59], [43, 47, 50, 55], [45, 49, 52, 57], [42, 46, 49, 54],
        [47, 50, 54, 59], [52, 55, 59, 64], [43, 47, 50, 55], [42, 46, 49, 54]
      ],
      bass: [35, 31, 33, 30, 35, 40, 31, 30],
      melody: [
        71, null, 74, 78, 83, null, 81, 78, 79, null, 74, 71, 74, null, null, null,
        76, null, 79, 81, 78, null, 76, 73, 73, null, 70, 73, 78, null, null, null,
        83, null, 86, 85, 83, null, 78, 74, 79, null, 83, 81, 79, null, 76, null,
        74, null, 71, 74, 79, null, 76, 74, 73, null, 78, 82, 83, null, null, null
      ]
    },
    v2_inevitable_end: {
      // B小调 终局余韵安魂曲
      chords: [
        [59, 62, 66], [55, 59, 62], [50, 54, 57], [54, 57, 61],
        [55, 59, 62], [52, 55, 59], [54, 57, 61], [59, 62, 66]
      ],
      bass: [47, 43, 38, 42, 43, 40, 42, 47],
      melody: [
        78, null, null, 74, 71, null, 74, null, 79, null, null, 74, 71, null, null, null,
        74, null, null, 78, 76, null, 74, null, 73, null, null, 76, 74, null, null, null,
        79, null, 83, 81, 79, null, 74, null, 76, null, 79, 76, 74, null, 71, null,
        73, null, null, 74, 76, null, 78, null, 74, null, 71, 69, 71, null, null, null
      ]
    }
  };

  // ============ 第三辑乐谱（12 首全原创独立编曲） ============
  const VOL3_SCORES = {
    v3_evernight: {
      // G小调 星夜圣咏安魂
      chords: [
        [55, 58, 62], [51, 55, 58], [46, 50, 53], [50, 53, 57],
        [48, 51, 55], [51, 55, 58], [50, 54, 57], [55, 58, 62]
      ],
      bass: [43, 39, 34, 38, 36, 39, 38, 43],
      melody: [
        74, null, null, 70, 74, null, 79, null, 75, null, null, 74, 70, null, null, null,
        70, null, null, 74, 77, null, 74, null, 72, null, null, 69, 65, null, null, null,
        75, null, 79, 82, 79, null, 75, null, 74, null, 77, 74, 70, null, 67, null,
        69, null, 72, 74, 78, null, 74, null, 70, null, 67, 65, 67, null, null, null
      ]
    },
    v3_sun_hymn: {
      // E大调 耀眼圣歌进行 E - B - C#m - A | E - G#m - A - B
      chords: [
        [52, 56, 59, 64], [47, 51, 54, 59], [49, 52, 56, 61], [45, 49, 52, 57],
        [52, 56, 59, 64], [44, 47, 51, 56], [45, 49, 52, 57], [47, 51, 54, 59]
      ],
      bass: [40, 35, 37, 33, 40, 32, 33, 35],
      melody: [
        76, null, 80, 83, 88, null, 83, 80, 78, null, 80, 83, 79, null, null, null,
        76, null, 80, 85, 83, null, 80, 76, 73, null, 76, 81, 80, null, 78, null,
        83, null, 85, 88, 87, null, 83, 80, 80, null, 78, 75, 71, null, 75, null,
        73, null, 76, 81, 83, null, 85, null, 83, null, 80, 78, 76, null, null, null
      ]
    },
    v3_storm_wrath: {
      // F#小调 6/8拍 怒海雷霆
      chords: [
        [42, 45, 49], [45, 49, 52], [40, 44, 47], [42, 45, 49],
        [47, 50, 54], [44, 47, 51], [49, 52, 56], [42, 45, 49]
      ],
      bass: [30, 33, 28, 30, 35, 32, 37, 30],
      melody: [
        78, 78, 81, 85, 81, 78, 76, 73, 76, 81, null, null,
        76, 79, 83, 80, 76, 71, 73, null, 76, 78, null, null,
        83, 86, 85, 83, 78, 74, 80, 83, 85, 80, null, null,
        85, 80, 77, 81, 85, 83, 81, 78, 76, 73, 78, null
      ]
    },
    v3_white_tower: {
      // Eb小调 全知白塔庄严管风琴
      chords: [
        [51, 54, 58, 63], [47, 51, 54, 59], [44, 47, 51, 56], [46, 50, 53, 58]
      ],
      bass: [39, 35, 32, 34],
      melody: [
        75, null, null, 78, 82, null, 78, null,
        75, null, 71, null, 73, null, 75, null,
        80, null, null, 78, 75, null, 71, null,
        74, null, 77, null, 78, null, null, null
      ]
    },
    v3_earth_moon: {
      // F小调 3/4拍 丰饶与绯月八音盒
      chords: [
        [53, 56, 60], [49, 53, 56], [44, 48, 51], [48, 52, 55],
        [46, 49, 53], [53, 56, 60], [49, 53, 56], [48, 52, 55]
      ],
      bass: [41, 37, 32, 36, 34, 41, 37, 36],
      melody: [
        72, null, 77, 80, null, 79, 77, null, 73, 72, null, null,
        68, null, 72, 75, null, 73, 72, null, 70, 67, null, null,
        70, null, 73, 77, null, 80, 79, null, 77, 72, null, null,
        73, null, 77, 75, null, 72, 70, null, 72, 68, null, null
      ]
    },
    v3_steam_age: {
      // C小调 蒸汽机械律动爵士
      chords: [
        [48, 51, 55, 58], [46, 50, 53, 56], [44, 48, 51, 55], [43, 47, 50, 53],
        [41, 44, 48, 51], [43, 46, 50, 53], [44, 48, 51, 55], [43, 47, 50, 53]
      ],
      bass: [36, 34, 32, 31, 29, 31, 32, 31],
      melody: [
        72, null, 75, 79, 77, null, 75, 72, 74, null, 77, 74, 70, null, null, null,
        72, 75, 79, null, 82, 80, 79, 75, 74, null, 71, 74, 77, null, null, null,
        77, null, 80, 79, 77, null, 72, 75, 79, null, 77, 74, 70, null, null, null,
        75, null, 72, 68, 72, null, 74, 77, 79, null, 74, 71, 72, null, null, null
      ]
    },
    v3_giants_dusk: {
      // B大调 巨人王庭暮色圣歌
      chords: [
        [47, 51, 54, 59], [42, 46, 49, 54], [44, 47, 51, 56], [40, 44, 47, 52],
        [47, 51, 54, 59], [51, 54, 58, 63], [40, 44, 47, 52], [42, 46, 49, 54]
      ],
      bass: [35, 30, 32, 28, 35, 39, 28, 30],
      melody: [
        71, null, 75, 78, 83, null, 80, 78, 73, null, 75, 78, 75, null, null, null,
        71, null, 75, 80, 78, null, 75, 71, 68, null, 71, 76, 75, null, 73, null,
        78, null, 80, 83, 82, null, 78, 75, 75, null, 73, 70, 66, null, 70, null,
        68, null, 71, 76, 78, null, 80, null, 78, null, 75, 73, 71, null, null, null
      ]
    },
    v3_mr_door: {
      // E小调 星界孤旅八音盒
      chords: [
        [52, 55, 59], [48, 52, 55], [50, 54, 57], [47, 51, 54],
        [45, 48, 52], [48, 52, 55], [47, 51, 54], [52, 55, 59]
      ],
      bass: [40, 36, 38, 35, 33, 36, 35, 40],
      melody: [
        76, null, 79, null, 83, 81, 79, null, 76, null, 72, null, 67, null, null, null,
        74, null, 78, null, 81, 79, 74, null, 71, null, 75, null, 78, null, null, null,
        81, null, 79, 76, 72, null, 76, null, 79, null, 76, 72, 67, null, null, null,
        71, null, 75, 78, 83, null, 81, 78, 76, null, 72, 71, 76, null, null, null
      ]
    },
    v3_mgod_gaze: {
      // D弗里吉亚 低频猩红满月凝视
      chords: [
        [38, 45, 50, 53], [39, 46, 51, 55], [36, 43, 48, 51], [38, 45, 49, 53]
      ],
      bass: [26, 27, 24, 26],
      melody: [
        74, null, null, 75, null, null, 74, null,
        70, null, null, 69, null, null, 65, null,
        72, null, 74, null, 75, null, 70, null,
        69, null, null, 66, null, null, null, null
      ]
    },
    v3_mtod_rose: {
      // Eb小调 3/4拍 玫瑰学派妖冶华尔兹
      chords: [
        [51, 54, 58], [47, 51, 54], [44, 47, 51], [46, 50, 53],
        [51, 54, 58], [49, 53, 56], [47, 51, 54], [46, 50, 53]
      ],
      bass: [39, 35, 32, 34, 39, 37, 35, 34],
      melody: [
        75, null, 78, 82, null, 80, 78, null, 75, 71, null, null,
        73, null, 76, 80, null, 78, 75, null, 71, 68, null, null,
        80, null, 83, 82, null, 80, 78, null, 75, 73, null, 75,
        76, null, 73, 71, null, 68, 70, null, 74, 75, null, null
      ]
    },
    v3_coi_wheel: {
      // Eb和声小调 必然之环宿命回旋
      chords: [
        [51, 54, 58], [46, 50, 53], [47, 51, 54], [44, 47, 51],
        [51, 54, 58], [49, 52, 56], [47, 51, 54], [46, 50, 53]
      ],
      bass: [39, 34, 35, 32, 39, 37, 35, 34],
      melody: [
        75, 78, 82, null, 81, 78, 75, 78, 80, null, 77, 74, 70, null, 74, null,
        76, null, 80, 76, 73, null, 70, 73, 77, 74, 70, null, 68, 71, 75, null,
        82, 78, 75, 78, 82, null, 81, 78, 80, 76, 73, null, 70, 73, 76, null,
        75, 78, 83, 80, 78, null, 75, 71, 74, null, 77, 81, 82, null, null, null
      ]
    },
    v3_pillar_lotm: {
      // D小调 终极支柱归位圣咏
      chords: [
        [50, 53, 57, 62], [46, 50, 53, 58], [48, 52, 55, 60], [45, 49, 52, 57],
        [50, 53, 57, 62], [43, 46, 50, 55], [46, 50, 53, 58], [45, 49, 52, 57]
      ],
      bass: [38, 34, 36, 33, 38, 31, 34, 33],
      melody: [
        74, null, 77, 81, 86, null, 84, 81, 82, null, 79, 77, 74, null, 77, null,
        79, null, 82, 84, 81, null, 79, 76, 77, null, 74, 77, 81, null, null, null,
        86, null, 89, 88, 86, null, 81, 77, 84, null, 81, 79, 76, null, 79, null,
        82, null, 81, 77, 74, null, 77, 81, 85, null, 88, 86, 86, null, null, null
      ]
    }
  };

  window.MUSIC_SCORES = { ...VOL1_SCORES, ...VOL2_SCORES, ...VOL3_SCORES };

  const VOL1_TRACKS = [
    { id: 'night7',            title: '明斯克街15号 · 煤气灯探案', subtitle: '86 BPM · 疾走大键琴 / Boom-Bap鼓组 / 打字机 / 歌剧和声', tag: '第一部 · 侦探', bpm: 86,  stepsPerBar: 16, bars: 16, mood: 'detective' },
    { id: 'trier',             title: '特里尔绯红 · 宿命华尔兹',   subtitle: '3/4拍 F小调 · 手风琴 / 弦乐 / 歌剧副歌',             tag: '第二部 · 歌剧', bpm: 120, stepsPerBar: 6,  bars: 16, mood: 'waltz' },
    { id: 'grayfog',           title: '灰雾之上 · 愚者圆桌',       subtitle: 'C#小调 · 管风琴 / 玻璃竖琴 / 青铜钟鸣',              tag: '源堡 · 塔罗会', bpm: 68,  stepsPerBar: 8,  bars: 16, mood: 'organ' },
    { id: 'tingen',            title: '廷根旧梦 · 黑荆棘八音盒',   subtitle: 'G小调 · 八音盒 / 柔音钢琴 / 哀婉大提琴',             tag: '纪念 · 值夜者', bpm: 74,  stepsPerBar: 8,  bars: 16, mood: 'musicbox' },
    { id: 'outer',             title: '星空低语 · 宿命之环',       subtitle: '弗里吉亚 · 宇宙无人机 / 双击心跳 / 禁忌钟声',        tag: '外神 · 旧日',   bpm: 62,  stepsPerBar: 8,  bars: 16, mood: 'cosmic' },
    { id: 'silvercity',        title: '白银黎明 · 破晓之光',       subtitle: 'D大调 · 圣歌管风琴 / 钟琴 / 破晓进行鼓',             tag: '白银城 · 太阳', bpm: 86,  stepsPerBar: 8,  bars: 16, mood: 'anthem' },
    { id: 'pirate',            title: '狂暴海号 · 幽蓝复仇者',     subtitle: '6/8拍 E小调 · 航海浪潮贝斯 / 手风琴 / 船钟',         tag: '苏尼亚海 · 航行', bpm: 112, stepsPerBar: 6, bars: 16, mood: 'pirate' },
    { id: 'backlund',          title: '贝克兰德 · 雾夜爵士',       subtitle: 'Bb小调 · 七和弦 / 布鲁斯走路贝斯 / 刷镲',            tag: '侦探 · 酒吧',   bpm: 92,  stepsPerBar: 8,  bars: 16, mood: 'jazz' },
    { id: 'evernight_lullaby', title: '圣赛琳娜 · 夜之安魂曲',     subtitle: 'A小调 · 空灵女声哼唱 / 竖琴八音盒 / 深夜钟声',       tag: '黑夜 · 安魂',   bpm: 66,  stepsPerBar: 8,  bars: 16, mood: 'lullaby' },
    { id: 'monocle_clock',     title: '时之虫 · 单片镜回旋曲',     subtitle: 'G和声小调 · 错拍怀表双响 / 戏谑大键琴 / 拨弦',       tag: '阿蒙 · 错误',   bpm: 108, stepsPerBar: 8,  bars: 16, mood: 'trickster' },
    { id: 'cordu_dusk',        title: '科尔杜 · 麦田黄昏与灰烬',   subtitle: '3/4拍 D小调 · 田园八音盒 → 宿命管风琴',              tag: '奥萝尔 · 序章', bpm: 96,  stepsPerBar: 6,  bars: 16, mood: 'pastoral' },
    { id: 'fool_apotheosis',   title: '源堡终战 · 愚者登神',       subtitle: 'C小调 · 管风琴全奏 / 歌剧合唱 / 定音鼓钟鸣',         tag: '成神 · 终章',   bpm: 94,  stepsPerBar: 8,  bars: 16, mood: 'apotheosis' }
  ];

  const VOL2_TRACKS = [
    { id: 'v2_cordu_loop',     title: '科尔杜 · 第七次循环',       subtitle: '3/4拍 E小调 · 宿命钟声 / 记忆八音盒 / 管风琴',       tag: '循环 · 序幕',   bpm: 98,  stepsPerBar: 6,  bars: 16, mood: 'pastoral' },
    { id: 'v2_trier_opera',    title: '特里尔歌剧 · 绯红天鹅绒',   subtitle: '3/4拍 G小调 · 歌剧手风琴 / 华尔兹弦乐',              tag: '美好年代',      bpm: 122, stepsPerBar: 6,  bars: 16, mood: 'waltz' },
    { id: 'v2_catacombs',      title: '地下墓穴 · 第四纪血皇残响', subtitle: '低沉无人机 · 铁血心跳 / 古老墓穴钟鸣',               tag: '图铎 · 地下',   bpm: 64,  stepsPerBar: 8,  bars: 16, mood: 'cosmic' },
    { id: 'v2_mirror_city',    title: '镜中特里尔 · 欢愉与绝望',   subtitle: 'F和声小调 · 碎镜大键琴 / 错拍时钟回旋',              tag: '魔女 · 镜像',   bpm: 106, stepsPerBar: 8,  bars: 16, mood: 'trickster' },
    { id: 'v2_sava_alley',     title: '市场区暗巷 · 铁血阴谋家',   subtitle: '88 BPM · 疾走大键琴 / Boom-Bap鼓组 / 打字机',        tag: '萨瓦党 · 潜行', bpm: 88,  stepsPerBar: 16, bars: 16, mood: 'detective' },
    { id: 'v2_baboons',        title: '卷毛狒狒 · 老乡茶话会',     subtitle: 'Db大/小调 · 轻松爵士七和弦 / 走路贝斯',              tag: '穿越者 · 轻松', bpm: 96,  stepsPerBar: 8,  bars: 16, mood: 'jazz' },
    { id: 'v2_fool_april',     title: '愚人节 · 洛基的诡笑',       subtitle: 'Bb和声小调 · 戏谑跳跃大键琴 / 怀表双响',             tag: '反派 · 诡术',   bpm: 112, stepsPerBar: 8,  bars: 16, mood: 'trickster' },
    { id: 'v2_red_angel',      title: '战争艺术 · 梅迪奇烈焰',     subtitle: 'D小调 · 史诗管风琴 / 歌剧合唱 / 定音鼓',             tag: '红天使 · 战争', bpm: 98,  stepsPerBar: 8,  bars: 16, mood: 'apotheosis' },
    { id: 'v2_gluttony',       title: '饕餮餐桌 · 路德维希的银叉', subtitle: '6/8拍 D小调 · 欢快手风琴 / 摇摆餐具节拍',            tag: '噬之天使',      bpm: 116, stepsPerBar: 6,  bars: 16, mood: 'pirate' },
    { id: 'v2_dream_city',     title: '梦境都市 · 唤醒沉睡愚者',   subtitle: 'A小调 · 记忆八音盒 / 柔音钢琴 / 暖声铺底',           tag: '梦境 · 锚点',   bpm: 76,  stepsPerBar: 8,  bars: 16, mood: 'musicbox' },
    { id: 'v2_calamity',       title: '灾祸之城 · 毁灭天灾',       subtitle: 'B小调 · 管风琴全奏 / 暗黑合唱 / 雷霆底鼓',           tag: '源质 · 决战',   bpm: 96,  stepsPerBar: 8,  bars: 16, mood: 'apotheosis' },
    { id: 'v2_inevitable_end', title: '宿命闭环 · 破环者余韵',     subtitle: 'B小调 · 空灵女声 / 柔和钢琴 / 终章安魂',             tag: '终局 · 余音',   bpm: 64,  stepsPerBar: 8,  bars: 16, mood: 'lullaby' }
  ];

  const VOL3_TRACKS = [
    { id: 'v3_evernight',      title: '永恒之暗 · 星夜圣咏',       subtitle: 'G小调 · 空灵女声哼唱 / 银星八音盒 / 圣钟',           tag: '黑夜女神',      bpm: 62,  stepsPerBar: 8,  bars: 16, mood: 'lullaby' },
    { id: 'v3_sun_hymn',       title: '永恒烈阳 · 契约之光',       subtitle: 'E大调 · 耀眼钟琴 / 管风琴圣歌 / 进行鼓',             tag: '烈阳 · 光明',   bpm: 88,  stepsPerBar: 8,  bars: 16, mood: 'anthem' },
    { id: 'v3_storm_wrath',    title: '怒海雷霆 · 列奥德罗',       subtitle: '6/8拍 F#小调 · 汹涌波涛 / 狂雷手风琴 / 船钟',        tag: '风暴之主',      bpm: 118, stepsPerBar: 6,  bars: 16, mood: 'pirate' },
    { id: 'v3_white_tower',    title: '知识荒野 · 全知白塔',       subtitle: 'Eb小调 · 庄严管风琴 / 玻璃竖琴星芒',                 tag: '智慧 · 隐者',   bpm: 70,  stepsPerBar: 8,  bars: 16, mood: 'organ' },
    { id: 'v3_earth_moon',     title: '丰饶与绯月 · 莉莉丝之秘',   subtitle: '3/4拍 F小调 · 柔美八音盒 → 古老始祖管风琴',          tag: '母神 · 血族',   bpm: 92,  stepsPerBar: 6,  bars: 16, mood: 'pastoral' },
    { id: 'v3_steam_age',      title: '齿轮与蒸汽 · 完美者序曲',   subtitle: 'C小调 · 蒸汽工业爵士 / 律动机械节拍',                tag: '蒸汽 · 大帝',   bpm: 94,  stepsPerBar: 8,  bars: 16, mood: 'jazz' },
    { id: 'v3_giants_dusk',    title: '巨人王庭 · 黄昏余晖',       subtitle: 'B大调 · 暮色圣歌 / 悲壮钟鸣 / 破晓鼓',               tag: '科林 · 洛薇雅', bpm: 80,  stepsPerBar: 8,  bars: 16, mood: 'anthem' },
    { id: 'v3_mr_door',        title: '星界孤旅 · 门先生绝唱',     subtitle: 'E小调 · 孤寂八音盒 / 遥远星光钢琴',                  tag: '伯特利 · 悲歌', bpm: 68,  stepsPerBar: 8,  bars: 16, mood: 'musicbox' },
    { id: 'v3_mgod_gaze',      title: '绯红满月 · 堕落母神凝视',   subtitle: '低频弗里吉亚 · 宇宙心跳 / 猩红钟鸣',                 tag: '外神 · 极危',   bpm: 58,  stepsPerBar: 8,  bars: 16, mood: 'cosmic' },
    { id: 'v3_mtod_rose',      title: '玫瑰学派 · 节制与放纵',     subtitle: '3/4拍 Eb小调 · 妖冶华尔兹 / 暗影钢琴',               tag: '欲望 · 节制',   bpm: 114, stepsPerBar: 6,  bars: 16, mood: 'waltz' },
    { id: 'v3_coi_wheel',      title: '必然之环 · 永劫轮回',       subtitle: 'Eb和声小调 · 循环怀表 / 宿命大键琴回旋',             tag: '宿命之环',      bpm: 102, stepsPerBar: 8,  bars: 16, mood: 'trickster' },
    { id: 'v3_pillar_lotm',    title: '支柱归位 · 诡秘之主',       subtitle: 'D小调 · 终极管风琴合唱 / 双八度钢琴 / 钟鸣',         tag: '终极 · 支柱',   bpm: 96,  stepsPerBar: 8,  bars: 16, mood: 'apotheosis' }
  ];

  window.MUSIC_ALBUMS = [
    {
      id: 'vol1',
      name: 'Ⅰ·雾都灰雾',
      fullTitle: '第一辑《雾都钟声与灰雾之上》',
      enTitle: 'Vol. I · Bells of the Fog & Above the Gray',
      ready: true,
      tracks: VOL1_TRACKS
    },
    {
      id: 'vol2',
      name: 'Ⅱ·绯红宿命',
      fullTitle: '第二辑《绯红特里尔与灾祸轮盘》',
      enTitle: 'Vol. II · Crimson Trier & Wheel of Calamity',
      ready: true,
      tracks: VOL2_TRACKS
    },
    {
      id: 'vol3',
      name: 'Ⅲ·星空圣咏',
      fullTitle: '第三辑《星空低语与旧日圣咏》',
      enTitle: 'Vol. III · Whispers of the Cosmos & Hymns of the Old',
      ready: true,
      tracks: VOL3_TRACKS
    }
  ];
})();
