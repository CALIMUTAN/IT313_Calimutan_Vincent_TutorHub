import { supabase } from '@/services/supabase';
import { Booking } from '@/types/tutoring';

export async function getBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;

  return data;
}

export async function bookSession(
  sessionId: number,
  studentId: string,
  topic: string
) {
  const { error } = await supabase
    .from('bookings')
    .insert({
      session_id: sessionId,
      student_id: studentId,
      topic: topic,
    });

  if (error) throw error;
}

export async function cancelBooking(id: number) {
  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function checkInBooking(id: number) {
    const { error } = await supabase
        .from('bookings')
        .update({ checked_in: true })
        .eq('id', id)
        .select('id')
        .single();

    if (error) throw error;
}