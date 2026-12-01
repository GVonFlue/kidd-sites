/** Split and reverse an address so it never appears whole in HTML or the RSC payload. */
export function protectEmail(email) {
  const [user, domain] = String(email).split('@');
  const rev = (s) => s.split('').reverse().join('');
  return { u: rev(user || ''), d: rev(domain || '') };
}
