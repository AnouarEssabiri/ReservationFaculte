import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { PropsWithChildren, ReactNode } from 'react';

export default function AuthenticatedLayout({ header, children }: PropsWithChildren<{ header?: ReactNode }>) {
    const { auth, flash } = usePage<PageProps>().props;
    const links = [
        ['Tableau de bord', route('dashboard')],
        ['Espaces', route('rooms.index')],
        ['Disponibilités', route('availability.index')],
        ['Mes réservations', route('reservations.index')],
    ];
    return <div className="min-h-screen bg-slate-50 text-slate-900">
        <header className="border-b bg-white">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
                <Link href={route('dashboard')} className="text-lg font-bold text-indigo-700">ReservationFaculte</Link>
                <nav aria-label="Navigation principale" className="flex flex-wrap items-center gap-3 text-sm">
                    {links.map(([label, href]) => <Link key={href} href={href} className="rounded px-2 py-1 hover:bg-indigo-50 hover:text-indigo-700">{label}</Link>)}
                    {auth.user.role === 'administrator' && <>
                        <Link href={route('admin.rooms.index')} className="rounded px-2 py-1 hover:bg-indigo-50">Administration · Espaces</Link>
                        <Link href={route('admin.reservations.index')} className="rounded px-2 py-1 hover:bg-indigo-50">Demandes</Link>
                    </>}
                    <Link href={route('profile.edit')} className="rounded px-2 py-1 hover:bg-indigo-50">Profil</Link>
                    <Link href={route('logout')} method="post" as="button" className="rounded px-2 py-1 text-rose-700 hover:bg-rose-50">Déconnexion</Link>
                </nav>
            </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">
            {header && <div className="mb-6 text-2xl font-semibold">{header}</div>}
            {flash?.success && <div role="status" className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">{flash.success}</div>}
            {children}
        </main>
    </div>;
}
