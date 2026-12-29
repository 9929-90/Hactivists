/* Distinct, editorial Unsplash photography. Each content slot uses its own image. */
export const img=(id,w=800)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=78`;
/* One photo per service: bright office and teamwork shots (free Unsplash). Swap an ID to change a picture. */
export const SVC_PHOTO={
  'iso-27001':'1568992687947-868a62a9f521', // people seated in an office
  'soc-2':'1600880292203-757bb62b4baf', // man and woman working side by side
  'iso-42001':'1758873268695-1b55590e507a', // team around a computer screen
  'dpdp-act':'1568992688065-536aad8a12f6', // people talking beside a table
  'vapt-pentest':'1522071820081-009f0129c71c', // group working on laptops
  'cloud-security':'1531973576160-7125cd663d86', // three people in an open office
  'hipaa-pcidss':'1681949103006-70066fb25dfe', // group around a white table
  'vciso-advisory':'1556761175-b413da4baf72', // three men at office tables
  'soc-ir-readiness':'1541746972996-4e0b0f43e02a', // team meeting
  'web-app-vapt':'1603201667141-5a2d4c673378', // people with laptops
  'android-app-vapt':'1758691736843-90f58dce465e', // team with sticky notes
  'api-testing':'1758691736872-61a1f75fe2d5', // sticky notes on a glass wall
  'ios-pentesting':'1564069114553-7215e1ff1890', // person sitting at a table
  'network-vapt':'1758691737138-7b9b1884b1db', // team at an office desk
  'ai-pentesting':'1758691737584-a8f17fb34475', // colleagues in an office
};
/* home page service tiles use the same photos as the service pages */
export const SERVICE_IMG=['iso-27001','soc-2','iso-42001','dpdp-act','vapt-pentest','cloud-security'].map(k=>SVC_PHOTO[k]);
export const STEP_IMG=[
  '1510915228340-29c85a43dcfe',
  '1760199789455-49098afd02f0',
  '1525547719571-a2d4ac8945e2',
  '1548092372-0d1bd40894a3'
];
export const INDUSTRY_IMG={
  Manufacturing:'1795625090818-b7cf5364797c',
  Finance:'1486406146926-c627a92ad1ab',
  Government:'1760075999984-bbdea1f86b8d',
  Energy:'1781330169385-8df0629c99b6',
  Healthcare:'1497366754035-f200968a6e72',
  Insurance:'1600880292203-757bb62b4baf',
  Media:'1497366216548-37526070297c',
  'Real Estate':'1568952433726-3896e3881c65',
  Technology:'1758159234917-0c76ccd29051',
  Retail:'1793628834937-a6f78338ec97'
};

