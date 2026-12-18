import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Room } from '@/types/domain';
import { Head, Link } from '@inertiajs/react';

export default function Show({ room }: { room: Room }) {
    return <AuthenticatedLayout header={room.name}><Head title={room.name} />
        <div className="rounded-xl border bg-white p-6"><p className="text-slate-600">{room.code} · {room.type === 'salle' ? 'Salle' : 'Laboratoire'} · {room.building}</p><p className="mt-3">Capacité : {room.capacity} places</p>{room.equipment && <p className="mt-2">Équipement : {room.equipment}</p>}{room.description && <p className="mt-2">{room.description}</p>}
            <Link href={route('reservations.create', room.id)} className="mt-6 inline-block rounded bg-indigo-700 px-4 py-2 text-white">Réserver cet espace</Link>
        </div>
    </AuthenticatedLayout>;
}
