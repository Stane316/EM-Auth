// ============================================================================
// EM AUTH - S04.4 - BFF : autorisation cote ressource (niveau DOUBLES, teste par 04).
// ----------------------------------------------------------------------------
// Identite != droits : une session authentifiee n'ouvre AUCUN droit implicite.
// La ressource fictive /api/notes decide a CHAQUE requete selon le role requis
// (read=reader, write=writer, fixture users.json). Refus sur par defaut :
// session absente / non authentifiee / sans role / ressource ou action inconnue.
// La politique est chargee de la fixture (laboratoire fictif) ; en application
// reelle elle viendrait d'une source de droits dediee, jamais du seul "connecte".
// ============================================================================
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LIB_DIR = path.dirname(fileURLToPath(import.meta.url));
const usersFixture = JSON.parse(readFileSync(path.resolve(LIB_DIR, '../fixtures/users.json'), 'utf8'));
const RESOURCE = usersFixture.resource; // { path:'/api/notes', readRole:'reader', writeRole:'writer' }

export function canAccess(session, resource, action) {
  const deny = (reason) => ({ allowed: false, reason });

  // Refus sur : pas de session, ou session non authentifiee.
  if (!session || session.authenticated !== true) {
    return deny('session absente ou non authentifiee');
  }
  const roles = Array.isArray(session.roles) ? session.roles : [];

  // Politique de la ressource fictive ; toute ressource/action inconnue = refus.
  if (resource !== RESOURCE.path) return deny('ressource inconnue');
  let requiredRole;
  if (action === 'read') requiredRole = RESOURCE.readRole;
  else if (action === 'write') requiredRole = RESOURCE.writeRole;
  else return deny('action inconnue');
  if (!requiredRole) return deny('aucun role configure pour cette action');

  if (roles.includes(requiredRole)) {
    return { allowed: true, reason: 'role requis present : ' + requiredRole };
  }
  return deny('role requis manquant : ' + requiredRole);
}
