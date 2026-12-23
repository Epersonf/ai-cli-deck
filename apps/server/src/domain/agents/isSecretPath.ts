const SECRET_NAMES = /^(?:\.env(?:\..*)?|\.npmrc|\.netrc|auth\.json|id_(?:rsa|dsa|ecdsa|ed25519)(?:\.pub)?|.*\.(?:pem|key|p12|pfx|keystore|jks)|.*token.*|agent-clients\.json)$/i;

/** Whether a path names a file that holds secrets (env files, keys, the deck's own token file) and must never be read by an agent. */
export function isSecretPath(path: string): boolean {
  const parts = path.split(/[\\/]+/).filter(Boolean);
  return parts.some((part) => SECRET_NAMES.test(part) || part === '.ssh' || part === '.gnupg');
}
