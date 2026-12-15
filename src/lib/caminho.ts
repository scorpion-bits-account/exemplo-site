/**
 * Prefixo do site quando publicado numa subpasta (ex.: GitHub Pages em /exemplo-site).
 * O <Link> do Next já aplica o basePath sozinho; caminhos de arquivos em `public/`
 * usados em <Image>/<img> e no manifest precisam deste prefixo.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const arquivo = (caminho: string) => `${BASE_PATH}${caminho}`;
