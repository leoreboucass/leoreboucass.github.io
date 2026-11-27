/**
 * Quanto a imagem vai medir na tela, para o navegador escolher entre o arquivo
 * de 900px e o de 2000px. A coluna de conteúdo trava em 1000px; abaixo disso é
 * a largura da tela menos os 24px de respiro de cada lado.
 */
export const CONTENT_SIZES = '(min-width: 1048px) 1000px, calc(100vw - 48px)'

/** O mesmo cálculo para a grade de duas colunas, com 24px de vão no meio. */
export const HALF_COLUMN_SIZES = '(min-width: 1048px) 488px, (min-width: 640px) calc(50vw - 36px), calc(100vw - 48px)'
