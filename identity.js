import { parsePhoneNumberFromString, getCountries, getCountryCallingCode } from "libphonenumber-js/min";

export function parseContact(value, country) {
  const input = value.trim().replace(/^00/, "+");
  if (!input || input.length > 48) return;
  const number = parsePhoneNumberFromString(input, {
    defaultCountry: country || undefined, extract: false,
  });
  if (number && !number.ext && number.isValid() && number.number.length <= 16)
    return number;
}

export function regions() {
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  return getCountries().map(code => ({
    code, name: names.of(code) || code, dial: getCountryCallingCode(code),
  })).sort((a, b) => a.name.localeCompare(b.name));
}

export function contactDetails({ email, mobile, country }) {
  const number = parseContact(mobile, country);
  if (!number) throw Error("Select the country or enter a full number with + and its calling code.");
  const address = email.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address) || address.length > 254)
    throw Error("Enter a complete email address.");
  return { email: address, phone: number.number, country: number.country || "" };
}

export function matchesContact(profile, identifier) {
  if (!profile) return true;
  const value = identifier.trim().toLowerCase();
  return value === profile.email || parseContact(value, profile.country)?.number === profile.phone;
}

export const minimumAge = 18;

// Compare calendar dates without converting local birthdays through UTC.
export function meetsAge(date, minimum, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const [year, month, day] = date.split("-").map(Number);
  const birth = new Date(Date.UTC(year, month - 1, day));
  if (year < 1900 || birth.getUTCMonth() !== month - 1 || birth.getUTCDate() !== day)
    return false;
  const beforeBirthday = (now.getMonth() + 1) * 100 + now.getDate() < month * 100 + day;
  return now.getFullYear() - year - Number(beforeBirthday) >= minimum;
}
