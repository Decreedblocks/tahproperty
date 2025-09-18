interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  // Mock email service - emails will be logged to console instead of sent
  console.log('📧 Email would be sent:');
  console.log(`To: ${params.to}`);
  console.log(`From: ${params.from}`);
  console.log(`Subject: ${params.subject}`);
  if (params.text) {
    console.log(`Text: ${params.text}`);
  }
  if (params.html) {
    console.log(`HTML: ${params.html}`);
  }
  console.log('---');
  
  // Simulate successful email sending
  return true;
}
