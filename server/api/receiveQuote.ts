import { defineEventHandler, readRawBody } from 'h3';

export default defineEventHandler(async (event) => {
  const rawBody = await readRawBody(event); 
  const body = new URLSearchParams(rawBody);
  const message = body.get('text'); 


  if (!message) {
    return {
      success: false,
      message: 'Inhalt ist erforderlich'
    };
  }

  console.log('Nachricht von API-Gateway empfangen:', message);

  return {
    success: true,
    message: 'Nachricht empfangen und verarbeitet'
  };
});
