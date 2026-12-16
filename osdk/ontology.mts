import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objJurisdiction = defineObject({
  apiName: "Jurisdiction",
  displayName: "Jurisdiction",
  pluralDisplayName: "Jurisdictions",
  description: "A legal jurisdiction (country, state, or sub-national region) for which mortgage procedures, support programmes, and organizations are catalogued.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    legalSystemFamily: str(),
    catalogVersion: str(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMortgageProcedure = defineObject({
  apiName: "MortgageProcedure",
  displayName: "Mortgage Procedure",
  pluralDisplayName: "Mortgage Procedures",
  description: "A documented procedure for originating, perfecting, or discharging a mortgage within a specific jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureCode: str(),
    procedureName: str(),
    procedureCategory: str(),
    estimatedDurationDays: int(),
    mandatoryNotary: bool(),
    registrationRequired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcedureStep = defineObject({
  apiName: "ProcedureStep",
  displayName: "Procedure Step",
  pluralDisplayName: "Procedure Steps",
  description: "An individual step within a mortgage procedure, ordered sequentially, with eligibility criteria and documentation requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepOrder: int(),
    stepName: str(),
    stepDescription: str(),
    estimatedDurationHours: dbl(),
    documentationRequired: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilityCriterion = defineObject({
  apiName: "EligibilityCriterion",
  displayName: "Eligibility Criterion",
  pluralDisplayName: "Eligibility Criterions",
  description: "A rule or condition that must be satisfied for a borrower or procedure step to qualify under a jurisdiction's mortgage framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    criterionCode: str(),
    criterionDescription: str(),
    criterionType: str(),
    thresholdValue: dbl(),
    isMandatory: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupportProgramme = defineObject({
  apiName: "SupportProgramme",
  displayName: "Support Programme",
  pluralDisplayName: "Support Programmes",
  description: "A public or quasi-public programme offering financial assistance, guarantees, or subsidies related to mortgage origination within a jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programmeCode: str(),
    programmeName: str(),
    programmeType: str(),
    coverageRatio: dbl(),
    isActive: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrganization = defineObject({
  apiName: "Organization",
  displayName: "Organization",
  pluralDisplayName: "Organizations",
  description: "A legal entity (bank, notary office, registry authority, public body) that owns or operates mortgage procedures, support programmes, or eligibility criteria within a jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationCode: str(),
    organizationName: str(),
    organizationType: str(),
    licenseNumber: str(),
    isRegulated: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkStepRequiresCriterion = defineLink({
  apiName: "stepRequiresCriterion",
  one: {
    object: objProcedureStep,
    metadata: {
      apiName: "requiredCriteria",
      displayName: "requiredCriteria",
      pluralDisplayName: "requiredCriteria",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityCriterion,
    metadata: {
      apiName: "step",
      displayName: "step",
      pluralDisplayName: "step",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionOperatesProgramme = defineLink({
  apiName: "jurisdictionOperatesProgramme",
  one: {
    object: objJurisdiction,
    metadata: {
      apiName: "programmes",
      displayName: "programmes",
      pluralDisplayName: "programmes",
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

export const linkOrganizationOwnsProcedure = defineLink({
  apiName: "organizationOwnsProcedure",
  one: {
    object: objOrganization,
    metadata: {
      apiName: "ownedProcedures",
      displayName: "ownedProcedures",
      pluralDisplayName: "ownedProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMortgageProcedure,
    metadata: {
      apiName: "organization",
      displayName: "organization",
      pluralDisplayName: "organization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mortgageRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mortgageRegistryGovernedRecords",
      displayName: "mortgageRegistryGovernedRecords",
      pluralDisplayName: "mortgageRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdiction,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mortgageRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mortgageRegistryDomainItems",
      displayName: "mortgageRegistryDomainItems",
      pluralDisplayName: "mortgageRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdiction,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterProcedureStep = defineCreateObjectAction({
  objectType: objProcedureStep,
  apiName: "register-procedure-step",
  displayName: "Register Procedure Step",
  description: "Create or update a procedure step record within a mortgage procedure, enforcing sequential ordering and documentation requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepOrder: reqInt(),
    stepName: reqStr(),
    stepDescription: reqStr(),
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
  description: "Mark an eligibility criterion as verified against current regulatory data, updating its validation digest and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    criterionCode: reqStr(),
    criterionDescription: reqStr(),
    criterionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyJurisdictionCatalog = defineCreateObjectAction({
  objectType: objJurisdiction,
  apiName: "verify-jurisdiction-catalog",
  displayName: "Verify Jurisdiction Catalog",
  description: "Trigger a catalog integrity check for a jurisdiction, validating that all linked procedures, programmes, and organizations have consistent versions.",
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
  description: "Set a support programme to active status, recording the activation timestamp and triggering downstream notification to linked organizations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    programmeCode: reqStr(),
    programmeName: reqStr(),
    programmeType: reqStr(),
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
  description: "Set a support programme to inactive status, recording the deactivation timestamp and reason for retirement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    programmeCode: reqStr(),
    programmeName: reqStr(),
    programmeType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
