import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ReservationBadge from '@/Components/ReservationBadge';
import { Reservation } from '@/types/domain';
import { Head, router, usePage } from '@inertiajs/react';

export default function Show({ reservation: r }: { reservation: Reservation }) {
    const page = usePage();
    const errors = page.props.errors as Record<string, string>;
    const isOwner = (page.props.auth as { user: { id: number } }).user.id === r.user?.id;
    const cancel = () => { if (window.confirm('Annuler cette réservation ?')) router.patch(route('reservations.cancel', r.id)); };
    return <AuthenticatedLayout header="Détails de la réservation"><Head title="Réservation" />
        <div className="max-w-2xl rounded-xl border bg-white p-6"><div className="flex flex-wrap justify-between gap-3"><h2 className="text-xl font-semibold">{r.room.name}</h2><ReservationBadge status={r.status} /></div>
            <p className="mt-2 text-slate-600">{r.room.code} · {r.room.building}</p><dl className="mt-5 space-y-3"><div><dt className="font-medium">Créneau</dt><dd>{r.date.substring(0, 10)} de {r.start_time.substring(0, 5)} à {r.end_time.substring(0, 5)}</dd></div><div><dt className="font-medium">Motif</dt><dd className="whitespace-pre-wrap">{r.purpose}</dd></div>{r.admin_note && <div><dt className="font-medium">Note de l’administration</dt><dd>{r.admin_note}</dd></div>}</dl>
            {errors.status && <p role="alert" className="mt-4 text-rose-700">{errors.status}</p>}
            {isOwner && (r.status === 'pending' || r.status === 'approved') && <button onClick={cancel} className="mt-6 rounded border border-rose-600 px-4 py-2 text-rose-700 hover:bg-rose-50">Annuler la réservation</button>}
        </div>
    </AuthenticatedLayout>;
}
