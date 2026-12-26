import { ArrowUpRight } from "lucide-react";

export default function Button({ children, variant = 'green', href = '#'}) {
    return (
        <a className={`btn btn-${variant}`} href={href}>
            {children}
            <span className="btn-icon"><ArrowUpRight size={16} /></span>
        </a>
    )
}