export default function GridLines() {
  return (
    <div className="grid-lines" aria-hidden="true">
      <div className="grid-lines-inner">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="grid-line" />
        ))}
      </div>
    </div>
  );
}
