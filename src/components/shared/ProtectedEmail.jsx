'use client';

import { useEffect, useState } from 'react';

/**
 * The footer email, kept out of the HTML and out of the page payload.
 *
 * Scrapers read the raw HTML and the React payload looking for anything shaped
 * like name@domain. This component never receives the address in that shape:
 * the server passes the two halves reversed, and the browser puts them back
 * together after the page loads. People see the same mailto link as before.
 *
 * Without JavaScript (and to a bot that does not run it) the link is a plain
 * "Send a message" link to the contact page, which has the protected form.
 */
export default function ProtectedEmail({ u, d, fallbackHref = '/contact', className = '' }) {
  const [address, setAddress] = useState(null);

  useEffect(() => {
    const rev = (s) => s.split('').reverse().join('');
    setAddress(`${rev(u)}@${rev(d)}`);
  }, [u, d]);

  if (!address) {
    return (
      <a href={fallbackHref} className={className}>
        Send a message
      </a>
    );
  }

  return (
    <a href={`mailto:${address}`} className={className}>
      {address}
    </a>
  );
}

