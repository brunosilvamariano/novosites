export function whatsappHref(message: string) {
  return `https://wa.me/5547991597258?text=${encodeURIComponent(message)}`
}

export function quoteHref(service: string) {
  return whatsappHref([
    'Olá, equipe da Nítiva! Gostaria de pedir um orçamento.',
    '',
    `Serviço: ${service}`,
    'Posso enviar uma foto da peça e informar o bairro do atendimento.',
  ].join('\n'))
}
