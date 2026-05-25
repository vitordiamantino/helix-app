const CryptoJS = require('crypto-js');

const ENCRYPTION_KEY = process.env.HELIX_ENCRYPTION_KEY;

if (!ENCRYPTION_KEY) {
  throw new Error('HELIX_ENCRYPTION_KEY não definida. Dados genômicos não podem ser processados sem chave de criptografia.');
}

function encryptGenomicField(plaintext) {
  const encrypted = CryptoJS.AES.encrypt(plaintext, ENCRYPTION_KEY, {
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return encrypted.toString();
}

function decryptGenomicField(ciphertext) {
  const decrypted = CryptoJS.AES.decrypt(ciphertext, ENCRYPTION_KEY, {
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return decrypted.toString(CryptoJS.enc.Utf8);
}

// Criptografa todos os campos genômicos de um objeto paciente antes de salvar no banco
function encryptGenomicProfile(profile) {
  return {
    ...profile,
    genes: encryptGenomicField(JSON.stringify(profile.genes)),
    variantes: encryptGenomicField(JSON.stringify(profile.variantes)),
  };
}

// Descriptografa campos genômicos ao recuperar do banco
function decryptGenomicProfile(profile) {
  return {
    ...profile,
    genes: JSON.parse(decryptGenomicField(profile.genes)),
    variantes: JSON.parse(decryptGenomicField(profile.variantes)),
  };
}

module.exports = { encryptGenomicField, decryptGenomicField, encryptGenomicProfile, decryptGenomicProfile };
