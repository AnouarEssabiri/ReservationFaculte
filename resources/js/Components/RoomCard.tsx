import { Link } from '@inertiajs/react';
import { Room } from '@/types/domain';

export default function RoomCard({ room, slot }: { room: Room; slot?: Record<string, string> }) {
    const query = slot ? `?${new URLSearchParams(slot).toString()}` : '';
    return <article className="rounded-xl border bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3"><h2 className="text-lg font-semibold">{room.name}</h2><span className="rounded bg-indigo-50 px-2 py-1 text-xs text-indigo-800">{room.type === 'salle' ? 'Salle' : 'Laboratoire'}</span></div>
        <p className="mt-1 text-sm text-slate-600">{room.code} · {room.building} · {room.capacity} places</p>
        {room.equipment && <p className="mt-3 text-sm">Équipement : {room.equipment}</p>}
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-medium text-indigo-700">
            <Link href={route('rooms.show', room.id)}>Voir l’espace</Link>
            <Link href={route('reservations.create', room.id) + query}>Réserver</Link>
        </div>
    </article>;
}
