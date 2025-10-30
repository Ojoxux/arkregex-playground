import { regex } from "arkregex";

console.log("=== 1. 基本的な使い方 ===");
// ユーザーIDの例: 英小文字+数字, 3~12文字
const userId = regex("^[a-z0-9]{3,12}$");
console.log("userId.test('abc123'):", userId.test("abc123")); // true
console.log("userId.test('ABC'):", userId.test("ABC")); // false
console.log("userId.test('okuyama123'):", userId.test("okuyama123")); // true

console.log("\n=== 2. フラグ付き (大文字小文字を区別しない) ===");
const ok = regex("^ok$", "i");
// 型: Regex<"ok" | "oK" | "Ok" | "OK", { flags: "i" }>
console.log("ok.test('ok'):", ok.test("ok")); // true
console.log("ok.test('OK'):", ok.test("OK")); // true
console.log("ok.test('Ok'):", ok.test("Ok")); // true

console.log("\n=== 3. キャプチャグループ (セマンティックバージョニング) ===");
const semver = regex("^(\\d+)\\.(\\d+)\\.(\\d+)$");
// 型: Regex<`${bigint}.${bigint}.${bigint}`, { captures: [...] }>
const match = semver.exec("2.1.25");
if (match) {
  console.log("バージョン全体:", match[0]); // "2.1.25"
  console.log("メジャー:", match[1]); // "2"
  console.log("マイナー:", match[2]); // "1"
  console.log("パッチ:", match[3]); // "25"
}

console.log("\n=== 4. 名前付きキャプチャグループ (メールアドレス) ===");
const email = regex("^(?<name>\\w+)@(?<domain>\\w+\\.\\w+)$");
// 型: Regex<`${string}@${string}.${string}`, { names: { name: string; domain: `${string}.${string}`; } }>
const emailMatch = email.exec("user@example.com");
if (emailMatch && emailMatch.groups) {
  console.log("名前部分:", emailMatch.groups.name); // "user"
  console.log("ドメイン部分:", emailMatch.groups.domain); // "example.com"
}

console.log("\n=== 5. 日本の郵便番号 ===");
const postalCode = regex("^(\\d{3})-(\\d{4})$");
const postalMatch = postalCode.exec("123-4567");
if (postalMatch) {
  console.log("郵便番号:", postalMatch[0]); // "123-4567"
  console.log("前半:", postalMatch[1]); // "123"
  console.log("後半:", postalMatch[2]); // "4567"
}

console.log("\n=== 6. URLパターン ===");
const url = regex("^https?://(?<host>[\\w.-]+)(?<path>/[\\w/.-]*)?$");
const urlMatch = url.exec("https://arktype.io/docs/blog/arkregex");
if (urlMatch && urlMatch.groups) {
  console.log("ホスト:", urlMatch.groups.host); // "arktype.io"
  console.log("パス:", urlMatch.groups.path); // "/docs/blog/arkregex"
}

console.log("\n=== 7. 電話番号 (ハイフンあり/なし) ===");
const phone = regex("^0\\d{1,4}-?\\d{1,4}-?\\d{4}$");
console.log("phone.test('090-1234-5678'):", phone.test("090-1234-5678")); // true
console.log("phone.test('09012345678'):", phone.test("09012345678")); // true
console.log("phone.test('03-1234-5678'):", phone.test("03-1234-5678")); // true

console.log("\n=== 8. グローバルマッチ (全て抽出) ===");
const hashtag = regex("#(\\w+)", "g");
const text =
  "I love TypeScript! #typescript #arktype #arkregex and type safety!";
const hashtags = text.match(hashtag);
console.log("ハッシュタグ:", hashtags); // ["#typescript", "#arktype", "#arkregex"]

console.log("\n=== 9. 日付フォーマット (YYYY-MM-DD) ===");
const datePattern = regex("^(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})$");
const dateMatch = datePattern.exec("2025-10-29");
if (dateMatch && dateMatch.groups) {
  console.log("年:", dateMatch.groups.year); // "2025"
  console.log("月:", dateMatch.groups.month); // "10"
  console.log("日:", dateMatch.groups.day); // "29"
}
