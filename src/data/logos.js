const osucLogo = (color) => `<svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
  <path d="M449.318 284.209C449.318 375.396 375.396 449.318 284.209 449.318L284.209 284.209L449.318 284.209Z" fill="${color}"/>
  <path d="M449.318 50.6824V215.791C358.131 215.791 284.209 141.869 284.209 50.6824L449.318 50.6824Z" fill="${color}"/>
  <path d="M215.791 50.6824L215.791 215.791L50.6824 215.791C50.6824 124.604 124.604 50.6824 215.791 50.6824Z" fill="${color}"/>
  <path d="M50.6824 284.209C141.869 284.209 215.791 358.131 215.791 449.318H50.6824L50.6824 284.209Z" fill="${color}"/>
  <path d="M274.211 225.831V274.169H225.79V225.831H274.211Z" fill="${color}"/>
  <path d="M191.657 284.21C205.005 284.21 215.868 295.03 215.868 308.379C215.868 321.727 205.005 332.547 191.657 332.547C178.309 332.547 167.447 321.727 167.447 308.379C167.447 295.03 178.309 284.21 191.657 284.21Z" fill="${color}"/>
  <path d="M308.419 167.446C321.768 167.446 332.63 178.267 332.63 191.615C332.63 204.963 321.768 215.784 308.419 215.784C295.071 215.784 284.209 204.963 284.209 191.615C284.209 178.267 295.071 167.446 308.419 167.446Z" fill="${color}"/>
</svg>`

// Logos of the companies strip. `dark` and `light` are the versions for each theme: an address or,
// with `inline`, the SVG itself.
//   tinted                       one color, taken from the theme
//   size, darkSize, lightSize    classes, when the logo needs something other than the usual size
export const logos = [
  {
    name: 'Antofagasta Minerals',
    dark: 'https://expandemineria.cl/wp-content/uploads/2024/05/AMSA-Logo-300x94.png',
    light: 'https://www.aminerals.cl/images/default-source/logos-amsa/logo-amsa.svg',
  },
  {
    name: 'Procel',
    dark: 'https://www.procelservicios.cl/img/logo.png',
    light: 'https://www.procelservicios.cl/img/logo.png',
  },
  {
    name: 'Acofuz',
    dark: '/acofuz-logo.png',
    light: '/acofuz-light.png',
    size: 'max-h-[110%] max-w-[110%]',
    darkSize: 'max-h-[70%] max-w-[70%]',
    lightSize: 'max-h-[180%] max-w-[180%]',
  },
  {
    name: 'NeuralWorks',
    dark: '/nw-logo.svg',
    light: '/nw-logo.svg',
    tinted: true,
  },
  {
    name: 'Universidad Católica',
    dark: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Marca-uc.svg',
    light: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Marca-uc.svg',
  },
  {
    name: 'OSUC',
    inline: true,
    size: 'p-12',
    dark: osucLogo('white'),
    light: osucLogo('#18181b'),
  },
  {
    name: 'Esert',
    dark: '/esert-logo.png',
    light: '/esert-logo.png',
  },
  {
    name: 'EME SG',
    dark: '/emesg-logo.png',
    light: '/emesg-logo.png',
  },
  {
    name: 'Aguas Andinas',
    dark: '/aguas-dark.png',
    light: '/aguas-light.png',
    size: 'max-h-[120%] max-w-[120%]',
  },
  {
    name: 'Metro',
    dark: '/metro-logo-dark.svg',
    light: '/metro-logo-light.svg',
    size: 'max-h-[80%] max-w-[80%]',
  },
]
