import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objPledgedItem = defineObject({
  apiName: "PledgedItem",
  displayName: "Pledged Item",
  pluralDisplayName: "Pledged Items",
  description: "A physical item received as collateral in a pawn transaction, tracked from intake through vault storage to redemption or forfeiture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemDescription: str(),
    categoryCode: str(),
    estimatedValue: dbl(),
    vaultSlot: str(),
    intakeTimestamp: ts(),
    isInVault: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoanAgreement = defineObject({
  apiName: "LoanAgreement",
  displayName: "Loan Agreement",
  pluralDisplayName: "Loan Agreements",
  description: "A contractual small-loan agreement linking a pledged item to a borrower, with terms governed by the pawnbroking governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    principalAmount: dbl(),
    interestRate: dbl(),
    termDays: int(),
    borrowerId: str(),
    disbursementTimestamp: ts(),
    maturityTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBorrowerRecord = defineObject({
  apiName: "BorrowerRecord",
  displayName: "Borrower Record",
  pluralDisplayName: "Borrower Records",
  description: "Identity and eligibility record for a person engaging in a pawn transaction, maintained under identity verification protocols.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    identityVerified: bool(),
    riskTier: str(),
    registrationTimestamp: ts(),
    totalLoansOutstanding: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultSlot = defineObject({
  apiName: "VaultSlot",
  displayName: "Vault Slot",
  pluralDisplayName: "Vault Slots",
  description: "A physical storage compartment in the pawnbroking vault, monitored by robotics for item placement and retrieval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slotLabel: str(),
    capacityUnits: int(),
    currentOccupancy: int(),
    isSealed: bool(),
    lastAccessTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit record of a governor-gated decision in the pawnbroking actor state graph, capturing approve, hold, or escalate outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    rationale: str(),
    hardInvariantTriggered: bool(),
    decisionTimestamp: ts(),
    actorNodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppraisalReport = defineObject({
  apiName: "AppraisalReport",
  displayName: "Appraisal Report",
  pluralDisplayName: "Appraisal Reports",
  description: "An appraisal-support document generated during collateral intake, providing valuation data for a pledged item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appraisedValue: dbl(),
    conditionGrade: str(),
    appraisalMethod: str(),
    appraisalTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPledgedItemHasLoanAgreement = defineLink({
  apiName: "pledgedItemHasLoanAgreement",
  one: {
    object: objPledgedItem,
    metadata: {
      apiName: "loanAgreements",
      displayName: "loanAgreements",
      pluralDisplayName: "loanAgreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoanAgreement,
    metadata: {
      apiName: "pledgedItem",
      displayName: "pledgedItem",
      pluralDisplayName: "pledgedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoanAgreementBorrowerRecord = defineLink({
  apiName: "loanAgreementBorrowerRecord",
  one: {
    object: objLoanAgreement,
    metadata: {
      apiName: "borrowerRecords",
      displayName: "borrowerRecords",
      pluralDisplayName: "borrowerRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBorrowerRecord,
    metadata: {
      apiName: "loanAgreements",
      displayName: "loanAgreements",
      pluralDisplayName: "loanAgreements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPledgedItemStoredInVaultSlot = defineLink({
  apiName: "pledgedItemStoredInVaultSlot",
  one: {
    object: objPledgedItem,
    metadata: {
      apiName: "vaultSlots",
      displayName: "vaultSlots",
      pluralDisplayName: "vaultSlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultSlot,
    metadata: {
      apiName: "pledgedItems",
      displayName: "pledgedItems",
      pluralDisplayName: "pledgedItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPledgedItemHasAppraisalReport = defineLink({
  apiName: "pledgedItemHasAppraisalReport",
  one: {
    object: objPledgedItem,
    metadata: {
      apiName: "appraisalReports",
      displayName: "appraisalReports",
      pluralDisplayName: "appraisalReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppraisalReport,
    metadata: {
      apiName: "pledgedItem",
      displayName: "pledgedItem",
      pluralDisplayName: "pledgedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionGovernsLoanAgreement = defineLink({
  apiName: "governorDecisionGovernsLoanAgreement",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "loanAgreements",
      displayName: "loanAgreements",
      pluralDisplayName: "loanAgreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoanAgreement,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakePledgedItem = defineCreateObjectAction({
  objectType: objPledgedItem,
  apiName: "intake-pledged-item",
  displayName: "Intake Pledged Item",
  description: "Register a new physical item as collateral, triggering the :intake state-graph node and initiating appraisal workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemDescription: reqStr(),
    categoryCode: reqStr(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveLoanAgreement = defineCreateObjectAction({
  objectType: objLoanAgreement,
  apiName: "approve-loan-agreement",
  displayName: "Approve Loan Agreement",
  description: "Commit a loan agreement after governor approval, disbursing funds and sealing the pledged item in the vault.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    principalAmount: reqDbl(),
    interestRate: reqDbl(),
    termDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldLoanAgreement = defineCreateObjectAction({
  objectType: objLoanAgreement,
  apiName: "hold-loan-agreement",
  displayName: "Hold Loan Agreement",
  description: "Place a loan agreement on hold when a hard invariant is triggered, preventing disbursement until resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    principalAmount: reqDbl(),
    interestRate: reqDbl(),
    termDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRedeemPledgedItem = defineCreateObjectAction({
  objectType: objPledgedItem,
  apiName: "redeem-pledged-item",
  displayName: "Redeem Pledged Item",
  description: "Process the redemption of a pledged item upon full repayment, releasing the item from the vault slot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemDescription: reqStr(),
    categoryCode: reqStr(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Route a governor decision to human-in-the-loop review when the actor encounters an ambiguous or borderline case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    rationale: reqStr(),
    hardInvariantTriggered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealVaultSlot = defineCreateObjectAction({
  objectType: objVaultSlot,
  apiName: "seal-vault-slot",
  displayName: "Seal Vault Slot",
  description: "Seal a vault slot after item placement, restricting access until an authorized retrieval is initiated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    slotLabel: reqStr(),
    capacityUnits: reqInt(),
    currentOccupancy: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
