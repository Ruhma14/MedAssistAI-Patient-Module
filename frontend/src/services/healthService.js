import { apiRequest } from './api';

const METRICS = [
    ['heartRate', 'Heart rate', 'BPM'],
    ['oxygen', 'Blood oxygen', '%'],
    ['temperature', 'Temperature', '°C'],
    ['steps', 'Steps', 'steps'],
];

export async function getHealthHistory() {
    const result = await apiRequest('/health-records');
    return Array.isArray(result.records) ? result.records : [];
}

export async function getHealthMetrics() {
    const records = await getHealthHistory();
    const latest = {};
    for (const [key, recordType] of METRICS) {
        const match = records.find(record => record.recordType === recordType);
        if (match) latest[key] = match.value;
    }
    return Object.keys(latest).length ? latest : null;
}

export async function saveHealthMetrics(payload) {
    const saved = [];
    for (const [key, recordType, unit] of METRICS) {
        if (payload[key] === undefined || payload[key] === null || payload[key] === '') continue;
        const result = await apiRequest('/health-records', {
            method: 'POST',
            body: {
                recordType,
                value: Number(payload[key]),
                unit,
                notes: 'Manually entered by patient',
                recordedAt: new Date().toISOString(),
            },
        });
        saved.push(result.record);
    }
    return { records: saved };
}

export async function connectWearable() {
    return {
        success: false,
        message: 'Wearable integration is not implemented. Enter measurements manually.',
    };
}
