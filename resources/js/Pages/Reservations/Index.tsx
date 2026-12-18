import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ReservationBadge from '@/Components/ReservationBadge';
import { Reservation } from '@/types/domain';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ reservations, filters }: { reservations: Reservation[]; filters: Record<string, string> }) {
    const [period, setPeriod] = useState(filters.period || '');
    const [status, setStatus] = useState(filters.status || '');
    const search = (p = period, s = status) => router.get(route('reservations.index'), { period: p, status: s }, { preserveState: true });
    return <AuthenticatedLayout header="Mes réservations"><Head title="Mes réservations" />
        <div className="mb-5 flex flex-wrap gap-3"><label> Période <select className="ml-2 rounded border-slate-300" value={period} onChange={e => { setPeriod(e.target.value); search(e.target.value, status); }}><option value="">Toutes</option><option value="upcoming">À venir</option><option value="past">Passées</option></select></label><label> Statut <select className="ml-2 rounded border-slate-300" value={status} onChange={e => { setStatus(e.target.value); search(period, e.target.value); }}><option value="">Tous</option><option value="pending">En attente</option><option value="approved">Approuvée</option><option value="rejected">Refusée</option><option value="canceled">Annulée</option></select></label></div>
        {reservations.length ? <div className="space-y-3">{reservations.map(r => <Link key={r.id} href={route('reservations.show', r.id)} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4 hover:border-indigo-300"><span><strong>{r.room.name}</strong><span className="ml-2 text-sm text-slate-600">{r.date.substring(0, 10)} · {r.start_time.substring(0, 5)}–{r.end_time.substring(0, 5)}</span></span><ReservationBadge status={r.status} /></Link>)}</div> : <p className="rounded-xl border bg-white p-6 text-slate-600">Aucune réservation pour ces filtres. <Link href={route('availability.index')} className="text-indigo-700">Chercher un espace</Link></p>}
    </AuthenticatedLayout>;
}
