export default function PageHead({ label, title, children }) {
  return (
    <div className="wrap page-head">
      {label && <p className="label">{label}</p>}
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}
