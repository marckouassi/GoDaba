import '../styles/layouts.css'
export default function MainLayout({ header, sidebar, children, footer, breadcrumbs, className = '' }) { return <div className={`app-layout ${className}`}>{header}<div className="layout-body">{sidebar}<div className="layout-column">{breadcrumbs}<main className="layout-main">{children}</main>{footer}</div></div></div> }
