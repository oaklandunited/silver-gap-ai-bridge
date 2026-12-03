export async function saveAndNotifyContact(save: () => Promise<void>, notify: () => Promise<boolean>) {
  await save();
  try {
    return { ok: true, sent: await notify() };
  } catch {
    return { ok: true, sent: false };
  }
}