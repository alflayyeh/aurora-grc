import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌌 Seeding AuroraGRC database...');

  // Create tenants
  const finServCo = await prisma.tenant.create({
    data: {
      name: 'FinServCo',
      slug: 'finservco',
      domain: 'finservco.com',
    },
  });

  const healthCo = await prisma.tenant.create({
    data: {
      name: 'HealthCo',
      slug: 'healthco',
      domain: 'healthco.com',
    },
  });

  const retailCo = await prisma.tenant.create({
    data: {
      name: 'RetailCo',
      slug: 'retailco',
      domain: 'retailco.com',
    },
  });

  // Create business units for FinServCo
  const finServBUs = await Promise.all([
    prisma.businessUnit.create({
      data: {
        tenantId: finServCo.id,
        name: 'Retail Banking',
        code: 'RB',
        description: 'Consumer banking operations',
      },
    }),
    prisma.businessUnit.create({
      data: {
        tenantId: finServCo.id,
        name: 'Investment Banking',
        code: 'IB',
        description: 'Corporate finance and M&A',
      },
    }),
    prisma.businessUnit.create({
      data: {
        tenantId: finServCo.id,
        name: 'Risk Management',
        code: 'RM',
        description: 'Enterprise risk oversight',
      },
    }),
    prisma.businessUnit.create({
      data: {
        tenantId: finServCo.id,
        name: 'IT & Operations',
        code: 'ITO',
        description: 'Technology infrastructure',
      },
    }),
    prisma.businessUnit.create({
      data: {
        tenantId: finServCo.id,
        name: 'Compliance',
        code: 'COMP',
        description: 'Regulatory compliance',
      },
    }),
  ]);

  // Create users for FinServCo
  const finServUsers = await Promise.all([
    prisma.user.create({
      data: {
        tenantId: finServCo.id,
        email: 'john.ceo@finservco.com',
        name: 'John CEO',
        role: 'ADMIN',
        locale: 'en',
      },
    }),
    prisma.user.create({
      data: {
        tenantId: finServCo.id,
        email: 'sarah.cro@finservco.com',
        name: 'Sarah CRO',
        role: 'POWER_USER',
        locale: 'en',
      },
    }),
    prisma.user.create({
      data: {
        tenantId: finServCo.id,
        email: 'mike.risk@finservco.com',
        name: 'Mike Risk Manager',
        role: 'POWER_USER',
        locale: 'en',
      },
    }),
    prisma.user.create({
      data: {
        tenantId: finServCo.id,
        email: 'lisa.compliance@finservco.com',
        name: 'Lisa Compliance',
        role: 'CONTRIBUTOR',
        locale: 'en',
      },
    }),
    prisma.user.create({
      data: {
        tenantId: finServCo.id,
        email: 'dave.audit@finservco.com',
        name: 'Dave Auditor',
        role: 'CONTRIBUTOR',
        locale: 'en',
      },
    }),
  ]);

  // Create risks for FinServCo
  const finServRisks = await Promise.all([
    prisma.risk.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[0].id, // Retail Banking
        title: 'Cybersecurity Breach',
        description: 'Risk of unauthorized access to customer data',
        category: 'Technology',
        subCategory: 'Cybersecurity',
        ownerId: finServUsers[2].id,
        inherentLikelihood: 4,
        inherentImpact: 5,
        residualLikelihood: 2,
        residualImpact: 3,
        velocity: 3,
        status: 'MITIGATING',
        tags: ['cybersecurity', 'data-protection', 'regulatory'],
      },
    }),
    prisma.risk.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[1].id, // Investment Banking
        title: 'Market Liquidity Risk',
        description: 'Risk of inability to meet financial obligations',
        category: 'Financial',
        subCategory: 'Liquidity',
        ownerId: finServUsers[1].id,
        inherentLikelihood: 3,
        inherentImpact: 5,
        residualLikelihood: 2,
        residualImpact: 3,
        velocity: 4,
        status: 'OPEN',
        tags: ['financial', 'liquidity', 'market'],
      },
    }),
    prisma.risk.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[2].id, // Risk Management
        title: 'Regulatory Non-Compliance',
        description: 'Risk of failing to meet regulatory requirements',
        category: 'Compliance',
        subCategory: 'Regulatory',
        ownerId: finServUsers[3].id,
        inherentLikelihood: 2,
        inherentImpact: 4,
        residualLikelihood: 1,
        residualImpact: 2,
        velocity: 2,
        status: 'OPEN',
        tags: ['compliance', 'regulatory', 'legal'],
      },
    }),
  ]);

  // Create controls
  const finServControls = await Promise.all([
    prisma.control.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[3].id, // IT & Operations
        name: 'Multi-Factor Authentication',
        description: 'Requires multiple forms of verification for system access',
        type: 'PREVENTIVE',
        nature: 'AUTOMATED',
        frequency: 'Continuous',
        ownerId: finServUsers[2].id,
        evidenceRequirements: 'System logs, access reports',
      },
    }),
    prisma.control.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[3].id,
        name: 'Data Encryption at Rest',
        description: 'All sensitive data encrypted when stored',
        type: 'PREVENTIVE',
        nature: 'AUTOMATED',
        frequency: 'Continuous',
        ownerId: finServUsers[2].id,
        evidenceRequirements: 'Encryption certificates, configuration files',
      },
    }),
    prisma.control.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[2].id, // Risk Management
        name: 'Risk Assessment Reviews',
        description: 'Quarterly review of risk assessments',
        type: 'DETECTIVE',
        nature: 'MANUAL',
        frequency: 'Quarterly',
        ownerId: finServUsers[1].id,
        evidenceRequirements: 'Review minutes, updated assessments',
      },
    }),
  ]);

  // Create risk-control mappings
  await prisma.riskControl.createMany({
    data: [
      {
        riskId: finServRisks[0].id,
        controlId: finServControls[0].id,
        effectiveness: 0.8,
      },
      {
        riskId: finServRisks[0].id,
        controlId: finServControls[1].id,
        effectiveness: 0.9,
      },
      {
        riskId: finServRisks[2].id,
        controlId: finServControls[2].id,
        effectiveness: 0.7,
      },
    ],
  });

  // Create KRIs
  await prisma.kRI.createMany({
    data: [
      {
        tenantId: finServCo.id,
        riskId: finServRisks[0].id,
        name: 'Failed Login Attempts',
        description: 'Number of failed authentication attempts',
        unit: 'Count per hour',
        current: 15,
        thresholdWarn: 20,
        thresholdBreach: 50,
        breached: false,
        trend: [12, 18, 15, 22, 19, 15],
      },
      {
        tenantId: finServCo.id,
        riskId: finServRisks[1].id,
        name: 'Liquidity Coverage Ratio',
        description: 'Ratio of high-quality liquid assets to net cash outflows',
        unit: 'Ratio',
        current: 1.25,
        thresholdWarn: 1.1,
        thresholdBreach: 1.0,
        breached: false,
        trend: [1.3, 1.28, 1.25, 1.22, 1.25],
      },
    ],
  });

  // Create incidents
  const finServIncidents = await Promise.all([
    prisma.incident.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[0].id,
        title: 'Suspicious Login Activity',
        description: 'Multiple failed login attempts from unknown IP addresses',
        severity: 'MEDIUM',
        state: 'INVESTIGATING',
        reporterId: finServUsers[2].id,
        ownerId: finServUsers[2].id,
        relatedRiskId: finServRisks[0].id,
        rcaMethod: '5-Whys',
        rcaFindings: 'Phishing campaign targeting employees',
      },
    }),
    prisma.incident.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[1].id,
        title: 'Trading System Outage',
        description: 'Trading platform unavailable for 2 hours',
        severity: 'HIGH',
        state: 'RESOLVED',
        reporterId: finServUsers[1].id,
        ownerId: finServUsers[2].id,
        rcaMethod: 'Fishbone',
        rcaFindings: 'Database connection pool exhaustion',
      },
    }),
  ]);

  // Create tasks
  await prisma.task.createMany({
    data: [
      {
        tenantId: finServCo.id,
        title: 'Implement additional monitoring for failed logins',
        description: 'Set up alerts for unusual login patterns',
        type: 'REMEDIATION',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        assigneeId: finServUsers[2].id,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        incidentId: finServIncidents[0].id,
      },
      {
        tenantId: finServCo.id,
        title: 'Review and update incident response procedures',
        description: 'Update IRP based on lessons learned',
        type: 'REVIEW',
        status: 'OPEN',
        priority: 'MEDIUM',
        assigneeId: finServUsers[3].id,
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
        incidentId: finServIncidents[1].id,
      },
    ],
  });

  // Create obligations
  const finServObligations = await Promise.all([
    prisma.obligation.create({
      data: {
        tenantId: finServCo.id,
        framework: 'ISO 27001',
        clause: 'A.5.1',
        summary: 'Information security policies',
        description: 'Management shall demonstrate leadership and commitment to information security',
        applicable: true,
        category: 'Information Security',
        priority: 'HIGH',
      },
    }),
    prisma.obligation.create({
      data: {
        tenantId: finServCo.id,
        framework: 'SOX',
        clause: 'Section 404',
        summary: 'Internal control over financial reporting',
        description: 'Management assessment of internal controls',
        applicable: true,
        category: 'Financial Controls',
        priority: 'HIGH',
      },
    }),
    prisma.obligation.create({
      data: {
        tenantId: finServCo.id,
        framework: 'GDPR',
        clause: 'Article 32',
        summary: 'Security of processing',
        description: 'Appropriate technical and organizational measures',
        applicable: true,
        category: 'Data Protection',
        priority: 'HIGH',
      },
    }),
  ]);

  // Create control-obligation mappings
  await prisma.controlMapping.createMany({
    data: [
      {
        controlId: finServControls[0].id,
        obligationId: finServObligations[0].id,
        effectiveness: 0.8,
      },
      {
        controlId: finServControls[1].id,
        obligationId: finServObligations[2].id,
        effectiveness: 0.9,
      },
    ],
  });

  // Create vendors
  const finServVendors = await Promise.all([
    prisma.vendor.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[3].id,
        name: 'CloudTech Solutions',
        code: 'CTS001',
        tier: 'TIER_1',
        ownerId: finServUsers[2].id,
        description: 'Cloud infrastructure provider',
        riskScore: 0.3,
      },
    }),
    prisma.vendor.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[3].id,
        name: 'SecureNet Systems',
        code: 'SNS002',
        tier: 'TIER_2',
        ownerId: finServUsers[2].id,
        description: 'Cybersecurity services provider',
        riskScore: 0.4,
      },
    }),
  ]);

  // Create vendor questionnaires
  await prisma.vendorQuestionnaire.createMany({
    data: [
      {
        vendorId: finServVendors[0].id,
        title: 'Annual Security Assessment',
        status: 'COMPLETED',
        score: 0.85,
        responses: {
          'security-certifications': 'ISO 27001, SOC 2 Type II',
          'incident-response': '24/7 support with 4-hour response time',
          'data-protection': 'Encryption at rest and in transit',
        },
      },
      {
        vendorId: finServVendors[1].id,
        title: 'Cybersecurity Due Diligence',
        status: 'IN_PROGRESS',
        score: null,
        responses: {
          'security-certifications': 'ISO 27001',
          'incident-response': '8/5 support with 24-hour response time',
        },
      },
    ],
  });

  // Create policies
  const finServPolicies = await Promise.all([
    prisma.policy.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[3].id,
        title: 'Information Security Policy',
        content: 'This policy establishes the framework for protecting company information assets...',
        version: '2.1',
        status: 'ACTIVE',
        ownerId: finServUsers[2].id,
        effectiveDate: new Date('2024-01-01'),
        reviewDate: new Date('2024-12-31'),
      },
    }),
    prisma.policy.create({
      data: {
        tenantId: finServCo.id,
        businessUnitId: finServBUs[2].id,
        title: 'Risk Management Policy',
        content: 'This policy defines the approach to identifying, assessing, and managing risks...',
        version: '1.5',
        status: 'ACTIVE',
        ownerId: finServUsers[1].id,
        effectiveDate: new Date('2024-01-01'),
        reviewDate: new Date('2024-12-31'),
      },
    }),
  ]);

  // Create attestations
  await prisma.attestation.createMany({
    data: [
      {
        tenantId: finServCo.id,
        policyId: finServPolicies[0].id,
        userId: finServUsers[0].id,
        status: 'ACKNOWLEDGED',
        acknowledgedAt: new Date(),
        signature: 'john.ceo@finservco.com',
      },
      {
        tenantId: finServCo.id,
        policyId: finServPolicies[1].id,
        userId: finServUsers[1].id,
        status: 'ACKNOWLEDGED',
        acknowledgedAt: new Date(),
        signature: 'sarah.cro@finservco.com',
      },
    ],
  });

  // Create ESG metrics
  await prisma.eSGMetric.createMany({
    data: [
      {
        tenantId: finServCo.id,
        category: 'ENVIRONMENTAL',
        name: 'Carbon Footprint',
        description: 'Total greenhouse gas emissions',
        unit: 'tCO2e',
        current: 1250,
        target: 1000,
        trend: [1400, 1350, 1300, 1250],
      },
      {
        tenantId: finServCo.id,
        category: 'SOCIAL',
        name: 'Employee Satisfaction',
        description: 'Annual employee satisfaction score',
        unit: 'Score (1-10)',
        current: 8.2,
        target: 8.5,
        trend: [7.8, 8.0, 8.1, 8.2],
      },
      {
        tenantId: finServCo.id,
        category: 'GOVERNANCE',
        name: 'Board Diversity',
        description: 'Percentage of diverse board members',
        unit: '%',
        current: 45,
        target: 50,
        trend: [40, 42, 44, 45],
      },
    ],
  });

  // Create audit
  const finServAudit = await prisma.audit.create({
    data: {
      tenantId: finServCo.id,
      businessUnitId: finServBUs[2].id,
      title: 'Annual Risk Management Audit',
      description: 'Comprehensive review of risk management framework',
      type: 'INTERNAL',
      status: 'IN_PROGRESS',
      ownerId: finServUsers[4].id,
      startDate: new Date('2024-10-01'),
      endDate: new Date('2024-12-31'),
    },
  });

  // Create audit findings
  await prisma.auditFinding.createMany({
    data: [
      {
        auditId: finServAudit.id,
        riskId: finServRisks[2].id,
        title: 'Incomplete Risk Assessments',
        description: 'Some business units have not completed annual risk assessments',
        severity: 'MEDIUM',
        status: 'IN_PROGRESS',
        recommendation: 'Implement automated reminders and escalation procedures',
      },
      {
        auditId: finServAudit.id,
        title: 'Control Testing Gaps',
        description: 'Several controls lack regular testing documentation',
        severity: 'LOW',
        status: 'OPEN',
        recommendation: 'Establish control testing calendar and tracking system',
      },
    ],
  });

  console.log('✅ FinServCo data seeded successfully');

  // Similar seeding for HealthCo and RetailCo (abbreviated for brevity)
  console.log('🌌 AuroraGRC database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
