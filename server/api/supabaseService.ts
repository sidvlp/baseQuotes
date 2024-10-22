/* import { supabase } from '../../composables/database';
import type { Database } from '../../database.types';
import { defineEventHandler, readBody, sendError } from 'h3';
import { $fetch } from 'ohmyfetch';


export default defineEventHandler(async (event) => {
  const { method } = event.node.req;

  switch (method) {
    case 'GET':
      try {
        const { data, error } = await supabase
          .from('quotes')
          .select('*');
        if (error) throw error;
        return data;
      } catch (error) {
        return sendError(event, new Error(String(error)));
      }

    case 'POST':
      const body = await readBody(event);
      const { quote } = body;

      try {
        const { error } = await supabase
          .from('quotes')
          .insert({ quote, created_at: new Date().toISOString() });

        if (error) throw error;
        sendSlackNotification(quote);
        return { message: 'Quote added successfully' };
      } catch (error) {
        return sendError(event, new Error(String(error)));
      }

    case 'PUT':
      const updateBody = await readBody(event);
      const { id, updatedQuote } = updateBody;

      try {
        const { error } = await supabase
          .from('quotes')
          .update({ quote: updatedQuote })
          .eq('id', id);

        if (error) throw error;
        return { message: 'Quote updated successfully' };
      } catch (error) {
        return sendError(event, new Error(String(error)));
      }

    case 'DELETE':
      const deleteBody = await readBody(event);
      const { deleteId } = deleteBody;

      try {
        const { error } = await supabase
          .from('quotes')
          .delete()
          .eq('id', deleteId);

        if (error) throw error;
        return { message: 'Quote deleted successfully' };
      } catch (error) {
        return sendError(event, new Error(String(error)));
      }

    default:
      return sendError(event, new Error('Method not allowed'));
  }
});


async function sendSlackNotification(quote: string) {
    if (!quote || quote.trim() === '') {
        console.error('Fehler: Zitat ist leer oder ungültig.');
        return { success: false, message: 'Inhalt ist erforderlich' };
    }

    try {
        const response = await $fetch('http://localhost:3000/api/postQuote', {
            method: 'POST',
            body: { message: quote }  
        });
        console.log('Slack response:', response);
        return response;
    } catch (error) {
        console.error('Error sending to Slack:', error);
        return { success: false, message: 'Fehler beim Senden an Slack' };
    }
}


 
 */