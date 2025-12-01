import React from "react";

const ReturnPolicy = () => {
  return (
    <div className="mt-[120px] w-full px-6 md:px-16 py-12 bg-gray-100 min-h-screen page-animation">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-200 max-w-4xl mx-auto">

        <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6">
          Return & Refund Policy
        </h1>

        <p className="text-gray-700 leading-relaxed mb-6">
          At <span className="font-semibold text-blue-900">RaynottBuy</span>, we
          want you to have a smooth shopping experience. If you're not satisfied
          with your purchase, our return & refund policy ensures quick and easy resolutions.
        </p>

        {/* SECTION 1 */}
        <h2 className="text-xl font-bold text-blue-900 mb-3">
          1. Eligibility for Return
        </h2>
        <ul className="text-gray-700 list-disc ml-6 mb-6 space-y-2">
          <li>The item must be in unused condition.</li>
          <li>All original tags, labels, and packaging must be intact.</li>
          <li>Request must be made within <strong>7 days</strong> of delivery.</li>
          <li>Product must not be damaged, altered, or used.</li>
        </ul>

        {/* SECTION 2 */}
        <h2 className="text-xl font-bold text-blue-900 mb-3">
          2. Non-Returnable Items
        </h2>
        <ul className="text-gray-700 list-disc ml-6 mb-6 space-y-2">
          <li>Personal care products (Cosmetics, perfumes, etc.)</li>
          <li>Innerwear, swimwear, and hygiene-sensitive items</li>
          <li>Digital products and gift cards</li>
          <li>Items purchased during clearance or final sale</li>
        </ul>

        {/* SECTION 3 */}
        <h2 className="text-xl font-bold text-blue-900 mb-3">
          3. Refund Process
        </h2>
        <p className="text-gray-700 mb-4">
          Once we receive and inspect your returned product:
        </p>
        <ul className="text-gray-700 list-disc ml-6 mb-6 space-y-2">
          <li>Refund will be processed within <strong>5–7 business days</strong>.</li>
          <li>Refund will be credited to your original payment method.</li>
          <li>A confirmation email/SMS will be sent once the refund is completed.</li>
        </ul>

        {/* SECTION 4 */}
        <h2 className="text-xl font-bold text-blue-900 mb-3">
          4. Exchange Policy
        </h2>
        <p className="text-gray-700 mb-6">
          Exchanges are available for size, color, or defective items depending on stock availability.
        </p>

        {/* SECTION 5 */}
        <h2 className="text-xl font-bold text-blue-900 mb-3">
          5. Order Cancellation
        </h2>
        <p className="text-gray-700 mb-6">
          You may cancel your order if it has not yet been shipped. Once shipped, cancellation is not possible.
        </p>

        {/* SECTION 6 */}
        <h2 className="text-xl font-bold text-blue-900 mb-3">
          6. Contact Support
        </h2>
        <p className="text-gray-700">
          If you need help with returns or refunds, contact our team:
        </p>
        <ul className="text-gray-700 list-disc ml-6 mt-2 space-y-1">
          <li>Email: <strong>support@raynottbuy.com</strong></li>
          <li>Phone: <strong>+91 98765 43210</strong></li>
          <li>Available: Mon–Sat (9 AM – 7 PM)</li>
        </ul>

      </div>
    </div>
  );
};

export default ReturnPolicy;
