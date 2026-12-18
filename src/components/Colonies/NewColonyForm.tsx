import type { NewColony, Colony } from '../../types/colony';
import { useState } from 'react';

interface ColonyFormProps {
    initialData?: NewColony | Colony;
    onSubmit: (data: NewColony) => void;
    onCancel: () => void;
    submitLabel?: string;
}

function NewColonyForm({ initialData, onSubmit, onCancel, submitLabel }) {
    const [formData, setFormData] = useState<NewColony>({
        name: initialData?.name || '',
        species: initialData?.species || '',
        queen_name: initialData?.queen_name || '',
        foundation_date:
            initialData?.foundation_date ||
            new Date().toISOString().split('T')[0],
        worker_count: initialData?.worker_count ?? 0,
        nest_type: initialData?.nest_type || 'Tubo de Ensayo',
        foraging_box: initialData?.foraging_box ?? null,
        status: initialData?.status || 'active',
        notes: initialData?.notes || '',
    });
    return <></>;
}
