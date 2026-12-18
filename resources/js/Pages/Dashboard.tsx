import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ReservationBadge from '@/Components/ReservationBadge';
import { Reservation } from '@/types/domain';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ counts, upcoming }: { counts: Record<string, number | null>; upcoming: Reservation[] }) {
    return <AuthenticatedLayout header="Tableau de bord"><Head title="Tableau de bord" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[['En attente', counts.pending], ['Approuvées', counts.approved], ['Refusées', counts.rejected], ['Annulées', counts.canceled], ...(counts.activeRooms !== null ? [['Espaces actifs', counts.activeRooms]] : [])].map(([label, value]) =>
                <div key={label} className="rounded-xl border bg-white p-5"><p className="text-sm text-slate-600">{label}</p><p className="mt-2 text-3xl font-bold text-indigo-700">{value}</p></div>)}
        </div>
        <div className="mt-8 flex items-center justify-between"><h2 className="text-xl font-semibold">Réservations à venir</h2><Link href={route('reservations.index')} className="text-sm text-indigo-700">Voir toutes</Link></div>
        {upcoming.length ? <div className="mt-4 space-y-3">{upcoming.map(r => <Link key={r.id} href={route('reservations.show', r.id)} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4 hover:border-indigo-300"><span><strong>{r.room.name}</strong><span className="ml-2 text-sm text-slate-600">{r.date.substring(0, 10)} · {r.start_time.substring(0, 5)}–{r.end_time.substring(0, 5)}</span></span><ReservationBadge status={r.status} /></Link>)}</div> : <p className="mt-4 rounded-xl border bg-white p-6 text-slate-600">Aucune réservation à venir. <Link href={route('availability.index')} className="text-indigo-700">Chercher un créneau</Link></p>}
    </AuthenticatedLayout>;
}
