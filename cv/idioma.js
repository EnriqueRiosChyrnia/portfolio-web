// El home usa la misma preferencia. Los enlaces explícitos siguen funcionando
// si el navegador no permite guardar preferencias.
(() => {
  const idioma = document.documentElement.lang
  const explicito = new URLSearchParams(location.search).get('lang') === 'es'
  try {
    if (idioma === 'en' || explicito) {
      localStorage.setItem('site-lang', idioma)
    } else if (localStorage.getItem('site-lang') === 'en') {
      location.replace(new URL('en/', location.href))
    }
  } catch {
    // El documento disponible en esta URL sigue siendo legible.
  }
})()
