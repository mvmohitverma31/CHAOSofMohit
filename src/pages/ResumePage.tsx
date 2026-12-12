import { useEffect, useState } from 'react';
import { RESUME_ASSET } from '../data/personal';
import { DestinationShell } from './DestinationShell';

type PdfStatus = 'checking' | 'available' | 'missing';

export function ResumePage() {
  const [pdfStatus, setPdfStatus] = useState<PdfStatus>('checking');

  useEffect(() => {
    const controller = new AbortController();

    async function verifyPdf() {
      try {
        const response = await fetch(RESUME_ASSET.url, {
          method: 'HEAD',
          signal: controller.signal,
        });
        const contentType = response.headers.get('content-type') ?? '';
        if (response.ok && (contentType.includes('pdf') || contentType === '')) {
          setPdfStatus('available');
        } else {
          setPdfStatus('missing');
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          void error;
          setPdfStatus('missing');
        }
      }
    }

    void verifyPdf();
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <DestinationShell eyebrow="04 / RESUME" title="Curriculum Vitae">
      <div className="resume-exp">
        <div className="resume-bar">
          <div>
            <p className="shell-lead resume-lead">
              View or download the actual supplied résumé PDF directly in your browser.
            </p>
            <span className="mono resume-source">Source: {RESUME_ASSET.displayPath}</span>
          </div>

          <div className="resume-actions">
            {pdfStatus !== 'missing' ? (
              <>
                <a
                  href={RESUME_ASSET.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn glass-btn--ghost"
                >
                  Open in New Tab <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={RESUME_ASSET.url}
                  download={RESUME_ASSET.downloadName}
                  className="glass-btn"
                >
                  Download PDF <span aria-hidden="true">↓</span>
                </a>
              </>
            ) : null}
          </div>
        </div>

        {pdfStatus === 'missing' ? (
          <aside className="case-study__disclaimer" role="alert">
            <strong className="mono">RESUME FILE UNAVAILABLE</strong>
            <p>
              Could not load <code>{RESUME_ASSET.displayPath}</code>. Ensure the PDF file is
              present in the <code>public/</code> directory and try refreshing.
            </p>
          </aside>
        ) : (
          <div className="resume-frame-wrap">
            <object
              data={RESUME_ASSET.url}
              type="application/pdf"
              className="resume-frame"
              aria-label="Mohit Verma Resume PDF Preview"
            >
              <div className="resume-fallback">
                <p className="shell-lead">
                  Inline PDF preview is not supported in this browser view.
                </p>
                <a
                  href={RESUME_ASSET.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn"
                >
                  Open PDF <span aria-hidden="true">↗</span>
                </a>
              </div>
            </object>
          </div>
        )}
      </div>
    </DestinationShell>
  );
}
