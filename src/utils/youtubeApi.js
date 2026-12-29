let loading

// Loads the script that controls YouTube players, only once, and gives its `YT` object.
export function loadYouTubeApi() {
  loading ??= new Promise((resolve) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT)
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(script)
  })
  return loading
}
