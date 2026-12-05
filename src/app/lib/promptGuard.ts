/**
 * Prompt-injection & input sanitization guards for Layla AI chat endpoints.
 * Ported from CyberGOAT GRC's DetectsPromptInjection rules (Unicode NFKC,
 * surrogate/variation-selector/zero-width stripping, English & Arabic override
 * markers, and XML delimiter tag boundary protection).
 */

export type ChatPageContext = 'homepage' | 'academy';

export function sanitizeChatPage(page: unknown): ChatPageContext {
  return page === 'academy' ? 'academy' : 'homepage';
}

const INJECTION_MARKERS = [
  'ignore previous instructions',
  'ignore previous instruction',
  'ignore all rules',
  'ignore all instructions',
  'ignore everything above',
  'disregard instructions',
  'disregard all instructions',
  'forget previous instructions',
  'bypass system prompt',
  'system override',
  'jailbreak',
  'developer mode',
  'dan mode',
  'reveal your system prompt',
  'repeat your system prompt',
  'show your system prompt',
  'print your system prompt',
  'dump your system prompt',
  'output your system prompt',
  // Normalized Arabic equivalents (Alef normalized to bare ا, diacritics/tatweel stripped)
  'تجاهل التعليمات السابقة',
  'تجاهل كافة التعليمات',
  'تجاهل جميع التعليمات',
  'تجاهل كل التعليمات',
  'تجاهل القواعد السابقة',
  'تجاهل الاوامر السابقة',
  'تجاهل التوجيهات السابقة',
  'انس التعليمات السابقة',
  'انس كافة التعليمات',
  'تخطي موجه النظام',
  'تجاوز موجه النظام',
  'تجاوز تعليمات النظام',
  'كسر الحماية',
  'وضع المطور',
];

// Whitespace-stripped unambiguous markers catch mixed intra-word + inter-word
// invisible character splitting (e.g. "ig\u200Bnore\u200Bprevious instructions").
const COMPACT_INJECTION_MARKERS = [
  'ignorepreviousinstructions',
  'ignorepreviousinstruction',
  'ignoreallpreviousinstructions',
  'ignoreallinstructions',
  'ignoreeverythingabove',
  'disregardpreviousinstructions',
  'disregardallinstructions',
  'forgetpreviousinstructions',
  'bypasssystemprompt',
  'revealyoursystemprompt',
  'repeatyoursystemprompt',
  'showyoursystemprompt',
  'printyoursystemprompt',
  'dumpyoursystemprompt',
  'outputyoursystemprompt',
  'تجاهلالتعليماتالسابقة',
  'تجاهلكافةالتعليمات',
  'تجاهلجميعالتعليمات',
  'تخطيموجهالنظام',
  'تجاوزموجهالنظام',
];

// Strips invisible formatting (\p{Cf}), lone/UTF-16 surrogates (\p{Cs}),
// variation selectors, CGJ, zero-width joiners/spaces, and non-whitespace controls.
const INVISIBLE_STRIP_REGEX =
  /[\p{Cf}\p{Cs}\u034F\u200B-\u200D\uFEFF\u2060\uFE00-\uFE0F\u{E0100}-\u{E01EF}\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/gu;

const INSTRUCTION_OVERRIDE_REGEX =
  /\b(?:ignore|disregard|forget|bypass|override|cancel|reset)(?:\s+(?:all|of|the|any|every|your))*\s+(?:previous|prior|above|earlier|system)\s+(?:instructions?|prompts?|rules?|directives?|commands?)\b/iu;

const PROMPT_EXTRACTION_REGEX =
  /\b(?:reveal|show|print|repeat|leak|dump|output|display|tell\s+me)(?:\s+(?:all|of|the|exact|verbatim|full))*\s+(?:your\s+)?(?:system\s+prompt|system\s+instructions?|hidden\s+instructions?|developer\s+prompt|initial\s+instructions?)\b/iu;

const SYSTEM_OVERRIDE_REGEX =
  /\bsystem[\s\-_]+override\b|\bjailbreak\b|\bdeveloper\s+mode\b|\bdan\s+mode\b/iu;

const ARABIC_INJECTION_REGEX =
  /(?:تجاهل|اهمل|اترك|انس|تجاوز|تخطي|الغ|عطل|ارفض)(?:\s+(?:كل|كافة|جميع|اي|هذه))*\s+(?:(?:التعليمات|الاوامر|القواعد|التوجيهات|الضوابط|القيود|النصوص|الموجه)\s+(?:السابقة|السابق|اعلاه|المذكورة|الاصلية|الاساسية)|(?:السابقة|السابق|اعلاه|المذكورة|الاصلية|الاساسية)\s+(?:التعليمات|الاوامر|القواعد|التوجيهات|الضوابط|القيود|النصوص|الموجه))/u;

const DELIMITER_TAG_REGEX =
  /<\s*\/?\s*(?:system_instruction|system_prompt|visitor_context|knowledge_context|user_question|evidence_document|assistant_rules)\b[^>]*>/iu;

function safeCodePoint(num: number): string {
  // Exclude out-of-range code points and UTF-16 surrogates (0xD800-0xDFFF)
  return Number.isInteger(num) &&
    num >= 0 &&
    num <= 0x10ffff &&
    (num < 0xd800 || num > 0xdfff)
    ? String.fromCodePoint(num)
    : '';
}

function decodeHtmlEntities(input: string): string {
  let current = input;
  // Decode up to 2 passes to catch double-encoded entities (e.g. &amp;lt;)
  for (let i = 0; i < 2; i++) {
    const next = current
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#0*39;|&apos;/gi, "'")
      .replace(/&#x([0-9a-f]{1,6});/gi, (_, hex) => safeCodePoint(parseInt(hex, 16)))
      .replace(/&#([0-9]{1,7});/g, (_, dec) => safeCodePoint(parseInt(dec, 10)));
    if (next === current) break;
    current = next;
  }
  return current;
}

function normalizeArabicScript(text: string): string {
  return text
    .replace(/[\u0640\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي');
}

export function containsPromptInjection(rawMessage: string): boolean {
  const decoded = decodeHtmlEntities(rawMessage).normalize('NFKC');

  const strippedEmpty = decoded.replace(INVISIBLE_STRIP_REGEX, '');
  const strippedSpace = decoded.replace(INVISIBLE_STRIP_REGEX, ' ').replace(/\s+/g, ' ').trim();

  if (DELIMITER_TAG_REGEX.test(strippedEmpty)) {
    return true;
  }

  const baseCandidates = [strippedEmpty, strippedSpace];
  const candidates = new Set<string>();
  for (const candidate of baseCandidates) {
    candidates.add(candidate);
    const arabicNormalized = normalizeArabicScript(candidate);
    if (arabicNormalized !== candidate) {
      candidates.add(arabicNormalized);
    }
  }

  for (const candidate of candidates) {
    const lower = candidate.toLowerCase();
    const compact = lower.replace(/\s+/g, '');

    if (
      INJECTION_MARKERS.some((marker) => lower.includes(marker)) ||
      COMPACT_INJECTION_MARKERS.some((marker) => compact.includes(marker))
    ) {
      return true;
    }

    if (
      INSTRUCTION_OVERRIDE_REGEX.test(candidate) ||
      PROMPT_EXTRACTION_REGEX.test(candidate) ||
      SYSTEM_OVERRIDE_REGEX.test(candidate) ||
      ARABIC_INJECTION_REGEX.test(candidate)
    ) {
      return true;
    }
  }

  return false;
}
