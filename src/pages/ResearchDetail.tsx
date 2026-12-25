import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Users,
} from 'lucide-react';
import ResearchVisual3D from '../components/ResearchVisual3D';
import { getPaperBySlug } from '../data/research';

export default function ResearchDetail() {
  const { slug } = useParams<{ slug: string }>();
  const paper = slug ? getPaperBySlug(slug) : undefined;

  const [pdfExpanded, setPdfExpanded] = useState(false);
  const [viewerMode, setViewerMode] = useState<'native' | 'google'>('native');
  const [citationTab, setCitationTab] = useState<'bibtex' | 'apa'>('bibtex');
  const [copiedCitation, setCopiedCitation] = useState(false);

  if (!paper) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="eyebrow">404 • PAPER NOT FOUND</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          Research paper not found
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-[#94A3B8]">
          The paper you requested does not exist or may have been moved.
        </p>
        <Link
          to="/research"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#22D3EE] dark:text-[#0B0F19]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Research
        </Link>
      </div>
    );
  }

  const activeCitation =
    citationTab === 'bibtex' ? paper.bibtex : paper.apaCitation;

  // Resolve absolute URL so inline PDF iframes work reliably under HashRouter on GitHub Pages
  const resolvedPdfUrl = (() => {
    if (/^https?:\/\//i.test(paper.pdfUrl)) {
      return paper.pdfUrl;
    }
    const baseDir = window.location.href.split('#')[0].replace(/\/[^/]*\.html$/i, '/');
    const normalizedBase = baseDir.endsWith('/') ? baseDir : `${baseDir}/`;
    const cleanRel = paper.pdfUrl.replace(/^\.?\//, '');
    return `${normalizedBase}${cleanRel}`;
  })();

  const iframeSrc =
    viewerMode === 'google'
      ? `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(resolvedPdfUrl)}`
      : `${resolvedPdfUrl}#view=FitH`;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(activeCitation);
      setCopiedCitation(true);
      window.setTimeout(() => setCopiedCitation(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Breadcrumb */}
      <Link
        to="/research"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 transition-colors hover:text-cyan-800 dark:text-[#22D3EE] dark:hover:text-[#67E8F9]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Research
      </Link>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-6 border-b border-slate-200/80 pb-8 dark:border-[#1F2937]"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan-800 dark:border-[#22D3EE]/30 dark:text-[#22D3EE]">
          <BookOpen className="h-3.5 w-3.5" />
          {paper.badgeText}
        </span>

        <h1 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-slate-900 dark:text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem]">
          {paper.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-slate-600 dark:text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4 text-cyan-700 dark:text-[#22D3EE]" />
            {paper.authors.join(', ')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-emerald-600 dark:text-[#10B981]" />
            {paper.date}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
            href={resolvedPdfUrl}
            download
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110 dark:from-[#22D3EE] dark:to-[#10B981] dark:text-[#0B0F19]"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>

          {paper.externalUrl && (
            <a
              href={paper.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-cyan-500/50 dark:border-[#1F2937] dark:bg-[#111827] dark:text-[#F8FAFC] dark:hover:border-[#22D3EE]/50"
            >
              <ExternalLink className="h-4 w-4" />
              External Link
            </a>
          )}

          {paper.codeUrl && (
            <a
              href={paper.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-cyan-500/50 dark:border-[#1F2937] dark:bg-[#111827] dark:text-[#F8FAFC] dark:hover:border-[#22D3EE]/50"
            >
              <Code2 className="h-4 w-4" />
              View Code
            </a>
          )}
        </div>
      </motion.header>

      {/* Interactive 3D Visual Header */}
      <div className="mt-8">
        <ResearchVisual3D
          category={paper.category}
          heightClass="h-48 sm:h-60"
        />
      </div>

      {/* 2-Column Layout */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left Column: Abstract, Contributions, Inline PDF Viewer */}
        <div className="space-y-8 lg:col-span-8">
          {/* Abstract */}
          <section className="surface-card p-6 sm:p-8">
            <h2 className="eyebrow">ABSTRACT</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              {paper.abstract}
            </p>
          </section>

          {/* Key Contributions */}
          <section className="surface-card p-6 sm:p-8">
            <h2 className="eyebrow">KEY CONTRIBUTIONS</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              {paper.keyContributions.map((contribution) => (
                <li key={contribution} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500 dark:bg-[#10B981]" />
                  <span>{contribution}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Expandable Inline PDF Viewer */}
          <section className="surface-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 px-6 py-4 dark:border-[#1F2937]">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-cyan-700 dark:text-[#22D3EE]" />
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-[#F8FAFC]">
                  Inline PDF Preview
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPdfExpanded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/40 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-[#22D3EE]"
              >
                {pdfExpanded ? (
                  <>
                    Collapse Viewer
                    <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    Expand Viewer
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>

            {pdfExpanded ? (
              <div className="p-4 sm:p-6">
                {/* Viewer Mode Switcher & Open in New Tab */}
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-[#1F2937] dark:bg-[#0B0F19]">
                    <button
                      type="button"
                      onClick={() => setViewerMode('native')}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                        viewerMode === 'native'
                          ? 'bg-cyan-600 text-white dark:bg-[#22D3EE] dark:text-[#0B0F19]'
                          : 'text-slate-600 dark:text-[#94A3B8]'
                      }`}
                    >
                      Browser PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewerMode('google')}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                        viewerMode === 'google'
                          ? 'bg-cyan-600 text-white dark:bg-[#22D3EE] dark:text-[#0B0F19]'
                          : 'text-slate-600 dark:text-[#94A3B8]'
                      }`}
                    >
                      Google Viewer
                    </button>
                  </div>

                  <a
                    href={resolvedPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 hover:underline dark:text-[#22D3EE]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open in New Tab
                  </a>
                </div>

                {/* Embedded PDF Iframe (works on desktop & via Google Viewer on mobile) */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-[#1F2937] dark:bg-[#0B0F19]">
                  <iframe
                    key={`${paper.slug}-${viewerMode}`}
                    src={iframeSrc}
                    title={`PDF preview of ${paper.title}`}
                    className="h-[520px] w-full sm:h-[680px]"
                    loading="lazy"
                  />
                </div>

                {/* Download & Fallback Bar */}
                <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-4 text-center dark:border-[#1F2937] dark:bg-[#0B0F19] sm:flex-row sm:text-left">
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    If the inline preview doesn&apos;t load in your browser, switch to{' '}
                    <span className="font-mono font-semibold text-cyan-700 dark:text-[#22D3EE]">
                      Google Viewer
                    </span>{' '}
                    above or open the PDF directly.
                  </p>
                  <a
                    href={resolvedPdfUrl}
                    download
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2 text-xs font-semibold text-white dark:bg-[#22D3EE] dark:text-[#0B0F19]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
                <p className="text-sm text-slate-600 dark:text-[#94A3B8]">
                  Expand to preview the manuscript inline, or download the PDF directly for offline reading.
                </p>
                <a
                  href={paper.pdfUrl}
                  download
                  className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 hover:underline dark:text-[#22D3EE]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Direct PDF
                </a>
              </div>
            )}
          </section>
        </div>

        {/* Right Sidebar: Tags, Metadata, Cite This Paper */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Metadata Card */}
          <div className="surface-card p-6">
            <h2 className="eyebrow">METADATA</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-2 border-b border-slate-200/70 pb-2.5 dark:border-[#1F2937]">
                <dt className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                  Status
                </dt>
                <dd className="font-medium text-slate-900 dark:text-[#F8FAFC]">
                  {paper.status}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-200/70 pb-2.5 dark:border-[#1F2937]">
                <dt className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                  Category
                </dt>
                <dd className="font-medium text-slate-900 dark:text-[#F8FAFC]">
                  {paper.category}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                  Year
                </dt>
                <dd className="font-mono text-xs font-semibold text-cyan-700 dark:text-[#22D3EE]">
                  {paper.date}
                </dd>
              </div>
            </dl>
          </div>

          {/* Tech / Domain Tags */}
          <div className="surface-card p-6">
            <h2 className="eyebrow">DOMAIN &amp; TOPICS</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {paper.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-[#94A3B8]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Cite This Paper Widget */}
          <div className="surface-card p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="eyebrow">CITE THIS PAPER</h2>
              <button
                type="button"
                onClick={handleCopyCitation}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 transition-colors hover:border-cyan-500/40 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-[#22D3EE]"
              >
                {copiedCitation ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600 dark:text-[#10B981]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setCitationTab('bibtex')}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  citationTab === 'bibtex'
                    ? 'bg-cyan-600 text-white dark:bg-[#22D3EE] dark:text-[#0B0F19]'
                    : 'bg-slate-100 text-slate-600 dark:bg-[#0B0F19] dark:text-[#94A3B8]'
                }`}
              >
                BibTeX
              </button>
              <button
                type="button"
                onClick={() => setCitationTab('apa')}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  citationTab === 'apa'
                    ? 'bg-cyan-600 text-white dark:bg-[#22D3EE] dark:text-[#0B0F19]'
                    : 'bg-slate-100 text-slate-600 dark:bg-[#0B0F19] dark:text-[#94A3B8]'
                }`}
              >
                APA
              </button>
            </div>

            <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-[11px] leading-relaxed text-slate-700 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-slate-300">
              {activeCitation}
            </pre>
          </div>
        </aside>
      </div>
    </div>
  );
}
