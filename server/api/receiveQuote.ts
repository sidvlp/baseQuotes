import { defineEventHandler, readBody } from 'h3';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  if (!body.message) {
    return {
      success: false,
      message: 'Inhalt ist erforderlich'
    };
  }

  // Hier könntest du die empfangene Nachricht in die Datenbank speichern oder anderweitig verarbeiten
  console.log('Nachricht von API-Gateway empfangen:', body.message);

  return {
    success: true,
    message: 'Nachricht empfangen und verarbeitet'
  };
});
