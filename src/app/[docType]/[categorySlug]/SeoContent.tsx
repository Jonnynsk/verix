import styles from "./SeoContent.module.scss";

interface SeoContentProps {
  html?: string;
}

const HEADING_ID = "seo-article-heading";

function labelFirstHeading(html: string) {
  return html.replace(
    /<h([1-6])(\s[^>]*)?>/i,
    (match, level: string, attrs: string = "") => {
      if (/\sid\s*=/i.test(attrs)) return match;
      return `<h${level} id="${HEADING_ID}"${attrs}>`;
    },
  );
}

export function SeoContent({ html }: SeoContentProps) {
  if (!html) return null;

  return (
    <section className={styles.section} aria-labelledby={HEADING_ID}>
      <div className={styles.section__inner}>
        <div
          className={styles.article}
          dangerouslySetInnerHTML={{ __html: labelFirstHeading(html) }}
        />
      </div>
    </section>
  );
}
