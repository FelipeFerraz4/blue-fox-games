import { execFileSync } from 'child_process';
import { existsSync } from 'fs';
import { join } from 'path';

// Os textos legais (privacidade e termos) ficam em legal/<idioma>/ e viram páginas em public/legal/.
// Este teste garante que todo idioma publicado tem os dois documentos, com as mesmas seções do
// idioma de referência, e que as páginas geradas estão no repositório.
describe('textos legais', () => {
  const raiz = join(__dirname, '..', '..');

  it('todos os idiomas têm os mesmos documentos e seções', () => {
    const saida = execFileSync('node', [join(raiz, 'scripts', 'build-legal.mjs'), '--check'], { encoding: 'utf8' });
    expect(saida).toContain('OK');
  });

  it('as páginas geradas existem para cada idioma', () => {
    for (const idioma of ['pt', 'en']) {
      for (const doc of ['privacy', 'terms']) {
        expect(existsSync(join(raiz, 'public', 'legal', idioma, `${doc}.html`))).toBe(true);
      }
    }
  });
});
