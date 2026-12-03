'use client';

import { useState } from 'react';

/**
 * The footer email, click to reveal (launch check W13, 2026-12-03).
 *
 * The address is never in the HTML, the React payload or the rendered page
 * until a person clicks. The server passes the two halves reversed; the click
 * puts them back together. Scrapers, including ones that run JavaScript, see a
 * "Show email" link and nothing shaped like name@domain.
 *
 * Without JavaScript the link goes to the contact page, which has the
 * protected form, so nobody is stuck.
 */
export default function ProtectedEmail({ u, d, fallbackHref = '/contact', className = '' }) {
  const [address, setAddress] = useState(null);

  if (!address) {
    return (
      <a
        href={fallbackHref}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          const rev = (s) => s.split('').reverse().join('');
          setAddress(`${rev(u)}@${rev(d)}`);
        }}
      >
        Show email address
      </a>
    );
  }

  return (
    <a href={`mailto:${address}`} className={className}>
      {address}
    </a>
  );
}
