const estimateConfig = {
    homeSize: {
        1: 480,
        2: 860,
        3: 1320,
        4: 1860,
    },
    distance: {
        local: 160,
        regional: 540,
        long: 1180,
    },
    packing: {
        none: 0,
        partial: 240,
        full: 620,
    },
    storage: {
        0: 0,
        1: 180,
        2: 420,
    },
};

function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(value);
}

function buildEstimateDescription(formData) {
    const homeSizeLabel = {
        1: 'compact move',
        2: 'two-bedroom move',
        3: 'three-bedroom move',
        4: 'larger household move',
    }[formData.get('homeSize')];

    const distanceLabel = {
        local: 'local distance',
        regional: 'regional distance',
        long: 'long-distance',
    }[formData.get('distance')];

    const packingLabel = {
        none: 'with no packing add-on',
        partial: 'with partial packing support',
        full: 'with full packing support',
    }[formData.get('packing')];

    const storageLabel = {
        0: 'and no storage',
        1: 'plus short-term storage',
        2: 'plus extended storage',
    }[formData.get('storage')];

    return `A ${homeSizeLabel} over ${distanceLabel}, ${packingLabel}, ${storageLabel}.`;
}

export function initEstimateForm() {
    const estimateForm = document.getElementById('estimate-form');
    const estimateOutput = document.getElementById('estimate-output');
    const estimateNote = document.getElementById('estimate-note');

    if (!estimateForm || !estimateOutput || !estimateNote) {
        return;
    }

    estimateForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(estimateForm);
        const lowBase =
            estimateConfig.homeSize[formData.get('homeSize')] +
            estimateConfig.distance[formData.get('distance')] +
            estimateConfig.packing[formData.get('packing')] +
            estimateConfig.storage[formData.get('storage')];

        const highBase = Math.round(lowBase * 1.28 + 120);

        estimateOutput.textContent = `${formatCurrency(lowBase)} to ${formatCurrency(highBase)}`;
        estimateNote.textContent = buildEstimateDescription(formData);
    });
}