import { BookOpen, Volume2, X } from 'lucide-react';
import type { Vocabulary } from '@english-quest/shared';
import { TactileButton } from '@/components/ui/TactileButton';
import { speakText } from '@/services/speechService';

interface DictionaryInspectorModalProps {
  entry: Vocabulary;
  siblingSenses: Vocabulary[];
  bilingual: boolean;
  onSelectEntry: (next: Vocabulary) => void;
  onClose: () => void;
}

/** Displays complete bilingual dictionary metadata, dual UK/US IPA, usage traps, and semantic links. */
export function DictionaryInspectorModal({
  entry,
  siblingSenses,
  bilingual,
  onSelectEntry,
  onClose,
}: DictionaryInspectorModalProps) {
  const ukIpa = entry.ipaUk ?? entry.ipa;
  const usIpa = entry.ipaUs ?? entry.ipa;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dict-inspector-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#E5E5E5] bg-white p-5 shadow-2xl sm:p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#F0F0F0] pb-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#E9FCD9] px-2.5 py-0.5 text-xs font-black text-[#46A302]">
                <BookOpen className="h-3.5 w-3.5" />
                {entry.cefrLevel}
              </span>
              <span className="rounded-lg bg-[#F7F8FA] px-2.5 py-0.5 text-xs font-extrabold text-[#555555]">
                {entry.partOfSpeech}
              </span>
              {entry.register && (
                <span className="rounded-lg bg-[#F2FAFF] px-2.5 py-0.5 text-[11px] font-black uppercase text-[#0E8BC9]">
                  {entry.register}
                </span>
              )}
              {entry.senseLabel && (
                <span className="rounded-lg bg-[#F5EBFF] px-2.5 py-0.5 text-xs font-extrabold text-[#8E3FD6]">
                  Sense: {entry.senseLabel}
                </span>
              )}
            </div>
            <h2 id="dict-inspector-title" className="mt-2 text-2xl font-black text-[#3C3C3C]">
              {entry.word}
            </h2>
            <p className="text-xs font-bold text-[#777777]">{entry.category}</p>
          </div>
          <button
            type="button"
            aria-label="Close dictionary entry"
            onClick={onClose}
            className="rounded-xl border-2 border-[#E5E5E5] bg-[#F7F8FA] p-2 text-[#555555] hover:bg-[#EFEFEF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Dual UK / US Pronunciation */}
        <div className="flex flex-wrap gap-2">
          <TactileButton size="sm" variant="secondary" onClick={() => speakText(entry.word, { accent: 'en-GB' })}>
            <Volume2 className="h-4 w-4" />
            UK {ukIpa}
          </TactileButton>
          <TactileButton size="sm" variant="outline" onClick={() => speakText(entry.word, { accent: 'en-US' })}>
            <Volume2 className="h-4 w-4" />
            US {usIpa}
          </TactileButton>
          <TactileButton
            size="sm"
            variant="outline"
            onClick={() => speakText(entry.exampleSentence, { accent: 'en-US' })}
          >
            <Volume2 className="h-4 w-4" />
            Hear Example
          </TactileButton>
        </div>

        {/* Core Definition & Bilingual Gloss */}
        <div className="space-y-2 rounded-2xl border border-[#E5E5E5] bg-[#F7F8FA] p-4">
          <p className="text-sm font-black text-[#3C3C3C]">{entry.definition}</p>
          {entry.detailedDefinition && (
            <p className="text-xs font-semibold text-[#555555]">{entry.detailedDefinition}</p>
          )}
          <p className="text-sm font-extrabold text-[#46A302]">VI: {entry.vietnameseTranslation}</p>
          <div className="mt-2 rounded-xl border border-[#E5E5E5] bg-white p-3 space-y-1">
            <p className="text-sm italic font-semibold text-[#444444]">
              &ldquo;{entry.exampleSentence}&rdquo;
            </p>
            {bilingual && entry.exampleTranslationVi && (
              <p className="text-xs font-bold text-[#0E8BC9]">{entry.exampleTranslationVi}</p>
            )}
          </div>
        </div>

        {/* Patterns, Restrictions & Common Mistakes */}
        {(entry.grammaticalPatterns?.length ||
          entry.usageRestrictions ||
          entry.usageNote ||
          entry.commonMistakes?.length) && (
          <div className="space-y-2 rounded-2xl border border-[#FFE5B4] bg-[#FFFDF5] p-4 text-xs">
            {entry.grammaticalPatterns && entry.grammaticalPatterns.length > 0 && (
              <div>
                <p className="font-black uppercase text-[#9E6B00]">Grammar Patterns</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {entry.grammaticalPatterns.map((p) => (
                    <span key={p} className="rounded-lg border border-[#F5DDA9] bg-white px-2 py-0.5 font-bold text-[#6E4900]">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {entry.usageRestrictions && (
              <p className="font-bold text-[#B35C00]">
                Register / Usage Note: {entry.usageRestrictions}
              </p>
            )}
            {entry.usageNote && (
              <p className="font-bold text-[#7A5901]">Usage Tip: {entry.usageNote}</p>
            )}
            {entry.commonMistakes && entry.commonMistakes.length > 0 && (
              <div>
                <p className="font-black uppercase text-[#C93B2B]">Common Traps to Avoid</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 font-semibold text-[#7A271A]">
                  {entry.commonMistakes.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Word Family, Collocations, Synonyms & Antonyms */}
        <div className="grid gap-3 sm:grid-cols-2 text-xs">
          {entry.collocations.length > 0 && (
            <div className="rounded-2xl border border-[#E5E5E5] p-3">
              <p className="font-black uppercase text-[#777777]">Natural Collocations</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {entry.collocations.map((c) => (
                  <span key={c} className="rounded-lg bg-[#F2FAFF] px-2 py-0.5 font-bold text-[#0E8BC9]">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}
          {entry.wordFamily.length > 0 && (
            <div className="rounded-2xl border border-[#E5E5E5] p-3">
              <p className="font-black uppercase text-[#777777]">Word Family</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {entry.wordFamily.map((wf) => (
                  <span key={wf} className="rounded-lg bg-[#E9FCD9] px-2 py-0.5 font-bold text-[#46A302]">
                    {wf}
                  </span>
                ))}
              </div>
            </div>
          )}
          {entry.synonyms.length > 0 && (
            <div className="rounded-2xl border border-[#E5E5E5] p-3">
              <p className="font-black uppercase text-[#777777]">Synonyms</p>
              <p className="mt-1 font-bold text-[#3C3C3C]">{entry.synonyms.join(', ')}</p>
            </div>
          )}
          {entry.antonyms.length > 0 && (
            <div className="rounded-2xl border border-[#E5E5E5] p-3">
              <p className="font-black uppercase text-[#777777]">Antonyms</p>
              <p className="mt-1 font-bold text-[#3C3C3C]">{entry.antonyms.join(', ')}</p>
            </div>
          )}
        </div>

        {/* Sibling Polysemous Senses */}
        {siblingSenses.length > 0 && (
          <div className="rounded-2xl border border-[#E6D6FC] bg-[#FAF5FF] p-3 text-xs">
            <p className="font-black uppercase text-[#6D28D9]">Related Senses of &ldquo;{entry.word}&rdquo;</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {siblingSenses.map((sib) => (
                <button
                  key={sib.id}
                  type="button"
                  onClick={() => onSelectEntry(sib)}
                  className="rounded-xl border border-[#D8B4FE] bg-white px-2.5 py-1 font-bold text-[#6D28D9] hover:bg-[#F3E8FF]"
                >
                  {sib.partOfSpeech} {sib.senseLabel ? `(${sib.senseLabel})` : `(${sib.cefrLevel})`}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Linked Knowledge Graph Edges */}
        {entry.knowledgeLinks && entry.knowledgeLinks.length > 0 && (
          <div className="rounded-2xl border border-[#E5E5E5] p-3 text-xs">
            <p className="font-black uppercase text-[#777777]">Knowledge Graph Connections</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {entry.knowledgeLinks.map((link) => (
                <span
                  key={`${link.relation}-${link.targetId}`}
                  className="rounded-lg border border-[#E5E5E5] bg-[#F7F8FA] px-2 py-0.5 font-bold text-[#444444]"
                >
                  {link.relation.replace(/_/g, ' ')}: {link.targetWord}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
