function generatePassword() {
  // 64種類の文字から20文字を選ぶ
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

  const randomValues = new Uint8Array(20);
  crypto.getRandomValues(randomValues);

  return Array.from(
    randomValues,
    value => characters[value & 63]
  ).join("");
}