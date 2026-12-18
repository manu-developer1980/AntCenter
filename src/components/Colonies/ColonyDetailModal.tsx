import type { Colony, ColonyLog } from '../../types/colony';
import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

interface ColonyDetailModalProps {
    colony: Colony | null;
    onClose: () => void;
}

interface ExtendedLog extends ColonyLog {
    ants_foods?: { name: string; icon: string } | null;
}

export default function ColonyDetailModal({
    colony,
    onClose,
}: ColonyDetailModalProps) {
    const [logs, setLogs] = useState<ExtendedLog[]>([]);
    const [loadingLogs, setLoadingLogs] = useState<boolean>(true);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editData, setEditData] = useState({
        worker_count: colony?.worker_count || 0,
        nest_type: colony?.nest_type,
        foragin_box: colony?.foraging_box,
        status: colony?.status || 'active',
        notes: colony?.notes || '',
    });

    useEffect(() => {
        async function fetchLogs() {
            if (!colony) return;
            setLoadingLogs(true);

            const { data, error } = await supabase
                .from('ants_colony_logs')
                .select('*, ants_foods(name, icon)')
                .eq('colony_id', colony.id)
                .order('created_at', { ascending: false });

            if (!error && data) {
                setLogs(data);
            }
            setLoadingLogs(false);
        }

        fetchLogs();
    }, [colony?.id]);

    if (!colony) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6 text-gray-800 max-h-[90vh] overflow-y-auto">
                {/* 1. Cabecera */}
                <div className="flex justify-between items-start border-b pb-3 mb-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            {colony.name}
                        </h2>
                        <p className="text-slate-500 italic text-sm">
                            {colony.species}
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setIsEditing(!isEditing)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                                isEditing
                                    ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                                    : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                            }`}
                        >
                            <span>✏️</span>
                            <span>
                                {isEditing ? 'Cancelar edición' : 'Editar'}
                            </span>
                        </button>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl font-bold p-1"
                    >
                        ✕
                    </button>
                </div>
                {/* 2. Ficha Técnica (Resumen) */}
                <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg text-sm mb-6 border border-slate-200">
                    <p>
                        👑 <strong>Reina:</strong> {colony.queen_name}
                    </p>
                    <p>
                        👷🏽 <strong>Obreras:</strong> {colony.worker_count}
                    </p>
                    <p>
                        🏠 <strong>Nido:</strong>{' '}
                        {colony.nest_type || 'No especificado'}
                    </p>
                    <p>
                        📦 <strong>Forrajeo:</strong>{' '}
                        {colony.foraging_box || 'Sin forrajeo'}
                    </p>
                    <p className="col-span-2 text-xs text-slate-500">
                        📅 <strong>Fundación:</strong>{' '}
                        {new Date(colony.foundation_date).toLocaleDateString()}
                    </p>
                </div>
                {/* 3. Historial de Alimentación */}
                <div>
                    <h3 className="font-bold text-base text-slate-800 mb-3 flex items-center gap-2">
                        🍽️ Historial de Alimentación
                    </h3>
                    {loadingLogs ? (
                        <p className="text-sm text-gray-400 animate-pulse">
                            Cargando registros...
                        </p>
                    ) : logs.length === 0 ? (
                        <p className="text-sm text-gray-400 italic">
                            No hay registros de comida todavía.
                        </p>
                    ) : (
                        <ul className="space-y-2 max-h-60 overflow-y-auto pr-1">
                            {logs.map((log) => (
                                <li
                                    key={log.id}
                                    className="flex justify-between items-center p-2.5 bg-white border border-slate-200 rounded-lg text-sm shadow-sm"
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="text-lg">
                                            {log.ants_foods?.icon || '🍽️'}
                                        </span>
                                        <div>
                                            <p className="font-semibold text-slate-700">
                                                {log.ants_foods?.name ||
                                                    log.details}
                                            </p>
                                            {log.amount && (
                                                <p className="text-xs text-slate-500">
                                                    {log.amount} {log.unit}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <span className="text-xs text-slate-400">
                                        {new Date(
                                            log.created_at
                                        ).toLocaleDateString()}{' '}
                                        {new Date(
                                            log.created_at
                                        ).toLocaleTimeString([], {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                {/* 4. Botón Cerrar */}
                <div className="flex justify-end mt-6 pt-3 border-t">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm"
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
}
