module.exports = function (migration) {
  //
  // TAG
  //
  const tag = migration.createContentType('tag', {
    name: 'Tag',
    description: 'Tags for categorising projects',
  });

  tag.createField('name', {
    name: 'Name',
    type: 'Symbol',
    required: true,
  });

  tag.createField('slug', {
    name: 'Slug',
    type: 'Symbol',
    required: true,
  });

  tag.createField('description', {
    name: 'Description',
    type: 'Text',
    required: false,
  });

  tag.displayField('name');

  //
  // PROJECT
  //
  const project = migration.createContentType('project', {
    name: 'Project',
    description: 'Portfolio projects',
  });

  project.createField('internalName', {
    name: 'Internal name',
    type: 'Symbol',
    required: true,
  });

  project.createField('title', {
    name: 'Title',
    type: 'Symbol',
    required: true,
  });

  project.createField('slug', {
    name: 'Slug',
    type: 'Symbol',
    required: true,
  });

  project.createField('shortDescription', {
    name: 'Short description',
    type: 'Text',
    required: true,
  });

  project.createField('heroImage', {
    name: 'Hero / card image',
    type: 'Link',
    linkType: 'Asset',
    required: true,
  });

  project.createField('tags', {
    name: 'Tags',
    type: 'Array',
    items: {
      type: 'Link',
      linkType: 'Entry',
      validations: [
        { linkContentType: ['tag'] },
      ],
    },
    required: false,
  });

  project.createField('buttonLabel', {
    name: 'Button label',
    type: 'Symbol',
    required: false,
    defaultValue: { 'en-US': 'See project' },
  });

  project.createField('overview', {
    name: 'Overview',
    type: 'RichText',
    required: false,
  });

  project.createField('clientName', {
    name: 'Client name',
    type: 'Symbol',
    required: false,
  });

  project.createField('projectUrl', {
    name: 'Project URL',
    type: 'Symbol',
    required: false,
  });

  project.createField('featured', {
    name: 'Featured on homepage',
    type: 'Boolean',
    required: false,
    defaultValue: { 'en-US': false },
  });

  project.createField('displayOrder', {
    name: 'Display order',
    type: 'Integer',
    required: false,
  });

  project.displayField('internalName');

  //
  // TESTIMONIAL
  //
  const testimonial = migration.createContentType('testimonial', {
    name: 'Testimonial',
    description: 'Client testimonials',
  });

  testimonial.createField('internalName', {
    name: 'Internal name',
    type: 'Symbol',
    required: true,
  });

  testimonial.createField('quote', {
    name: 'Quote',
    type: 'Text',
    required: true,
  });

  testimonial.createField('clientName', {
    name: 'Client name',
    type: 'Symbol',
    required: true,
  });

  testimonial.createField('clientRole', {
    name: 'Client role / company',
    type: 'Symbol',
    required: false,
  });

  testimonial.createField('clientImage', {
    name: 'Client image',
    type: 'Link',
    linkType: 'Asset',
    required: false,
  });

  testimonial.createField('relatedProject', {
    name: 'Related project',
    type: 'Link',
    linkType: 'Entry',
    validations: [
      { linkContentType: ['project'] },
    ],
    required: false,
  });

  testimonial.createField('displayOrder', {
    name: 'Display order',
    type: 'Integer',
    required: false,
  });

  testimonial.createField('isFeatured', {
    name: 'Featured testimonial',
    type: 'Boolean',
    required: false,
    defaultValue: { 'en-US': false },
  });

  testimonial.displayField('internalName');

  //
  // FAQ
  //
  const faq = migration.createContentType('faq', {
    name: 'FAQ',
    description: 'Frequently asked questions',
  });

  faq.createField('question', {
    name: 'Question',
    type: 'Symbol',
    required: true,
  });

  faq.createField('answer', {
    name: 'Answer',
    type: 'RichText',
    required: true,
  });

  faq.createField('category', {
    name: 'Category',
    type: 'Symbol',
    required: false,
  });

  faq.createField('displayOrder', {
    name: 'Display order',
    type: 'Integer',
    required: false,
  });

  faq.displayField('question');

  //
  // SITE SETTINGS
  //
  const siteSettings = migration.createContentType('siteSettings', {
    name: 'Site Settings',
    description: 'Global site configuration',
  });

  siteSettings.createField('siteName', {
    name: 'Site name',
    type: 'Symbol',
    required: true,
  });

  siteSettings.createField('defaultSeoTitle', {
    name: 'Default SEO title',
    type: 'Symbol',
    required: false,
  });

  siteSettings.createField('defaultSeoDesc', {
    name: 'Default SEO description',
    type: 'Text',
    required: false,
  });

  siteSettings.createField('ogImage', {
    name: 'Default OG image',
    type: 'Link',
    linkType: 'Asset',
    required: false,
  });

  siteSettings.displayField('siteName');
};
