import { apiRequest } from './api';

export async function getAppointments() {
    const result = await apiRequest('/appointments');
    return Array.isArray(result.appointments) ? result.appointments : [];
}

export async function createAppointment(payload) {
    return apiRequest('/appointments', {
        method: 'POST',
        body: {
            doctorId: String(payload.doctorId || ''),
            doctorName: payload.doctorName,
            specialty: payload.specialty || 'General Physician',
            appointmentAt: payload.appointmentAt,
            reason: payload.reason || '',
        },
    });
}

export async function cancelAppointment(id) {
    if (!id) throw new Error('Appointment ID is missing.');
    return apiRequest(`/appointments/${encodeURIComponent(id)}/cancel`, {
        method: 'PATCH',
        body: {},
    });
}
