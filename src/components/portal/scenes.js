// The drawing of each install page, by app.
import BuscacursosScene from './BuscacursosScene.astro'
import FineTubingScene from './FineTubingScene.astro'
import KundeScene from './KundeScene.astro'
import WavingScene from './WavingScene.astro'

export const scenes = {
  'buscacursos-uc': BuscacursosScene,
  finetubing: FineTubingScene,
  kunde: KundeScene,
  waving: WavingScene,
}
