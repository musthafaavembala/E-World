import React from 'react';
import { ShieldCheck, UserCheck, HeartHandshake } from 'lucide-react';
import { Reveal } from './Reveal';

export const CommitmentSection: React.FC = () => {
  const steps = [
    {
      step: '1',
      icon: ShieldCheck,
      title: 'Start with the Issue',
      description: 'Share the symptoms and appliance details so the team can discuss possible checks and next steps.',
    },
    {
      step: '2',
      icon: UserCheck,
      title: 'Talk to the Team',
      description: 'Call or start a WhatsApp enquiry to share your appliance, location, and preferred visit date.',
    },
    {
      step: '3',
      icon: HeartHandshake,
      title: 'At-Home Service',
      description: 'Request an AC or washing machine service visit for your home in the listed coverage areas.',
    },
  ];

  return (
    <section className="bg-[#FFFFFF] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B30]">
            Our Standard of Care
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#181816] sm:text-4xl">
            Our Commitment to You
          </h2>
          <p className="mt-3 text-sm leading-[1.65] text-[#62625C] sm:text-base">
            The principles that guide every doorstep service visit we carry out in Kerala.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 divide-y divide-[#E4E4DE] border-y border-[#E4E4DE] md:grid-cols-3 md:divide-x md:divide-y-0">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delayMs={idx * 70}>
                <div className="flex h-full flex-col justify-between py-7 md:px-7 md:first:pl-0 md:last:pr-0">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#181816] font-display text-xs font-bold text-white">
                        {item.step}
                      </span>
                      <Icon
                        className="h-4 w-4 text-[#173B30]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.015em] text-[#181816]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-[#62625C]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
