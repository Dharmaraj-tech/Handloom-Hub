
import Link from "next/link";

const eligibleCases = [
  {
    number: "01",
    title: "Damaged on delivery",
    description:
      "Your product arrives physically damaged, torn, broken, or in an unacceptable condition.",
    icon: "📦",
  },
  {
    number: "02",
    title: "Defective product",
    description:
      "The product has a manufacturing defect or does not function as it is supposed to.",
    icon: "⚠️",
  },
  {
    number: "03",
    title: "Wrong product received",
    description:
      "The item delivered is different from the product you ordered, such as a different design or product.",
    icon: "🔄",
  },
];

const steps = [
  {
    number: "1",
    title: "Contact our support team",
    description:
      "Get in touch with us as soon as possible after receiving the product. Mention your order ID and explain the issue.",
  },
  {
    number: "2",
    title: "Share product evidence",
    description:
      "Provide clear photographs or videos showing the damage, defect, or incorrect product. Keep the original packaging until the issue is reviewed.",
  },
  {
    number: "3",
    title: "Review and verification",
    description:
      "Our team will review your request and may coordinate with the respective seller to verify the reported issue.",
  },
  {
    number: "4",
    title: "Resolution",
    description:
      "If the request is approved, we will communicate the applicable return, replacement, or refund arrangement.",
  },
];

const faqs = [
  {
    question: "Can I return a product if I simply don't like it?",
    answer:
      "No. Handloom Hub does not accept change-of-mind returns. Returns are considered only for products that arrive damaged, defective, or different from what was ordered.",
  },
  {
    question: "What if I receive a damaged product?",
    answer:
      "Contact our support team as soon as possible. Share your order ID and clear photographs or videos showing the damage so that the issue can be reviewed.",
  },
  {
    question: "Can I request a return for the wrong product?",
    answer:
      "Yes. If the delivered product is different from the item you ordered, contact our support team with your order details and supporting photographs.",
  },
  {
    question: "Will I automatically receive a refund after raising a request?",
    answer:
      "No. Raising a request does not automatically guarantee a refund. The reported issue will be reviewed, and the available resolution will be communicated after verification.",
  },
  {
    question: "How long does a refund take?",
    answer:
      "The applicable refund timeline will be communicated after your request is reviewed and approved. The time taken may depend on the payment provider and banking process.",
  },
  {
    question: "Can I cancel an order after it has been dispatched?",
    answer:
      "Once an order has been dispatched, cancellation may no longer be possible. Contact our support team for guidance if you have a concern about an already-dispatched order.",
  },
];

export default function CancellationRefundPage() {
  return (
    <main className="min-h-screen bg-[#F7F2E8] text-[#2B1F1D]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#2B1F1D] px-5 pb-14 pt-20 text-[#F7F2E8] sm:px-8 sm:pb-20 sm:pt-24">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#C5A46D]/20" />
        <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-[#C5A46D]/20" />

        <div className="relative mx-auto max-w-6xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#C5A46D]">
            Customer Support
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Cancellation & Refund
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#E8DDD0] sm:text-lg">
            We want you to receive exactly what you ordered. If your
            handloom product arrives damaged, defective, or incorrect,
            here is how you can request a resolution.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#C5A46D] px-7 py-3.5 text-sm font-bold text-[#2B1F1D] transition hover:bg-[#E5B869]"
            >
              Contact Support →
            </Link>
            <Link
              href="/track-order"
              className="inline-flex items-center rounded-full border border-[#C5A46D]/60 px-7 py-3.5 text-sm font-semibold text-[#F7F2E8] transition hover:bg-white/10"
            >
              Track My Order
            </Link>
          </div>
        </div>
      </section>

      {/* Policy highlight */}
      <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-16">
        <div className="grid gap-6 rounded-2xl border border-[#C5A46D]/40 bg-white p-6 shadow-sm sm:grid-cols-[1fr_auto] sm:items-center sm:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7440]">
              Our return policy
            </p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Returns are accepted only for valid product issues.
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#6E6259]">
              We consider return requests for damaged, defective, or
              incorrect products. We do not accept returns simply because
              a customer changes their mind or no longer wants the item.
            </p>
          </div>
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F7F2E8] text-4xl">
            ↩️
          </div>
        </div>
      </section>

      {/* Eligible cases */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7440]">
            Return eligibility
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            When can you request a return?
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#75675D]">
            You can contact us for a return review if your order falls
            under one of these three situations.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {eligibleCases.map((item) => (
            <article
              key={item.number}
              className="rounded-2xl border border-[#E6D9C7] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold tracking-widest text-[#B08A52]">
                  {item.number}
                </span>
                <span className="text-3xl">{item.icon}</span>
              </div>
              <h3 className="mt-7 text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#75675D]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-[#EDE4D5] px-6 py-5">
          <p className="text-sm leading-7 text-[#55443B]">
            <strong>Not eligible:</strong> Change-of-mind requests,
            personal preference, or simply deciding that you no longer
            want the product are not accepted as return reasons.
          </p>
        </div>
      </section>

      {/* Return process */}
      <section className="bg-[#EFE6D8] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7440]">
              What happens next?
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              How to request a return
            </h2>
            <p className="mt-3 leading-7 text-[#75675D]">
              Follow these steps so our team can understand and review
              your concern.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2B1F1D] text-lg font-bold text-[#E5B869]">
                  {step.number}
                </div>
                <div className="pb-5">
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#75675D]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refund information */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7440]">
              Refund information
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              What happens after approval?
            </h2>
            <p className="mt-5 leading-8 text-[#75675D]">
              If a return request is approved after verification, our
              support team will explain the available resolution for
              your order.
            </p>
            <p className="mt-4 leading-8 text-[#75675D]">
              Where a refund is approved, the refund process and expected
              timeline will be communicated to you. The time taken for
              the amount to appear may depend on the payment provider
              and your bank.
            </p>
          </div>

          <div className="rounded-2xl bg-[#2B1F1D] p-8 text-[#F7F2E8] sm:p-10">
            <div className="text-3xl">💳</div>
            <h3 className="mt-5 text-2xl font-bold text-white">
              Refunds are subject to verification
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#E8DDD0]">
              A refund is not automatic when a complaint is submitted.
              Our team must first review the reported issue and confirm
              that it qualifies under this policy.
            </p>
            <div className="mt-7 border-t border-white/15 pt-5">
              <p className="text-sm leading-7 text-[#E8DDD0]">
                Please keep your order details and any relevant product
                photographs available when contacting support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cancellation */}
      <section className="border-y border-[#E6D9C7] bg-white px-5 py-14 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-[auto_1fr] sm:items-start">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F2E8] text-2xl">
            ✋
          </div>
          <div>
            <h2 className="text-2xl font-bold">Order cancellation</h2>
            <p className="mt-3 max-w-3xl leading-8 text-[#75675D]">
              If you wish to cancel an order, contact our support team
              as soon as possible and provide your order ID. Cancellation
              may not be possible once the order has been dispatched.
              Our team will check the order status and explain the
              available options.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7440]">
            Need clarification?
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-[#E6D9C7] bg-white p-5 open:border-[#C5A46D]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                <span>{faq.question}</span>
                <span className="shrink-0 text-xl text-[#9A7440] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 border-t border-[#EFE6D8] pt-4 text-sm leading-7 text-[#75675D]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#2B1F1D] px-5 py-16 text-center text-[#F7F2E8] sm:px-8">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A46D]">
            We are here to help
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Having an issue with your order?
          </h2>
          <p className="mt-4 leading-7 text-[#E8DDD0]">
            Tell us what happened. Share your order details and our
            support team can help you with the next steps.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-[#C5A46D] px-8 py-3.5 text-sm font-bold text-[#2B1F1D] transition hover:bg-[#E5B869]"
          >
            Get in Touch →
          </Link>
        </div>
      </section>
    </main>
  );
}
