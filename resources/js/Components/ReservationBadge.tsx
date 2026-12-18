import { Reservation } from '@/types/domain';

const labels = { pending: 'En attente', approved: 'Approuvée', rejected: 'Refusée', canceled: 'Annulée' };
const colors = { pending: 'bg-amber-100 text-amber-900', approved: 'bg-emerald-100 text-emerald-900', rejected: 'bg-rose-100 text-rose-900', canceled: 'bg-slate-200 text-slate-700' };
export default function ReservationBadge({ status }: { status: Reservation['status'] }) {
    return <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${colors[status]}`}>{labels[status]}</span>;
}
