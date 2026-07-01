function PlaceholderSection({ icon, title, text }) {
  return (
    <div className="placeholder-card">
      <div className="placeholder-icon">
        <i className={`pi ${icon}`}></i>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

export default PlaceholderSection
