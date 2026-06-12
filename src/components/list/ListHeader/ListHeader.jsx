import './ListHeader.css'

export function ListHeader({ title, description }) {
  return (
    <header className="list-header">
      <h1 className="list-header__title">{title}</h1>
      {description ? (
        <p className="list-header__description">{description}</p>
      ) : null}
    </header>
  )
}
