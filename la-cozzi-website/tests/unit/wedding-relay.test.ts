import test from "node:test";
import assert from "node:assert/strict";
import { getPublicRegistrationUrl, weddingRelay, type RegistrationSettings } from "../../src/config/wedding-relay";

const open: RegistrationSettings = {
  status: "open",
  formUrl: "https://docs.google.com/forms/d/e/verified-example/viewform",
  termsConfirmed: true,
  trialQuarters: ["2027Q2", "2027Q3"],
};

test("未確認正式入口、條款及試辦季以前維持不可報名", () => {
  assert.equal(getPublicRegistrationUrl(weddingRelay.registration), null);
  assert.equal(getPublicRegistrationUrl({ ...open, status: "upcoming" }), null);
  assert.equal(getPublicRegistrationUrl({ ...open, status: "paused" }), null);
  assert.equal(getPublicRegistrationUrl({ ...open, termsConfirmed: false }), null);
  assert.equal(getPublicRegistrationUrl({ ...open, trialQuarters: [] }), null);
  for (const trialQuarters of [
    ["2027Q2", "2027Q2"],
    ["2027Q0", "2027Q3"],
    ["2027Q2", "2027Q5"],
    ["Q2", "Q3"],
    ["2027Q2", ""],
  ]) assert.equal(getPublicRegistrationUrl({ ...open, trialQuarters }), null);
});

test("僅開啟已確認的 Google 公開作答網址，拒絕編輯頁與偽裝來源", () => {
  assert.equal(getPublicRegistrationUrl(open), open.formUrl);
  for (const formUrl of [
    "", "javascript:alert(1)", "http://docs.google.com/forms/d/e/example/viewform",
    "https://docs.google.com/forms/d/example/edit",
    "https://docs.google.com/forms/d/e/example/edit",
    "https://docs.google.com.evil.example/forms/d/e/example/viewform",
    "https://user:password@docs.google.com/forms/d/e/example/viewform",
    "https://docs.google.com/forms/d/e/example/viewform?email=private",
  ]) assert.equal(getPublicRegistrationUrl({ ...open, formUrl }), null, formUrl);
});
