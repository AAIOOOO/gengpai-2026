// 官方跨域 iframe 没有公开的首帧回调。预热只负责缓存，正式播放必须重新定位。
(() => {
  const viewport = document.getElementById('mediaWindow')
  const dock = document.getElementById('mediaDock')
  let cancel, pendingWarm
  const warming = new Map()
  function frameFor(index, elapsed, autoplay = true, muted = true) {
    const track = PLAYLIST[index], src = track.sources[0]
    const params = new URLSearchParams({
      isOutside: 'true', bvid: src.bvid, p: 1, autoplay: Number(autoplay),
      muted: Number(muted), danmaku: 0, t: (src.offset + elapsed).toFixed(3)
    })
    if (track.aid) params.set('aid', track.aid)
    if (track.cid) params.set('cid', track.cid)
    const frame = document.createElement('iframe')
    frame.tabIndex = -1
    frame.inert = true
    frame.allow = 'autoplay'
    frame.title = track.title
    frame.referrerPolicy = 'strict-origin-when-cross-origin'
    frame.src = 'https://player.bilibili.com/player.html?' + params
    return frame
  }
  function dropWarm(index) {
    const job = warming.get(index)
    if (!job) return
    clearTimeout(job.timer)
    job.frame.onload = null
    job.frame.remove()
    warming.delete(index)
  }
  function clearWarm() {
    clearTimeout(pendingWarm)
    for (const index of warming.keys()) dropWarm(index)
  }
  function warmTrack(index, autoplay) {
    if (!PLAYLIST[index] || warming.has(index) || !navigator.onLine || document.hidden) return
    const frame = frameFor(index, 0, autoplay)
    frame.className = 'prewarm'
    const job = {frame, timer: setTimeout(() => dropWarm(index), 12000)}
    warming.set(index, job)
    frame.onload = () => {
      clearTimeout(job.timer)
      job.timer = setTimeout(() => dropWarm(index), 3600)
    }
    document.body.append(frame)
  }
  function home() {
    clearWarm()
    warmTrack(PLAYLIST.findIndex(t => t.id === 'pigeon'), true)
    warmTrack(PLAYLIST.findIndex(t => t.id === 'tea'), false)
  }
  function preload(index) {
    clearWarm()
    if (!PLAYLIST[index]) return
    // 游戏中只预热下一首的网页，不同时播放两路视频。
    pendingWarm = setTimeout(() => warmTrack(index, false), 1600)
  }
  function pause() {
    clearWarm()
    cancel?.()
    viewport.replaceChildren()
  }

  function playTrack(index, elapsed, muted) {
    pause()
    const src = PLAYLIST[index].sources[0]
    dock.href = src.url
    if (!navigator.onLine) return Promise.resolve(false)
    // 外链播放器没有首帧通知。预留起播时间，从原片稍早处开始播放。
    const lead = Math.min(.85,src.offset+elapsed)
    const frame = frameFor(index, elapsed-lead, true, muted)
    return new Promise(resolve => {
      let timer = setTimeout(() => finish(false), 12000)
      function finish(ok) {
        clearTimeout(timer)
        cancel = frame.onload = frame.onerror = null
        resolve(ok && navigator.onLine)
      }
      cancel = frame.onerror = () => finish(false)
      frame.onload = () => {
        frame.onload = null
        clearTimeout(timer)
        timer = setTimeout(() => finish(true),550 + lead*1000)
      }
      viewport.replaceChildren(frame)
    })
  }
  window.GPMedia = { preload, home, pause, stop: pause, playTrack }
  home()
})()
