/* 梗拍！2026 · 全年节目单（唯一数据源）
 * 最终曲序固定为 21 段；Freyr（第 19 段）在 Call your name（第 20 段）之前。
 * 每段绑定：稳定 id / 月份 / 标题 / BPM / 音频起播偏移 / 来源 / 节拍器默认形态 / 时序类型。
 * offset 为原片起播秒数。
 */
(() => {
  function source(bvid, start, title, offset = start) {
    return { bvid, title, offset, url: 'https://www.bilibili.com/video/' + bvid + '/' };
  }

  window.PLAYLIST = [
    {
      id: 'pigeon', month: 1, title: 'UwU Funk · 疯狂的鸽子', bpm: 126, cue: 1, kind: 'normal',
      tagline: '这一年，从发疯开始', event: '新年开机',
      sources: [source('BV1horgBJEqW', 0, '音频来源', 8.193)]
    },
    {
      id: 'midu', fixedSeconds: 14.888, month: 1, title: '弥渡山歌 × PHONK', bpm: 128, cue: 3, kind: 'interlude', beatDelaySec: 0.26,
      tagline: '山那头唱来一句', event: '山歌回声',
      sources: [source('BV1RQaTzkEH8', 15, '音频来源', 15)]
    },
    {
      id: 'jingwei', month: 2, title: '精卫 DJ', bpm: 114.06, cue: 2, kind: 'normal',
      tagline: '灯火与长卷', event: '过年了',
      sources: [source('BV14iQBYWEnk', 0, '音频来源', 0.461)]
    },
    {
      id: 'yongchun', month: 2, title: '咏春 DJ · 0.9x', bpm: 99.17, cue: 3, kind: 'normal',
      tagline: '客厅里的连环拳', event: '武打漫画',
      sources: [source('BV1XZ8i6PE5c', 0, '音频来源', 0.33)]
    },
    {
      id: 'montagem', beatDelaySec: 5.135, month: 3, title: 'MONTAGEM ALQUIMIA', bpm: 130, cue: 4, kind: 'normal',
      tagline: '唐嘉祺 · 黑白定格', event: '开工了',
      sources: [source('BV1xKXBB7E9a', 18, '音频来源', 18)]
    },
    {
      id: 'funkmira', beatDelaySec: 5.195, month: 3, title: 'FUNK NA MIRA', bpm: 130, cue: 2, kind: 'normal',
      tagline: '柳宗元 · 车辆拍法', event: 'Track 02',
      sources: [source('BV1MuLz6eEXB', 11, '音频来源', 11)]
    },
    {
      id: 'napoleon', month: 4, title: '拿破仑·Napoleon', bpm: 155, cue: 1, kind: 'normal',
      tagline: '史诗……等等，跑步机？', event: '人类还在加载',
      sources: [source('BV16M411N7Gd', 0, '音频来源', 5.259)]
    },
    {
      id: 'jiahao', month: 4, title: '威龙嘉豪', bpm: 131.07, cue: 3, kind: 'normal',
      tagline: '冲线！50 分 26 秒', event: '机器人半马',
      sources: [source('BV1KeY466Ekf', 0, '音频来源', 5.312)]
    },
    {
      id: 'tea', month: 5, title: '来杯好茶摇一摇', bpm: 136, cue: 1, kind: 'normal',
      tagline: '那杯摇了很久的奶茶', event: '生活需要来杯好茶',
      sources: [source('BV1XUoEBDEek', 0, '音频来源', 5.338)]
    },
    {
      id: 'lolei', month: 6, title: '落泪 DJ · 1.02x', bpm: 130.45, cue: 2, kind: 'normal',
      tagline: '从毕业教室穿窗到夏夜球场', event: '夏天开始了',
      sources: [source('BV1Racvz3Ero', 0, '音频来源', 6.245)]
    },
    {
      id: 'fly', month: 7, title: '中国人能飞', beatDelaySec: .312, bpm: 136.98, cue: 1, kind: 'normal',
      tagline: '这一脚，飞过半个球场', event: '这个夏天，我们一起疯过',
      sources: [source('BV12L3x67ECs', 44, '音频来源', 44)]
    },
    {
      id: 'anthem', month: 7, title: '爱的主打歌 · Deep House', bpm: 125.03, cue: 4, kind: 'normal',
      tagline: '心跳也有主打歌', event: '全夏最亮的一章',
      sources: [source('BV1HKR2BTED2', 0, '音频来源', 18.247)]
    },
    {
      id: 'wings', month: 8, title: '梦的翅膀受了伤 · DJ阿智版', bpm: 128, cue: 2, kind: 'normal',
      tagline: '太阳躲了几分钟，夏天就快结束了', event: '夏天快结束了',
      sources: [source('BV12nG36rEWz', 0, '音频来源', 10.296)]
    },
    {
      id: 'pipa', aid: '117268897859689', cid: '41888056471', month: 9, title: '琵琶曲 DJ · 1.15×', bpm: 145.8, cue: 2, kind: 'normal', beatDelaySec: .327,
      sources: [source('BV1pvY16QEwd', 0, '琵琶曲原片', 0)]
    },
    {
      id: 'zhuan', month: 9, title: '专是专本是本，而我专升本', bpm: 123, cue: 1, kind: 'normal',
      tagline: '试卷折成飞机，飞出窗外', event: '又要证明自己了',
      sources: [source('BV1N2aV6wELJ', 0, '音频来源', 3.146)]
    },
    {
      id: 'storm', month: 9, title: 'STORM · Yung Lean', bpm: 136.9, cue: 2, kind: 'normal', special: 'storm', beatDelaySec: 14.154,
      tagline: '举杯，停顿，下砸', event: 'STORM · 砸杯',
      sources: [source('BV1bQad6oEo8', 31, '音频来源', 31)]
    },
    {
      id: 'gentle', month: 10, title: '雨伞绅士 · 非凡之爱', bpm: 134.9, beatDelaySec: .069, cue: 2, kind: 'feature',
      tagline: '一把伞，五次相遇', event: '雨伞绅士',
      sources: [source('BV1Q3WB6QE4u', 0, '非凡之爱', 0)]
    },
    {
      id: 'rainlove', month: 11, title: '司凤版雨爱', bpm: 162, cue: 2, kind: 'normal',
      tagline: '雨落在伞上，城市还没睡', event: '最后一次发疯',
      sources: [source('BV1faak6AEzm', 0, '音频来源', 4.006)]
    },
    {
      id: 'five20', month: 11, title: '司凤版5:20AM', bpm: 126, cue: 1, kind: 'normal',
      tagline: '凌晨五点二十，还有一盏灯', event: '还有一盏灯',
      sources: [source('BV1V7yHzjEao', 47, '音频来源', 47.22)]
    },
    {
      id: 'freyr', month: 12, title: '弗雷尔卓德の小曲', bpm: 129.4, cue: 4, kind: 'finaleIntro', fixedSeconds: 10.2,
      tagline: '原来已经十二月了', event: '最后一页',
      sources: [source('BV1bdsH6rEa4', 20, '音频来源', 20.454)]
    },
    {
      id: 'call', month: 12, title: 'Call your name · DJ版', bpm: 125.2, cue: 4, kind: 'finale', finaleReportAt: 65.2,
      tagline: '还记得这只鸽子吗？', event: '终章 · 年度合照',
      sources: [source('BV1DvWj6dEFL', 56, '音频来源', 56.17)]
    }
  ];
})();

