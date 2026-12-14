import React from 'react';
import { BookOpen, CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle, ListOrdered, ArrowRight } from 'lucide-react';
import { getProductEditorial } from '../data/productEditorial';
import { getGuidesForProject } from '../data/guidesData';

interface ProjectEditorialBlocksProps {
  projectId: string;
  projectName: string;
}

export const ProjectEditorialBlocks: React.FC<ProjectEditorialBlocksProps> = ({
  projectId,
  projectName,
}) => {
  const editorial = getProductEditorial(projectId);
  const relatedGuides = getGuidesForProject(projectId);

  if (!editorial && relatedGuides.length === 0) return null;

  return (
    <div className="flex flex-col gap-6">
      {editorial && (
        <>
          <section className="bg-[#121212] rounded-2xl p-6 md:p-8 border border-white/10">
            <h2 className="font-sora text-xl font-bold mb-4 text-white border-b border-white/10 pb-3">
              What Problem {projectName} Solves
            </h2>
            <p className="text-neutral-200 font-inter text-[15px] md:text-base leading-relaxed">
              {editorial.problemSolved}
            </p>
          </section>

          <section className="bg-[#121212] rounded-2xl p-6 md:p-8 border border-white/10">
            <h2 className="font-sora text-xl font-bold mb-4 flex items-center gap-2.5 text-white border-b border-white/10 pb-3">
              <ListOrdered className="w-5 h-5 text-blue-400 shrink-0" aria-hidden />
              <span>How to Use {projectName} Step by Step</span>
            </h2>
            <ol className="space-y-3 list-decimal list-inside text-neutral-200 font-inter text-[15px] md:text-base leading-relaxed">
              {editorial.howToUseSteps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-[#121212] rounded-2xl p-6 border border-white/10">
              <h2 className="font-sora text-lg font-bold mb-4 flex items-center gap-2 text-white border-b border-white/10 pb-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden />
                <span>Key Features</span>
              </h2>
              <ul className="space-y-2.5 text-neutral-200 font-inter text-[15px] leading-relaxed">
                {editorial.realFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-[#121212] rounded-2xl p-6 border border-white/10">
              <h2 className="font-sora text-lg font-bold mb-4 flex items-center gap-2 text-white border-b border-white/10 pb-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" aria-hidden />
                <span>Known Limitations</span>
              </h2>
              <ul className="space-y-2.5 text-neutral-200 font-inter text-[15px] leading-relaxed">
                {editorial.limitations.map((lim, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="bg-blue-950/20 rounded-2xl p-6 md:p-7 border border-blue-500/30">
            <h2 className="font-sora text-lg font-bold mb-3 flex items-center gap-2 text-white">
              <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" aria-hidden />
              <span>Privacy &amp; Lawful Use</span>
            </h2>
            <p className="text-neutral-200 font-inter text-[15px] leading-relaxed">
              {editorial.privacyAndLawfulUse}
            </p>
            {projectId === 'secret-prompts' && (
              <p className="mt-3 pt-3 border-t border-blue-500/20 text-sm text-neutral-200 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href="/SecretPrompts/dmca/"
                  className="text-amber-300 hover:text-amber-200 font-semibold underline"
                >
                  Report Content / DMCA
                </a>
                <a href="/SecretPrompts/terms/" className="text-blue-300 hover:text-blue-200 underline">
                  SecretPrompts Terms
                </a>
                <a href="/SecretPrompts/privacy/" className="text-blue-300 hover:text-blue-200 underline">
                  SecretPrompts Privacy
                </a>
                <a href="/SecretPrompts/contact/" className="text-blue-300 hover:text-blue-200 underline">
                  Contact
                </a>
              </p>
            )}
          </section>

          {editorial.faq.length > 0 && (
            <section className="bg-[#121212] rounded-2xl p-6 md:p-8 border border-white/10">
              <h2 className="font-sora text-xl font-bold mb-4 flex items-center gap-2.5 text-white border-b border-white/10 pb-3">
                <HelpCircle className="w-5 h-5 text-blue-400 shrink-0" aria-hidden />
                <span>Frequently Asked Questions</span>
              </h2>
              <div className="divide-y divide-white/10">
                {editorial.faq.map((item, idx) => (
                  <details key={idx} className="py-3.5 group" open={idx === 0}>
                    <summary className="cursor-pointer font-sora font-semibold text-base text-white list-none flex items-center justify-between gap-3 min-h-[44px]">
                      <span>{item.question}</span>
                      <span className="text-blue-400 text-sm font-mono shrink-0">+</span>
                    </summary>
                    <p className="mt-2 text-neutral-300 font-inter text-[15px] leading-relaxed">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {relatedGuides.length > 0 && (
        <section className="bg-[#121212] rounded-2xl p-6 md:p-8 border border-white/10">
          <h2 className="font-sora text-xl font-bold mb-4 flex items-center gap-2.5 text-white border-b border-white/10 pb-3">
            <BookOpen className="w-5 h-5 text-blue-400 shrink-0" aria-hidden />
            <span>Related nRnWorld Guides</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedGuides.map((guide) => (
              <a
                key={guide.slug}
                href={guide.url}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#171922] p-4 hover:border-blue-400/50 transition-colors"
              >
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-blue-300">
                    {guide.category}
                  </span>
                  <h3 className="font-sora text-base font-bold text-white mt-1 mb-1.5">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">{guide.summary}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-300">
                  <span>Read guide</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
