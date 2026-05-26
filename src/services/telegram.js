const TG_CONFIG_KEY = 'tillobarber_telegram_config'

export function getTelegramConfig() {
  try {
    const saved = localStorage.getItem(TG_CONFIG_KEY)
    return saved ? JSON.parse(saved) : { botToken: '', chatId: '' }
  } catch {
    return { botToken: '', chatId: '' }
  }
}

export function saveTelegramConfig(config) {
  localStorage.setItem(TG_CONFIG_KEY, JSON.stringify(config))
  window.dispatchEvent(new Event('telegram-config-updated'))
}

export async function sendTelegramMessage(message) {
  const { botToken, chatId } = getTelegramConfig()
  if (!botToken || !chatId) return { ok: false, error: 'Telegram sozlanmagan' }

  try {
    const params = new URLSearchParams({
      chat_id: chatId,
      text: message,
      parse_mode: 'HTML',
    })

    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params,
    })

    return { ok: true }
  } catch (err) {
    return { ok: false, error: err.message }
  }
}

export async function testTelegramConnection() {
  const { botToken, chatId } = getTelegramConfig()
  if (!botToken || !chatId) return { ok: false, error: 'Avval bot token va Chat ID ni kiriting' }

  try {
    const params = new URLSearchParams({
      chat_id: chatId,
      text: '🟢 <b>TilloBarber</b> — Telegram ulanish muvaffaqiyatli!\n\nBot sozlamalari to\'g\'ri ishlamoqda.',
      parse_mode: 'HTML',
    })

    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params,
    })

    return { ok: true }
  } catch (err) {
    return { ok: false, error: err.message }
  }
}

export function formatOrderMessage(order, action = 'yangi') {
  if (action === 'yangi') {
    return (
      `🆕 <b>Yangi buyurtma!</b>\n\n` +
      `👤 <b>Mijoz:</b> ${order.userName}\n` +
      `📞 <b>Telefon:</b> ${order.userPhone}\n` +
      `💈 <b>Still:</b> ${order.style?.name || 'Noma\'lum'}\n` +
      `💰 <b>Narxi:</b> ${(order.style?.price || 0).toLocaleString()} so'm\n` +
      `📅 <b>Sana:</b> ${order.date}\n` +
      `⏰ <b>Vaqt:</b> ${order.time}\n` +
      `${order.note ? `📝 <b>Izoh:</b> ${order.note}\n` : ''}` +
      `🆔 <b>ID:</b> <code>${order.id}</code>`
    )
  }

  if (action === 'status') {
    return (
      `🔄 <b>Buyurtma holati o\'zgardi</b>\n\n` +
      `👤 <b>Mijoz:</b> ${order.userName}\n` +
      `💈 <b>Still:</b> ${order.style?.name || 'Noma\'lum'}\n` +
      `📅 <b>Sana:</b> ${order.date} ${order.time}\n` +
      `🔵 <b>Yangi status:</b> ${order.status}\n` +
      `🆔 <b>ID:</b> <code>${order.id}</code>`
    )
  }

  return ''
}
