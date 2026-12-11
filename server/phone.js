// Entra has no dedicated extension property, so the extension is kept in the
// business phone string ("905-555-0100 x250", "… ext. 250", "tel:…;ext=250").
// Split it off for the staff directory while leaving the stored phone intact.
const extensionPattern = /^(.*?)[\s,;]*(?:(?<![a-z])(?:ext(?:ension)?|x)[.:=]?|#)\s*(\d{1,6})\s*$/i;

export function splitPhoneExtension(value) {
  const phone = String(value ?? '').trim();
  const match = extensionPattern.exec(phone);
  if (!match || !/\d/.test(match[1])) return { number: phone, extension: '' };
  return { number: match[1].trim().replace(/[\s,;-]+$/, ''), extension: match[2] };
}
