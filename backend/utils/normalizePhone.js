function normalizePhone(phone) {
  let cleaned = phone.replace(/\D/g, "");

  if (cleaned.startsWith("00")) {
    cleaned = cleaned.slice(2);
  }

  if (cleaned.startsWith("0")) {
    cleaned = cleaned.slice(1);
  }

  if (!cleaned.startsWith("93")) {
    cleaned = `93${cleaned}`;
  }

  return `+${cleaned}`;
}

export default normalizePhone;
