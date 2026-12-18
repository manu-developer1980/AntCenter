import { useEffect, useState } from 'react';
import type { NewColony, Colony, ColonyLog } from '../../types/colony';
import { supabase } from '../../lib/supabase';

interface ColonyModalProps {
    isOpen: boolean;
    colony: Colony | null;
    onClose: () => void;
    onSave: (data: NewColony, colonyId?: string) => void;
}

interface ExtendedLog extends ColonyLog {
    ants_foods?: { name: string; icon: string } | null;
}

export default function ColonyModal({
    isOpen,
    colony,
    onClose,
    onSave,
}: ColonyModalProps) {
    const [formData, setFormData] = useState<NewColony>({
        name: colony?.name || '',
        species: colony?.species || '',
        queen_name: colony?.queen_name || '',
        foundation_date:
            colony?.foundation_date || new Date().toISOString().split('T')[0],
        worker_count: colony?.worker_count ?? 0,
        nest_type: colony?.nest_type || 'Tubo de Ensayo',
        foraging_box: colony?.foraging_box ?? null,
        status: colony?.status || 'active',
        notes: colony?.notes || '',
    });
    const [logs, setLogs] = useState<ExtendedLog[]>([]);
    const [loadingLogs, setLoadingLogs] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);

    useEffect(() => {
        setIsEditing(false);
        setFormData({
            name: colony?.name || '',
            species: colony?.species || '',
            queen_name: colony?.queen_name || '',
            foundation_date:
                colony?.foundation_date ||
                new Date().toISOString().split('T')[0],
            worker_count: colony?.worker_count ?? 0,
            nest_type: colony?.nest_type || 'Tubo de Ensayo',
            foraging_box: colony?.foraging_box ?? null,
            status: colony?.status || 'active',
            notes: colony?.notes || '',
        });

        if (colony) {
            setLoadingLogs(true);
            supabase
                .from(ants_colony_logs)
                .select('*, ants_foods(name, icon)')
                .eq('colony_id', colony.id)
                .order('created_at', { ascending: false })
                .then(({ data }) => {
                    setLogs(data || []);
                    setLoadingLogs(false);
                });
        }
    }, [colony?.id]);

    function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault();
        onSave(formData, colony?.id);
        setIsEditing(false);
    }
    if (!isOpen) return null;
    return <></>;
}
