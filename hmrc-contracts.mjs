// Request plans for backend testing only. No HTTP, tokens or production URLs.
const sandbox = "https://test-api.service.hmrc.gov.uk";
export function obligationPlan(kind) {
  if (!["income-and-expenditure", "crystallisation"].includes(kind))
    throw Error("Unknown obligation type");
  return {
    method: "GET",
    template: sandbox + "/obligations/details/{nino}/" + kind,
    scope: "read:self-assessment",
    accept: "application/vnd.hmrc.3.0+json",
  };
}
export function cancellationPlan({
  arn,
  invitationId,
  status,
  confirmedInvitation,
} = {}) {
  if (
    typeof arn !== "string" ||
    !/^[A-Z]ARN[0-9]{7}$/.test(arn) ||
    typeof invitationId !== "string" ||
    !/^[ABCDEFGHJKLMNOPRSTUWXYZ123456789]{13}$/.test(invitationId)
  )
    throw Error("Invalid reference");
  if (status !== "Pending" || confirmedInvitation !== invitationId)
    throw Error("Require a pending invitation and matching confirmation");
  return {
    method: "PATCH",
    url: sandbox + "/agents/" + arn + "/invitations/" + invitationId,
    scope: "write:cancel-invitations",
    accept: "application/vnd.hmrc.3.0+json",
    expectedStatus: 204,
  };
}
