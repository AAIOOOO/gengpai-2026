// 单调计时器只负责谱面，不加载或合成声音。
window.createClock = function () {
  let origin = 0, elapsed = 0, running = false
  function time() { return running ? performance.now() - origin : elapsed }
  function pause(on) {
    elapsed = time()
    origin = performance.now() - elapsed
    running = !on
  }
  function reset() { running = false; elapsed = 0 }
  return {time, pause, reset}
}
