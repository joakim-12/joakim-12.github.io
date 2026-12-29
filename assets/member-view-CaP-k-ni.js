function sendMembersToBulletin(user) {
  var _a;
  if (String(((_a = user == null ? void 0 : user.user_metadata) == null ? void 0 : _a.account_kind) || "").toLowerCase() !== "member") return false;
  window.location.replace("/#bulletin");
  return true;
}
export {
  sendMembersToBulletin as s
};
