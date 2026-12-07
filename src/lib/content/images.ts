// Imagens que o conteúdo editável pode referenciar por chave.
// O painel ainda não faz upload: as chaves existentes são preservadas ao editar.
import type { StaticImageData } from "next/image";
import FotoAntiga1 from "@/assets/historia/foto-antiga-apae-joinville.jpg";
import FotoAntiga2 from "@/assets/historia/foto-antiga-apae-joinville-2.jpg";
import FotoAntiga3 from "@/assets/historia/foto-antiga-apae-joinville-3.jpg";
import Fundadora from "@/assets/historia/fundadora-da-apae-joinville.jpg";
import Foto08 from "@/assets/noticias/photo_2026-08-19_10-42-08.jpg";
import Foto09 from "@/assets/noticias/photo_2026-08-19_10-42-09.jpg";
import Foto10 from "@/assets/noticias/photo_2026-08-19_10-42-10.jpg";
import Foto10b from "@/assets/noticias/photo_2026-08-19_10-42-10-2.jpg";

export const images: Record<string, StaticImageData> = {
  "historia/foto-antiga-1": FotoAntiga1,
  "historia/foto-antiga-2": FotoAntiga2,
  "historia/foto-antiga-3": FotoAntiga3,
  "historia/fundadora": Fundadora,
  "noticias/2026-08-19-08": Foto08,
  "noticias/2026-08-19-09": Foto09,
  "noticias/2026-08-19-10": Foto10,
  "noticias/2026-08-19-10b": Foto10b,
};

export function getImage(key: string | undefined): StaticImageData | undefined {
  return key ? images[key] : undefined;
}
