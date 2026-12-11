'use client';

import { useCart } from '@/components/cart-context';
import { siteConfig } from '@/lib/site-config';

export default function Checkout() {
  const { items, subtotal } = useCart();

  return (
    <main className="wrap page-space">
      <p className="eyebrow">ALMOST YOURS</p>
      <h1 className="page-title">
        Checkout <em>details.</em>
      </h1>

      {!items.length ? (
        <p>Your bag is empty. Add a product before checkout.</p>
      ) : (
        <div className="checkout-note">
          <h2>Enquiry &amp; Checkout Preview</h2>
          <p>
            This storefront prototype is ready for payment integration once
            verified business details are connected. In the meantime, you can
            share your selection directly via WhatsApp.
          </p>
          <p>
            <b>Current bag total: ₹{subtotal.toLocaleString('en-IN')}</b>
          </p>
          <a
            className="button button-dark"
            href={siteConfig.whatsappUrl(
              `Hi Craftidious, I would like help placing an order. My bag total is ₹${subtotal.toLocaleString('en-IN')}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Continue order on WhatsApp
          </a>
          <p className="detail-small">
            This is a temporary enquiry route, not a completed online payment.
          </p>
        </div>
      )}
    </main>
  );
}
