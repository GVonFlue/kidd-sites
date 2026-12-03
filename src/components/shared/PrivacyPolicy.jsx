import Section from './Section';
import PhoneLink from './PhoneLink';

/**
 * Privacy policy, shared by both brands (launch check W15, 2026-12-03).
 *
 * Written from what the code actually does: the lead forms (src/app/api/lead,
 * src/lib/leads.js), the chat assistant (src/app/api/chat) and hosting. If any
 * of those change (analytics, texting campaigns, a new destination for leads),
 * update this page in the same PR.
 */
const EFFECTIVE = 'December 3, 2026';

export default function PrivacyPolicy({ brand }) {
  const who = brand.name;
  const a = brand.address;
  const sections = [
    {
      h: 'What we collect',
      p: [
        `When you fill in a form on this site or leave details with the chat assistant, we collect what you type: usually your name, phone number, email address, a property address and your message.`,
        `Like almost every website, our hosting provider records basic technical information when you visit, such as your IP address, browser type and the pages you open. We do not use advertising trackers or sell anything based on your visits.`,
      ],
    },
    {
      h: 'How we use it',
      p: [
        `To answer your request: a valuation, an analysis, a guide, a showing, a maintenance issue or a question. That can mean a reply by phone, text or email about the thing you asked for.`,
        `To keep a record of your request so ${brand.personName} can follow up and nothing gets lost. We do not add you to a marketing list because you asked one question.`,
      ],
    },
    {
      h: 'Who we share it with',
      p: [
        `Your details go to the tools we use to run the business: our customer records system, a secure spreadsheet that backs it up, and our website host. The chat assistant sends the conversation to an AI service so it can write a reply. These providers handle the information for us and not for their own marketing.`,
        `We do not sell or rent your personal information. We may share it if the law requires it, or with the people you ask us to involve, such as a lender, inspector or the other side of a transaction you are part of.`,
      ],
    },
    {
      h: 'How long we keep it',
      p: [
        `As long as we need it to help you and to meet our legal and record-keeping duties as a real estate and property management business. After that we delete it or keep it only where the law requires.`,
      ],
    },
    {
      h: 'Your choices',
      p: [
        `You can ask what we hold about you, ask us to correct it, or ask us to delete it. You can also tell us to stop contacting you at any time, and we will. Reply STOP to any text, or use the contact details below.`,
      ],
    },
    {
      h: 'Children',
      p: [`This site is for adults. We do not knowingly collect information from anyone under 18.`],
    },
    {
      h: 'Changes',
      p: [`If we change how we handle your information, we will update this page and the date at the top.`],
    },
  ];

  return (
    <Section tone="surface">
      <div className="max-w-prose">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent-ink">Effective {EFFECTIVE}</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] md:text-4xl">Privacy policy</h1>
        <p className="mt-6 text-lg leading-relaxed">
          This policy covers {who} and the website you are on. It explains, in plain terms, what we collect when you
          contact us through this site and what we do with it.
        </p>
        {sections.map((s) => (
          <div key={s.h} className="mt-10">
            <h2 className="font-display text-xl font-bold tracking-[-0.02em] md:text-2xl">{s.h}</h2>
            {s.p.map((t) => (
              <p key={t.slice(0, 40)} className="mt-4 leading-relaxed">{t}</p>
            ))}
          </div>
        ))}
        <div className="mt-10">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] md:text-2xl">Contact</h2>
          <p className="mt-4 leading-relaxed">
            {brand.personName}, {who}
            {a ? (
              <>
                <br />
                {a.street}, {a.city}, {a.state} {a.zip}
              </>
            ) : null}
          </p>
          <div className="mt-2 flex flex-col items-start">
            <PhoneLink phone={brand.phone} showLabel />
            <a href="/contact" className="inline-flex min-h-[44px] items-center underline underline-offset-4">
              Send a message through the contact page
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
