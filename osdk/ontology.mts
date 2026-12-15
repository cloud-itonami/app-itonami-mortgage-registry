import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-mortgage-registry under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objJurisdiction = defineObject({
  apiName: "Jurisdiction",
  displayName: "Jurisdiction",
  pluralDisplayName: "Jurisdictions",
  description: "A legal jurisdiction (country, state, or province) that governs mortgage lending procedure and public support programmes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    legalSystemFamily: str(),
    currencyCode: str(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMortgageProcedure = defineObject({
  apiName: "MortgageProcedure",
  displayName: "Mortgage Procedure",
  pluralDisplayName: "Mortgage Procedures",
  description: "A documented step-by-step procedure for originating, securing, or perfecting a mortgage loan within a jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureName: str(),
    procedurePhase: str(),
    mandatoryStepCount: int(),
    estimatedDurationDays: int(),
    requiresNotary: bool(),
    isPubliclyRegisterable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupportProgramme = defineObject({
  apiName: "SupportProgramme",
  displayName: "Support Programme",
  pluralDisplayName: "Support Programmes",
  description: "A public or quasi-public support programme (guarantee, subsidy, first-home scheme) available within a jurisdiction for mortgage borrowers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programmeName: str(),
    programmeType: str(),
    coverageRatioPercent: dbl(),
    incomeLimitThreshold: dbl(),
    isActive: bool(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrganization = defineObject({
  apiName: "Organization",
  displayName: "Organization",
  pluralDisplayName: "Organizations",
  description: "A public body, bank, notary office, or other entity that owns or operates a mortgage procedure or support programme.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationName: str(),
    organizationType: str(),
    registrationNumber: str(),
    isRegulated: bool(),
    foundedYear: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcedureStep = defineObject({
  apiName: "ProcedureStep",
  displayName: "Procedure Step",
  pluralDisplayName: "Procedure Steps",
  description: "An individual mandatory or optional step within a mortgage procedure, including responsible party and documentation requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepOrder: int(),
    stepDescription: str(),
    isMandatory: bool(),
    requiredDocumentCount: int(),
    estimatedDurationHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilityCriterion = defineObject({
  apiName: "EligibilityCriterion",
  displayName: "Eligibility Criterion",
  pluralDisplayName: "Eligibility Criterions",
  description: "A specific criterion that a borrower or property must satisfy to qualify for a support programme.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    criterionDescription: str(),
    criterionCategory: str(),
    isVerified: bool(),
    verificationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJurisdictionHasProcedure = defineLink({
  apiName: "jurisdictionHasProcedure",
  one: {
    object: objJurisdiction,
    metadata: {
      apiName: "procedures",
      displayName: "procedures",
      pluralDisplayName: "procedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMortgageProcedure,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionHasSupportProgramme = defineLink({
  apiName: "jurisdictionHasSupportProgramme",
  one: {
    object: objJurisdiction,
    metadata: {
      apiName: "supportProgrammes",
      displayName: "supportProgrammes",
      pluralDisplayName: "supportProgrammes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupportProgramme,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureContainsStep = defineLink({
  apiName: "procedureContainsStep",
  one: {
    object: objMortgageProcedure,
    metadata: {
      apiName: "steps",
      displayName: "steps",
      pluralDisplayName: "steps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcedureStep,
    metadata: {
      apiName: "procedure",
      displayName: "procedure",
      pluralDisplayName: "procedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganizationOperatesProcedure = defineLink({
  apiName: "organizationOperatesProcedure",
  one: {
    object: objOrganization,
    metadata: {
      apiName: "operatedProcedures",
      displayName: "operatedProcedures",
      pluralDisplayName: "operatedProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMortgageProcedure,
    metadata: {
      apiName: "operatingOrganization",
      displayName: "operatingOrganization",
      pluralDisplayName: "operatingOrganization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupportProgrammeHasCriterion = defineLink({
  apiName: "supportProgrammeHasCriterion",
  one: {
    object: objSupportProgramme,
    metadata: {
      apiName: "criteria",
      displayName: "criteria",
      pluralDisplayName: "criteria",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityCriterion,
    metadata: {
      apiName: "programme",
      displayName: "programme",
      pluralDisplayName: "programme",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyJurisdictionCatalog = defineCreateObjectAction({
  objectType: objJurisdiction,
  apiName: "verify-jurisdiction-catalog",
  displayName: "Verify Jurisdiction Catalog",
  description: "Re-verify the jurisdiction record against official sources and update the lastVerifiedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    legalSystemFamily: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSupportProgramme = defineCreateObjectAction({
  objectType: objSupportProgramme,
  apiName: "activate-support-programme",
  displayName: "Activate Support Programme",
  description: "Mark a support programme as active and record the effectiveFrom timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    programmeName: reqStr(),
    programmeType: reqStr(),
    coverageRatioPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateSupportProgramme = defineCreateObjectAction({
  objectType: objSupportProgramme,
  apiName: "deactivate-support-programme",
  displayName: "Deactivate Support Programme",
  description: "Mark a support programme as inactive, halting new eligibility assessments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    programmeName: reqStr(),
    programmeType: reqStr(),
    coverageRatioPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterProcedureStep = defineCreateObjectAction({
  objectType: objProcedureStep,
  apiName: "register-procedure-step",
  displayName: "Register Procedure Step",
  description: "Add or update a procedure step within a mortgage procedure, enforcing sequential ordering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepOrder: reqInt(),
    stepDescription: reqStr(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyEligibilityCriterion = defineCreateObjectAction({
  objectType: objEligibilityCriterion,
  apiName: "verify-eligibility-criterion",
  displayName: "Verify Eligibility Criterion",
  description: "Confirm an eligibility criterion against official documentation and update the verificationDate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    criterionDescription: reqStr(),
    criterionCategory: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
