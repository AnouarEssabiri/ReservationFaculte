import { ReactNode } from 'react';

export default function FormField({ label, name, error, children }: { label: string; name: string; error?: string; children: ReactNode }) {
    return <div className="space-y-1">
        <label htmlFor={name} className="block text-sm font-medium">{label}</label>
        {children}
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
    </div>;
}
