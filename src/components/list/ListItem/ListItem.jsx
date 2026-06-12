import './ListItem.css'

export function ListItem({ title, subtitle, meta }) {
  return (
    <li className="list-item">
      <div className="list-item__content">
        <h2 className="list-item__title">{title}</h2>
        {subtitle ? <p className="list-item__subtitle">{subtitle}</p> : null}
      </div>
      {meta ? <span className="list-item__meta">{meta}</span> : null}
    </li>
  )
}
