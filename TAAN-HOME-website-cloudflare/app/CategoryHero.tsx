import "./category-hero.css";

type Props = {
  title: string;
  caption: string;
  src: string;
  alt: string;
  pdfUrl: string;
  pageCount: number;
};

export default function CategoryHero(props: Props) {
  const { title, caption, src, alt, pdfUrl, pageCount } = props;
  return (
    <section className="category-intro" aria-labelledby="category-title">
      <div className="category-copy">
        <p className="category-label">TAAN HOME <span /> {pageCount} pages</p>
        <h1 id="category-title">{title}</h1>
        <a className="category-read" href={pdfUrl} target="_blank" rel="noopener noreferrer"
          data-meta-event="ViewContent" data-meta-content={`${title} catalogue`} data-meta-category="Catalogue">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" /></svg>
          View Catalogue
        </a>
      </div>
      <figure>
        <img src={src} alt={alt} fetchPriority="high" />
        <figcaption>{caption}</figcaption>
      </figure>
    </section>
  );
}
