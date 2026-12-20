import { useEffect } from 'react'
import '../styles/components.css'

export function Button({ variant = 'primary', loading = false, disabled = false, className = '', children, ...props }) {
  const Element = props.as || 'button'
  const elementProps = { ...props }
  delete elementProps.as
  return <Element className={`ui-button button-${variant} ${className}`.trim()} {...(Element === 'button' ? { disabled: disabled || loading } : {})} {...elementProps}>{loading && <span className="button-spinner" aria-hidden="true" />}{children}</Element>
}

export function SectionTitle({ eyebrow, title, description, align = 'left' }) { return <div className={`section-title align-${align}`}>{eyebrow && <span>{eyebrow}</span>}<h2>{title}</h2>{description && <p>{description}</p>}</div> }
export function SearchBar({ onSubmit, onChange, value, placeholder = 'Rechercher un restaurant…', filters, ...props }) { return <form className="search-bar" onSubmit={onSubmit} role="search"><input type="search" aria-label="Rechercher un restaurant" placeholder={placeholder} value={value} onChange={onChange} {...props} />{filters}<Button type="submit">Rechercher</Button></form> }
export function Loader({ label = 'Chargement…' }) { return <div className="loading-state" role="status"><span className="spinner" aria-hidden="true"/><span>{label}</span></div> }
export const LoadingSpinner = Loader
export function EmptyState({ title = 'Aucun résultat', description, action }) { return <div className="empty-state"><span className="empty-mark" aria-hidden="true">⌕</span><h3>{title}</h3>{description && <p>{description}</p>}{action}</div> }
export function ErrorState({ title = 'Une erreur est survenue', description, action }) { return <div className="empty-state error-state" role="alert"><h3>{title}</h3>{description && <p>{description}</p>}{action}</div> }
export function Badge({ children, tone = 'neutral' }) { return <span className={`badge badge-${tone}`}>{children}</span> }
export function Input({ label, id, error, ...props }) { return <label className="field" htmlFor={id}><span>{label}</span><input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props}/>{error && <small id={`${id}-error`} className="field-error">{error}</small>}</label> }
export const InputField = Input
export function Select({ label, id, options = [], ...props }) { return <label className="field" htmlFor={id}><span>{label}</span><select id={id} {...props}>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label> }
export const SelectField = Select
export function Textarea({ label, id, ...props }) { return <label className="field" htmlFor={id}><span>{label}</span><textarea id={id} {...props}/></label> }
export function Checkbox({ label, ...props }) { return <label className="choice-field"><input type="checkbox" {...props}/><span>{label}</span></label> }
export function RadioButton({ label, ...props }) { return <label className="choice-field"><input type="radio" {...props}/><span>{label}</span></label> }
export function Dropdown({ label, children, className = '' }) { return <details className={`dropdown ${className}`}><summary>{label}</summary><div className="dropdown-menu">{children}</div></details> }
export function Pagination({ page, totalPages, onPageChange, className = '' }) { if (!totalPages || totalPages < 2) return null; return <nav className={`pagination ${className}`} aria-label="Pagination"><Button variant="outline" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Précédent</Button><span>Page {page} sur {totalPages}</span><Button variant="outline" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>Suivant</Button></nav> }
export function Notification({ title, children, tone = 'info', onClose }) { return <div className={`notification notification-${tone}`} role={tone === 'error' ? 'alert' : 'status'}><div>{title && <strong>{title}</strong>}{children}</div>{onClose && <button type="button" aria-label="Fermer la notification" onClick={onClose}>×</button>}</div> }
export function Modal({ open, onClose, title, children, className = '' }) { useEffect(() => { if (!open) return undefined; const close = e => e.key === 'Escape' && onClose?.(); window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close) }, [open, onClose]); if (!open) return null; return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose?.()}><section className={`modal-panel ${className}`} role="dialog" aria-modal="true" aria-label={title}><button className="modal-close" type="button" onClick={onClose} aria-label="Fermer">×</button>{title && <h2>{title}</h2>}{children}</section></div> }
