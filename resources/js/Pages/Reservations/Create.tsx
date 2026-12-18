import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FormField from '@/Components/FormField';
import { Room } from '@/types/domain';
import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

export default function Create({ room, slot }: { room: Room; slot: Record<string, string> }) {
    const { data, setData, post, processing, errors } = useForm({ date: slot.date || '', start_time: slot.start_time || '', end_time: slot.end_time || '', purpose: '' });
    const submit = (e: FormEvent) => { e.preventDefault(); post(route('reservations.store', room.id)); };
    return <AuthenticatedLayout header={`Réserver ${room.name}`}><Head title="Nouvelle réservation" />
        <p className="mb-5 text-slate-600">{room.code} · {room.building} · {room.capacity} places</p>
        <form onSubmit={submit} className="max-w-2xl space-y-4 rounded-xl border bg-white p-6">
            <FormField label="Date" name="date" error={errors.date}><input required id="date" type="date" className="w-full rounded border-slate-300" value={data.date} onChange={e => setData('date', e.target.value)} /></FormField>
            <div className="grid gap-4 sm:grid-cols-2"><FormField label="Début" name="start_time" error={errors.start_time}><input required id="start_time" type="time" className="w-full rounded border-slate-300" value={data.start_time} onChange={e => setData('start_time', e.target.value)} /></FormField><FormField label="Fin" name="end_time" error={errors.end_time}><input required id="end_time" type="time" className="w-full rounded border-slate-300" value={data.end_time} onChange={e => setData('end_time', e.target.value)} /></FormField></div>
            <FormField label="Motif" name="purpose" error={errors.purpose}><textarea required id="purpose" rows={4} className="w-full rounded border-slate-300" value={data.purpose} onChange={e => setData('purpose', e.target.value)} /></FormField>
            {(errors as Record<string, string>).slot && <p role="alert" className="rounded bg-rose-50 p-3 text-rose-700">{(errors as Record<string, string>).slot}</p>}
            <button disabled={processing} className="rounded bg-indigo-700 px-4 py-2 text-white disabled:opacity-50">Envoyer la demande</button>
        </form>
    </AuthenticatedLayout>;
}
